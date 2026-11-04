<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        // Newest first, same order as the shop page.
        $featured = Product::where('is_featured', true)->whereNotIn('category', Category::HIDDEN)
            ->latest()->latest('id')->limit(8)->get()
            ->map(fn ($p) => array_merge($p->toArray(), ['discount' => $p->discount_percentage]));

        $newArrivals = Product::where('is_new', true)->whereNotIn('category', Category::HIDDEN)
            ->latest()->latest('id')->limit(8)->get()
            ->map(fn ($p) => array_merge($p->toArray(), ['discount' => $p->discount_percentage]));

        $categories = Category::withCount('products')
            ->whereHas('products')
            ->whereNotIn('name', Category::HIDDEN)
            ->orderByDesc('products_count')
            ->limit(5)
            ->get()
            ->map(function ($c) {
                $sampleProduct = $c->products()->whereNotNull('images')->first();

                return [
                    'name' => $c->name,
                    'image' => $c->image ?? ($sampleProduct?->images[0] ?? null),
                    'count' => $c->products_count,
                ];
            });

        return Inertia::render('Home', [
            'featuredProducts' => $featured,
            'newArrivals' => $newArrivals,
            'categories' => $categories,
        ]);
    }
}
