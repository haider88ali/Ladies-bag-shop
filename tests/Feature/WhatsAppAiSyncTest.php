<?php

namespace Tests\Feature;

use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Client\Request;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class WhatsAppAiSyncTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        config(['services.whatsapp_ai.url' => 'https://wa.test/api/v1', 'services.whatsapp_ai.key' => 'wam_test']);
        Http::preventStrayRequests();
        $this->withoutDefer();
    }

    private function product(array $attributes = []): Product
    {
        return Product::withoutEvents(fn () => Product::create($attributes + [
            'name' => 'Parisian Crossbody', 'slug' => 'parisian-crossbody-'.uniqid(), 'description' => 'Bag',
            'price' => 195, 'category' => 'Crossbody', 'color' => 'Black', 'stock' => 5,
        ]));
    }

    private function remoteOrder(Product $product, array $overrides = []): array
    {
        return $overrides + [
            'number' => 'WA-00009', 'status' => 'confirmed', 'payment_status' => 'unpaid', 'total' => 390,
            'customer' => ['name' => 'Sana', 'phone' => '923004445566', 'city' => 'Lahore'],
            'items' => [['sku' => 'BAG-'.$product->id, 'description' => 'Parisian Crossbody', 'quantity' => 2, 'unit_price' => 195, 'line_total' => 390]],
        ];
    }

    private function fakeOrders(array $orders): void
    {
        Http::fake([
            'wa.test/api/v1/orders*' => Http::response(['data' => $orders, 'meta' => ['last_page' => 1]]),
            'wa.test/api/v1/products' => Http::response(['data' => []]),
        ]);
    }

    public function test_sync_imports_whatsapp_orders_takes_stock_and_sends_the_catalogue(): void
    {
        $product = $this->product();
        $this->fakeOrders([$this->remoteOrder($product)]);

        $this->artisan('whatsapp:sync')->assertSuccessful();

        $order = Order::where('order_number', 'WA-00009')->sole();
        $this->assertSame('whatsapp', $order->source);
        $this->assertSame('Lahore', $order->city);
        $this->assertSame(2, $order->items()->sole()->quantity);
        $this->assertSame(3, $product->fresh()->stock);

        Http::assertSent(fn (Request $r) => $r->method() === 'PUT'
            && $r->hasHeader('Authorization', 'Bearer wam_test')
            && $r['products'][0] === ['sku' => 'BAG-'.$product->id, 'type' => 'bag', 'name' => 'Parisian Crossbody', 'color' => 'Black', 'price' => 195.0, 'stock' => 3, 'keywords' => 'crossbody, parisian crossbody, purse, handbag']);
    }

    public function test_syncing_twice_does_not_import_or_take_stock_twice(): void
    {
        $product = $this->product();
        $this->fakeOrders([$this->remoteOrder($product)]);

        $this->artisan('whatsapp:sync');
        $this->artisan('whatsapp:sync');

        $this->assertSame(1, Order::count());
        $this->assertSame(3, $product->fresh()->stock);
    }

    public function test_orders_without_this_shops_bags_are_ignored(): void
    {
        $this->fakeOrders([['number' => 'WA-00001', 'status' => 'confirmed', 'payment_status' => 'unpaid', 'total' => 1450,
            'customer' => ['name' => 'Ali', 'phone' => '923001112233', 'city' => null],
            'items' => [['sku' => 'SHIRT-BLK-M', 'description' => 'Black Shirt', 'quantity' => 1, 'unit_price' => 1450, 'line_total' => 1450]]]]);

        $this->artisan('whatsapp:sync')->assertSuccessful();

        $this->assertSame(0, Order::count());
    }

    public function test_a_cancelled_whatsapp_order_cancels_the_shop_order_and_returns_stock(): void
    {
        $product = $this->product();
        Http::fake([
            'wa.test/api/v1/orders*' => Http::sequence()
                ->push(['data' => [$this->remoteOrder($product)], 'meta' => ['last_page' => 1]])
                ->push(['data' => [$this->remoteOrder($product, ['status' => 'cancelled'])], 'meta' => ['last_page' => 1]]),
            'wa.test/api/v1/products' => Http::response(['data' => []]),
        ]);

        $this->artisan('whatsapp:sync');
        $this->assertSame(3, $product->fresh()->stock);
        $this->artisan('whatsapp:sync');

        $this->assertSame('cancelled', Order::sole()->status);
        $this->assertSame(5, $product->fresh()->stock);
    }

    public function test_shipping_a_whatsapp_order_in_the_shop_updates_whatsapp(): void
    {
        Http::fake(['wa.test/*' => Http::response(['data' => []])]);
        $order = Order::forceCreate(['order_number' => 'WA-00009', 'source' => 'whatsapp', 'user_id' => User::factory()->create()->id,
            'total' => 195, 'shipping_address' => 'Sana', 'city' => 'Lahore', 'phone' => '923004445566']);

        $order->update(['status' => 'shipped', 'payment_status' => 'paid']);

        Http::assertSent(fn (Request $r) => $r->method() === 'PATCH' && $r->url() === 'https://wa.test/api/v1/orders/WA-00009'
            && $r->data() === ['status' => 'shipped', 'payment_status' => 'paid']);
    }

    public function test_website_orders_and_stock_changes_reach_whatsapp_but_website_orders_are_not_sent(): void
    {
        Http::fake(['wa.test/*' => Http::response(['data' => []])]);
        $product = $this->product();
        $order = Order::forceCreate(['order_number' => 'LUXE-ABC', 'user_id' => User::factory()->create()->id,
            'total' => 195, 'shipping_address' => 'x', 'city' => 'Lahore', 'phone' => '1']);

        $product->decrement('stock');
        $order->update(['status' => 'shipped']);

        Http::assertSent(fn (Request $r) => $r->method() === 'PUT' && $r['products'][0]['stock'] === 4);
        Http::assertNotSent(fn (Request $r) => str_contains($r->url(), '/orders/'));
    }

    public function test_the_shop_keeps_working_when_whatsapp_ai_is_down(): void
    {
        Http::fake(['wa.test/*' => Http::response('down', 500)]);
        $product = $this->product();

        $product->decrement('stock');

        $this->assertSame(4, $product->fresh()->stock);
    }
}
