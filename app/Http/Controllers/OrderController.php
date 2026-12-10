<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Setting;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function index()
    {
        $orders = Order::with('items.product')
            ->where('user_id', auth()->id())
            ->latest()
            ->get();

        return Inertia::render('Orders/Index', [
            'orders' => $orders,
        ]);
    }

    public function show(Order $order)
    {
        if ($order->user_id !== auth()->id()) {
            abort(403);
        }

        $order->load('items.product');

        return Inertia::render('Orders/Show', [
            'order' => $order,
            'whatsappNumber' => Setting::get('whatsapp_number', ''),
        ]);
    }

    /** Confirmation page for guest checkouts, unlocked by the one-time token issued at checkout. */
    public function guestShow(Order $order, string $token)
    {
        if (! $order->guest_token || ! hash_equals($order->guest_token, $token)) {
            abort(403);
        }

        $order->load('items.product');

        return Inertia::render('Orders/Show', [
            'order' => $order,
            'whatsappNumber' => Setting::get('whatsapp_number', ''),
        ]);
    }
}
