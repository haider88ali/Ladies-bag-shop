<?php

namespace App\Http\Controllers;

use App\Models\CartItem;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class CheckoutController extends Controller
{
    public function index()
    {
        $cartItems = CartItem::with('product')
            ->where('user_id', auth()->id())
            ->get();

        if ($cartItems->isEmpty()) {
            return redirect()->route('cart.index')->with('error', 'Your cart is empty.');
        }

        return Inertia::render('Checkout', [
            'cartItems' => $cartItems,
            'stripeKey' => config('services.stripe.key'),
            'paypalClientId' => config('services.paypal.client_id'),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'shipping_address' => 'required|string|max:500',
            'city' => 'required|string|max:100',
            'phone' => 'required|string|max:20',
            'payment_method' => 'required|in:cod,card',
        ]);

        $cartItems = CartItem::with('product')
            ->where('user_id', auth()->id())
            ->get();

        if ($cartItems->isEmpty()) {
            return back()->withErrors(['cart' => 'Your cart is empty.']);
        }

        $total = $cartItems->sum(fn($item) => $item->product->price * $item->quantity);
        foreach ($cartItems as $item) {
            if ($item->quantity > $item->product->stock) {
                return back()->withErrors(['cart' => "Not enough stock for {$item->product->name}."]);
            }
        }

        $shipping = $total >= (float) Setting::get('free_shipping_threshold', 150) ? 0 : (float) Setting::get('shipping_fee', 15);

        $order = Order::create([
            'order_number' => 'LUXE-' . strtoupper(Str::random(8)),
            'user_id' => auth()->id(),
            'total' => $total + $shipping,
            'shipping_address' => $request->shipping_address,
            'city' => $request->city,
            'phone' => $request->phone,
            'payment_method' => $request->payment_method,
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

        CartItem::where('user_id', auth()->id())->delete();

        return redirect()->route('orders.show', $order)->with('success', 'Order placed successfully!');
    }
}
