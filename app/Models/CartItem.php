<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CartItem extends Model
{
    protected $fillable = ['user_id', 'session_id', 'product_id', 'selected_color', 'quantity'];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    /** Folds a guest's cart (by cart_token) into their account on login/register. */
    public static function mergeGuestInto(?string $sessionId, int $userId): void
    {
        if (! $sessionId) {
            return;
        }

        static::where('session_id', $sessionId)->get()->each(function (self $guestItem) use ($userId) {
            $existing = static::where('user_id', $userId)
                ->where('product_id', $guestItem->product_id)
                ->first();

            if ($existing) {
                $existing->update(['quantity' => $existing->quantity + $guestItem->quantity]);
                $guestItem->delete();
            } else {
                $guestItem->update(['user_id' => $userId, 'session_id' => null]);
            }
        });
    }
}
