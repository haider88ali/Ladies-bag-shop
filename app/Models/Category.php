<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Category extends Model
{
    /**
     * Categories kept in the database but not surfaced on the storefront
     * (Shop filters, Home sections). Safe to remove a name from this list
     * to bring that category back without re-seeding anything.
     */
    public const HIDDEN = ['Barrel Bags', 'Oversized Shoulder Bags', 'Backpacks'];

    protected $fillable = ['name', 'slug', 'image'];

    public function products(): HasMany
    {
        return $this->hasMany(Product::class);
    }
}
