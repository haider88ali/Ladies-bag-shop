<?php

namespace App\Mail;

use App\Models\Order;
use App\Models\Setting;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class NewOrderAdmin extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public Order $order)
    {
    }

    public function envelope(): Envelope
    {
        $customerEmail = $this->order->user->email ?? $this->order->email;

        return new Envelope(
            subject: "New Order — {$this->order->order_number}",
            replyTo: $customerEmail ? [$customerEmail] : [],
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'emails.orders.new-admin',
            with: [
                'order' => $this->order,
                'customerName' => $this->order->user->name ?? 'Guest',
                'customerEmail' => $this->order->user->email ?? $this->order->email,
                'currencySymbol' => Setting::get('currency_symbol', 'Pkr'),
                'adminUrl' => route('admin.orders.show', $this->order),
            ],
        );
    }
}
