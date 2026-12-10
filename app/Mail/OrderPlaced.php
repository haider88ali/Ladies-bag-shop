<?php

namespace App\Mail;

use App\Models\Order;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class OrderPlaced extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public Order $order)
    {
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: "Order Confirmed — {$this->order->order_number}",
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'emails.orders.placed',
            with: [
                'order' => $this->order,
                'storeName' => \App\Models\Setting::get('store_name', 'ZENUXRY'),
                'currencySymbol' => \App\Models\Setting::get('currency_symbol', 'Pkr'),
                'orderUrl' => $this->order->guest_token
                    ? route('orders.guest-show', ['order' => $this->order, 'token' => $this->order->guest_token])
                    : route('orders.show', $this->order),
            ],
        );
    }
}
