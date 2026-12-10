<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Concerns\IdentifiesCart;
use App\Mail\OrderPlaced;
use App\Models\CartItem;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Stripe\Stripe;
use Stripe\Checkout\Session;

class StripeController extends Controller
{
    use IdentifiesCart;

    public function checkout(Request $request)
    {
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

        Stripe::setApiKey(config('services.stripe.secret'));

        $lineItems = $cartItems->map(function ($item) {
            return [
                'price_data' => [
                    'currency' => 'pkr',
                    'product_data' => [
                        'name' => $item->product->name,
                        'description' => $item->product->category,
                    ],
                    'unit_amount' => (int) ($item->product->price * 100),
                ],
                'quantity' => $item->quantity,
            ];
        })->toArray();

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
            'payment_method' => 'stripe',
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

        $session = Session::create([
            'payment_method_types' => ['card'],
            'line_items' => $lineItems,
            'mode' => 'payment',
            'success_url' => route('payment.success') . '?session_id={CHECKOUT_SESSION_ID}&order_id=' . $order->id . '&guest_token=' . $order->guest_token,
            'cancel_url' => route('payment.cancel') . '?order_id=' . $order->id . '&guest_token=' . $order->guest_token,
            'metadata' => [
                'order_id' => $order->id,
            ],
        ]);

        return Inertia::location($session->url);
    }

    public function success(Request $request)
    {
        $order = Order::findOrFail($request->order_id);

        $this->authorizeOrder($request, $order);

        if ($request->session_id && $order->payment_status === 'pending') {
            Stripe::setApiKey(config('services.stripe.secret'));
            $session = Session::retrieve($request->session_id);

            if ($session->payment_status === 'paid') {
                $order->update([
                    'payment_status' => 'paid',
                    'payment_id' => $session->payment_intent,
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

    public function cancel(Request $request)
    {
        $order = Order::find($request->order_id);

        if ($order) {
            $this->authorizeOrder($request, $order);
        }

        if ($order && $order->payment_status === 'pending') {
            foreach ($order->items as $item) {
                $item->product->increment('stock', $item->quantity);
            }

            $order->update(['status' => 'cancelled', 'payment_status' => 'failed']);
            $order->items()->delete();
        }

        return Inertia::render('Payment/Cancel', [
            'order' => $order,
        ]);
    }
}
