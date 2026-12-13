<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Services\WhatsAppAi;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

use function Illuminate\Support\defer;

class Product extends Model
{
    protected $fillable = [
        'name', 'slug', 'description', 'price', 'original_price',
        'category', 'category_id', 'color', 'color_group', 'color_hex', 'color_variants', 'images',
        'stock', 'is_featured', 'is_new', 'on_sale', 'free_gift_text', 'features',
        'home_sort_order', 'rating', 'reviews_count',
    ];

    protected static function booted(): void
    {
        static::saving(function (Product $product) {
            if ($product->category_id && $product->isDirty('category_id')) {
                $product->category = $product->categoryModel?->name ?? $product->category;
            }
        });

        // Keep the WhatsApp AI's copy in step, after the response so a slow or offline API never holds up the shop.
        // "updated" rather than "saved", because checkout's decrement('stock') only fires "updated".
        $push = fn (Product $product) => defer(fn () => rescue(fn () => self::whatsAppAi()?->pushProduct($product->fresh() ?? $product)));

        static::created($push);
        static::updated(function (Product $product) use ($push) {
            if ($product->wasChanged(['name', 'price', 'stock', 'color', 'category'])) {
                $push($product);
            }
        });

        static::deleted(function (Product $product) {
            defer(fn () => rescue(fn () => self::whatsAppAi()?->pushRemoved($product)));
        });
    }

    private static function whatsAppAi(): ?WhatsAppAi
    {
        $client = app(WhatsAppAi::class);

        return $client->enabled() ? $client : null;
    }

    public function categoryModel(): BelongsTo
    {
        return $this->belongsTo(Category::class, 'category_id');
    }

    public function colorSiblings()
    {
        if (! $this->color_group) {
            return self::query()->whereRaw('0 = 1');
        }

        return self::where('color_group', $this->color_group)->where('id', '!=', $this->id);
    }

    protected $casts = [
        'images' => 'array',
        'color_variants' => 'array',
        'features' => 'array',
        'price' => 'decimal:2',
        'original_price' => 'decimal:2',
        'is_featured' => 'boolean',
        'is_new' => 'boolean',
        'on_sale' => 'boolean',
    ];

    public function getDiscountPercentageAttribute(): ?int
    {
        if ($this->original_price && $this->original_price > $this->price) {
            return round((($this->original_price - $this->price) / $this->original_price) * 100);
        }
        return null;
    }
}
