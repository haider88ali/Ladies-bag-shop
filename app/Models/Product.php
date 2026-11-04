<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Product extends Model
{
    protected $fillable = [
        'name', 'slug', 'description', 'price', 'original_price',
        'category', 'category_id', 'color', 'color_variants', 'images',
        'stock', 'is_featured', 'is_new', 'on_sale',
        'rating', 'reviews_count',
    ];

    protected static function booted(): void
    {
        static::saving(function (Product $product) {
            if ($product->category_id && $product->isDirty('category_id')) {
                $product->category = $product->categoryModel?->name ?? $product->category;
            }
        });
    }

    public function categoryModel(): BelongsTo
    {
        return $this->belongsTo(Category::class, 'category_id');
    }

    protected $casts = [
        'images' => 'array',
        'color_variants' => 'array',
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
