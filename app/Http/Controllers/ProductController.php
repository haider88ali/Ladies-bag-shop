<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function index()
    {
        $products = Product::whereNotIn('category', Category::HIDDEN)
            ->latest()->latest('id')->get()
            ->map(fn ($p) => array_merge($p->toArray(), ['discount' => $p->discount_percentage]));

        $categories = Category::whereNotIn('name', Category::HIDDEN)->orderBy('name')->pluck('name');

        return Inertia::render('Shop', [
            'products' => $products,
            'categories' => $categories,
        ]);
    }

    public function show(Product $product)
    {
        $related = Product::where('category', $product->category)
            ->where('id', '!=', $product->id)
            ->limit(4)
            ->get()
            ->map(fn ($p) => array_merge($p->toArray(), ['discount' => $p->discount_percentage]));

        $colorSiblings = $product->colorSiblings()
            ->orderBy('name')
            ->get(['id', 'slug', 'name', 'color', 'color_hex', 'images']);

        return Inertia::render('ProductDetail', [
            'product' => array_merge($product->toArray(), ['discount' => $product->discount_percentage]),
            'related' => $related,
            'colorSiblings' => $colorSiblings,
        ]);
    }
}
