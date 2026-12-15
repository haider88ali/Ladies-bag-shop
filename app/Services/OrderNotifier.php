<?php

namespace App\Services;

use App\Mail\NewOrderAdmin;
use App\Mail\OrderPlaced;
use App\Models\Order;
use Illuminate\Support\Facades\Mail;

class OrderNotifier
{
    /**
     * Email the customer their confirmation and alert the shop admin.
     * Each send is isolated so one failing never blocks the other (or the order).
     */
    public static function placed(Order $order): void
    {
        $customer = $order->user->email ?? $order->email;

        if ($customer) {
            rescue(fn () => Mail::to($customer)->send(new OrderPlaced($order)));
        }

        if ($admin = config('mail.admin_address')) {
            rescue(fn () => Mail::to($admin)->send(new NewOrderAdmin($order)));
        }
    }
}
