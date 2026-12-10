<?php

namespace App\Models;

use App\Services\WhatsAppAi;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

use function Illuminate\Support\defer;

class Order extends Model
{
    protected $fillable = [
        'order_number', 'user_id', 'email', 'guest_token', 'total', 'status',
        'shipping_address', 'city', 'phone',
        'payment_method', 'payment_id', 'payment_status',
    ];

    protected $casts = [
        'total' => 'decimal:2',
    ];

    protected static function booted(): void
    {
        // Orders taken on WhatsApp: tell the WhatsApp AI when the shop ships them or marks them paid.
        static::updated(function (Order $order) {
            if ($order->source === 'whatsapp' && $order->wasChanged(['status', 'payment_status'])) {
                $client = app(WhatsAppAi::class);
                defer(fn () => rescue(fn () => $client->enabled() ? $client->pushOrderStatus($order) : null));
            }
        });
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }
}
