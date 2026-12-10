<?php

namespace App\Http\Controllers\Concerns;

use App\Models\Order;
use Illuminate\Http\Request;

trait IdentifiesCart
{
    /**
     * A where() clause that scopes cart_items to the current visitor:
     * by user_id when logged in, otherwise by their guest cart_token cookie.
     */
    protected function cartOwner(Request $request): array
    {
        return auth()->check()
            ? ['user_id' => auth()->id()]
            : ['session_id' => $request->attributes->get('cart_token')];
    }

    /**
     * Guards an order page/update: owner's account, or the guest_token issued at checkout.
     */
    protected function authorizeOrder(Request $request, Order $order): void
    {
        if ($order->user_id) {
            if ($order->user_id !== auth()->id()) {
                abort(403);
            }
            return;
        }

        if (! $order->guest_token || ! hash_equals($order->guest_token, (string) $request->query('guest_token'))) {
            abort(403);
        }
    }
}
