<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Concerns\IdentifiesCart;
use App\Mail\OrderPlaced;
use App\Models\CartItem;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Inertia\Inertia;

class PaypalController extends Controller
{
    use IdentifiesCart;

    private function getAccessToken(): string
    {
        $mode = config('services.paypal.mode');
        $url = $mode === 'sandbox'
            ? 'https://api-m.sandbox.paypal.com/v1/oauth2/token'
            : 'https://api-m.paypal.com/v1/oauth2/token';

        $response = Http::withBasicAuth(
            config('services.paypal.client_id'),
            config('services.paypal.secret')
        )->asForm()->post($url, [
            'grant_type' => 'client_credentials',
        ]);

        return $response->json('access_token');
    }

    private function baseUrl(): string
    {
        return config('services.paypal.mode') === 'sandbox'
            ? 'https://api-m.sandbox.paypal.com'
            : 'https://api-m.paypal.com';
    }

    public function checkout(Request $request)
    {
        // PayPal does not support PKR, so it is switched off until a USD conversion is added.
        return back()->withErrors(['payment_method' => 'PayPal is not available. Please pay by card or Cash on Delivery.']);

        $rules = [
            'shipping_address' => 'required|string|max:500',
            'city' => 'required|string|max:100',
            'phone' => 'required|string|max:20',
        ];

        if (! auth()->check()) {
            $rules['email'] = 'required|email|max:255';
        }

        $request->validate($rules);

        $cartItems = CartItem::with('product')->where($this->cartOwner($request))->get();

        if ($cartItems->isEmpty()) {
            return back()->withErrors(['cart' => 'Your cart is empty.']);
        }

        foreach ($cartItems as $item) {
            if ($item->quantity > $item->product->stock) {
                return back()->withErrors(['cart' => "Not enough stock for {$item->product->name}."]);
            }
        }

        $total = $cartItems->sum(fn($item) => $item->product->price * $item->quantity);
        $shipping = $total >= (float) Setting::get('free_shipping_threshold', 10000) ? 0 : (float) Setting::get('shipping_fee', 250);

        $order = Order::create([
            'order_number' => 'ZENUXRY-' . strtoupper(Str::random(8)),
            'user_id' => auth()->id(),
            'email' => auth()->user()->email ?? $request->email,
            'guest_token' => auth()->check() ? null : (string) Str::uuid(),
            'total' => $total + $shipping,
            'shipping_address' => $request->shipping_address,
            'city' => $request->city,
            'phone' => $request->phone,
            'payment_method' => 'paypal',
            'payment_status' => 'pending',
        ]);

        foreach ($cartItems as $item) {
            OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $item->product_id,
                'quantity' => $item->quantity,
                'price' => $item->product->price,
                'selected_color' => $item->selected_color,
            ]);

            $item->product->decrement('stock', $item->quantity);
        }

        $accessToken = $this->getAccessToken();

        $response = Http::withToken($accessToken)
            ->post($this->baseUrl() . '/v2/checkout/orders', [
                'intent' => 'CAPTURE',
                'purchase_units' => [[
                    'reference_id' => $order->order_number,
                    'amount' => [
                        'currency_code' => 'USD',
                        'value' => number_format($total + $shipping, 2, '.', ''),
                    ],
                ]],
                'application_context' => [
                    'return_url' => route('paypal.success') . '?order_id=' . $order->id . '&guest_token=' . $order->guest_token,
                    'cancel_url' => route('payment.cancel') . '?order_id=' . $order->id . '&guest_token=' . $order->guest_token,
                    'brand_name' => 'Zenuxry',
                    'user_action' => 'PAY_NOW',
                ],
            ]);

        $paypalOrder = $response->json();

        if (isset($paypalOrder['id'])) {
            $order->update(['payment_id' => $paypalOrder['id']]);

            $approvalLink = collect($paypalOrder['links'])->firstWhere('rel', 'approve');
            if ($approvalLink) {
                return Inertia::location($approvalLink['href']);
            }
        }

        return back()->withErrors(['payment' => 'Unable to create PayPal order. Please try again.']);
    }

    public function success(Request $request)
    {
        $order = Order::findOrFail($request->order_id);

        $this->authorizeOrder($request, $order);

        $token = $request->token;

        if ($token && $order->payment_status === 'pending') {
            $accessToken = $this->getAccessToken();

            $response = Http::withToken($accessToken)
                ->post($this->baseUrl() . "/v2/checkout/orders/{$token}/capture");

            $result = $response->json();

            if (($result['status'] ?? '') === 'COMPLETED') {
                $order->update([
                    'payment_status' => 'paid',
                    'payment_id' => $token,
                    'status' => 'processing',
                ]);

                CartItem::where($this->cartOwner($request))->delete();

                $order->load('items.product');
                rescue(fn () => Mail::to($order->user->email ?? $order->email)->send(new OrderPlaced($order)));
            }
        }

        return Inertia::render('Payment/Success', [
            'order' => $order->load('items.product'),
        ]);
    }
}
