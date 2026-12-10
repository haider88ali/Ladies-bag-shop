<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Banner extends Model
{
    protected $fillable = [
        'image', 'images', 'position', 'tag', 'title', 'subtitle', 'cta_text', 'href', 'bg_color', 'sort_order', 'is_active',
    ];

    protected $casts = [
        'images' => 'array',
        'is_active' => 'boolean',
    ];
}
