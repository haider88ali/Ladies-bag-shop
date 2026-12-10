<?php

namespace App\Services;

use App\Models\Category;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\Setting;
use App\Models\User;
use Illuminate\Http\Client\PendingRequest;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;

/**
 * Keeps the shop and the WhatsApp AI Manager in step: products and stock go there, so the AI only
 * sells what is in stock, and orders the AI takes on WhatsApp come back here as normal shop orders.
 */
class WhatsAppAi
{
    // WhatsApp AI order status => shop order status.
    private const STATUS_FROM_WHATSAPP = ['confirmed' => 'processing', 'shipped' => 'shipped', 'delivered' => 'delivered', 'cancelled' => 'cancelled'];

    public function enabled(): bool
    {
        return filled(config('services.whatsapp_ai.url')) && filled(config('services.whatsapp_ai.key'));
    }

    public static function sku(Product $product): string
    {
        return 'BAG-'.$product->id;
    }

    /** Send every product the storefront shows. Returns how many were sent. */
    public function pushAllProducts(): int
    {
        $products = Product::with('categoryModel')->orderBy('id')->get()
            ->reject(fn (Product $p) => in_array($p->category, Category::HIDDEN, true));

        foreach ($products->chunk(500) as $chunk) {
            $this->request()->put('/products', ['products' => $chunk->map(fn ($p) => $this->row($p))->values()])->throw();
        }

        return $products->count();
    }

    public function pushProduct(Product $product): void
    {
        $this->request()->put('/products', ['products' => [$this->row($product)]])->throw();
    }

    /** Tell the AI a deleted product can no longer be sold. */
    public function pushRemoved(Product $product): void
    {
        $this->request()->patch('/products/'.self::sku($product), ['stock' => 0]);
    }

    /** Send a shop status or payment change for an order that came from WhatsApp. */
    public function pushOrderStatus(Order $order): void
    {
        $data = array_filter([
            'status' => ['processing' => 'confirmed', 'shipped' => 'shipped', 'delivered' => 'delivered'][$order->status] ?? null,
            'payment_status' => $order->payment_status === 'paid' ? 'paid' : null,
        ]);

        if ($data) {
            $this->request()->patch('/orders/'.$order->order_number, $data)->throw();
        }
    }

    /**
     * Bring in WhatsApp orders created or changed since the last pull. New ones become shop orders
     * and take stock; cancelled or paid ones update the shop order. Returns [imported, updated].
     *
     * @return array{0: int, 1: int}
     */
    public function pullOrders(): array
    {
        $startedAt = now();
        $since = Setting::get('whatsapp_ai.orders_synced_at');
        [$imported, $updated] = [0, 0];

        for ($page = 1; ; $page++) {
            $response = $this->request()->get('/orders', array_filter(['since' => $since, 'page' => $page]))->throw()->json();

            foreach ($response['data'] as $remote) {
                $order = Order::where('order_number', $remote['number'])->first();

                if (! $order) {
                    $imported += (int) $this->import($remote);
                } elseif ($this->applyChanges($order, $remote)) {
                    $updated++;
                }
            }

            if ($page >= ($response['meta']['last_page'] ?? 1)) {
                break;
            }
        }

        // A minute of overlap, so an order saved while this pull ran is not missed. Re-reading one is harmless.
        Setting::set('whatsapp_ai.orders_synced_at', $startedAt->subMinute()->toIso8601String());

        return [$imported, $updated];
    }

    private function import(array $remote): bool
    {
        // Only orders for this shop's bags; the same workspace may sell other things too.
        $products = Product::findMany(collect($remote['items'])
            ->filter(fn ($item) => Str::startsWith((string) $item['sku'], 'BAG-'))
            ->map(fn ($item) => (int) Str::after($item['sku'], 'BAG-')))->keyBy('id');

        if ($remote['status'] === 'cancelled' || $products->isEmpty()) {
            return false;
        }

        DB::transaction(function () use ($remote, $products) {
            $customer = $remote['customer'];

            $order = new Order([
                'order_number' => $remote['number'],
                'user_id' => self::customerUser()->id,
                'total' => $remote['total'],
                'status' => self::STATUS_FROM_WHATSAPP[$remote['status']] ?? 'processing',
                'shipping_address' => trim(($customer['name'] ?? 'WhatsApp customer').' - address to confirm on WhatsApp'),
                'city' => $customer['city'] ?: 'Not given',
                'phone' => $customer['phone'],
                'payment_method' => 'whatsapp',
                'payment_status' => $remote['payment_status'] === 'paid' ? 'paid' : 'pending',
            ]);
            $order->source = 'whatsapp';
            $order->saveQuietly();

            foreach ($remote['items'] as $item) {
                $product = Str::startsWith((string) $item['sku'], 'BAG-') ? $products->get((int) Str::after($item['sku'], 'BAG-')) : null;

                if (! $product) {
                    continue;
                }

                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $product->id,
                    'quantity' => $item['quantity'],
                    'price' => $item['unit_price'],
                ]);

                // The AI already took this stock on its side, so don't send it back again.
                $product->stock = max(0, $product->stock - $item['quantity']);
                $product->saveQuietly();
            }
        });

        return true;
    }

    private function applyChanges(Order $order, array $remote): bool
    {
        $changes = [];

        if ($remote['status'] === 'cancelled' && $order->status !== 'cancelled') {
            $changes['status'] = 'cancelled';

            foreach ($order->items()->with('product')->get() as $item) {
                $item->product?->increment('stock', $item->quantity);
            }
        }

        if ($remote['payment_status'] === 'paid' && $order->payment_status !== 'paid') {
            $changes['payment_status'] = 'paid';
        }

        // Quietly, so this change isn't sent straight back to WhatsApp.
        return $changes && $order->forceFill($changes)->saveQuietly();
    }

    /** WhatsApp customers don't have shop accounts; their orders hang off this one user. */
    private static function customerUser(): User
    {
        return User::firstOrCreate(
            ['email' => 'whatsapp-orders@shop.local'],
            ['name' => 'WhatsApp customer', 'password' => Str::random(40)],
        );
    }

    private function row(Product $product): array
    {
        $category = $product->categoryModel?->name ?? $product->category;

        return [
            'sku' => self::sku($product),
            'type' => 'bag',
            'name' => $product->name,
            'color' => Str::limit((string) $product->color, 30, ''),
            'price' => (float) $product->price,
            'stock' => max(0, (int) $product->stock),
            'keywords' => Str::limit(collect([$category, Str::singular($category), $product->name, 'purse', 'handbag'])
                ->map(fn ($w) => Str::lower($w))->unique()->implode(', '), 255, ''),
        ];
    }

    private function request(): PendingRequest
    {
        return Http::baseUrl(rtrim(config('services.whatsapp_ai.url'), '/'))
            ->withToken(config('services.whatsapp_ai.key'))
            ->acceptJson()
            ->timeout(10);
    }
}
