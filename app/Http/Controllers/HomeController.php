<?php

namespace App\Http\Controllers;

use App\Models\Banner;
use App\Models\Category;
use App\Models\InstagramPost;
use App\Models\Product;
use App\Models\Testimonial;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        $banners = Banner::where('position', 'hero')->where('is_active', true)->orderBy('sort_order')->orderBy('id')->get();
        $promoBanner = Banner::where('position', 'promo')->where('is_active', true)->orderBy('sort_order')->orderBy('id')->first();
        $offerBanners = Banner::where('position', 'offer')->where('is_active', true)->orderBy('sort_order')->orderBy('id')->get();
        $testimonials = Testimonial::where('is_active', true)->orderBy('sort_order')->orderBy('id')->get();
        $instagramPosts = InstagramPost::where('is_active', true)->orderBy('sort_order')->orderBy('id')->get();

        // Lower home_sort_order shows first; newest first among ties.
        $featured = Product::where('is_featured', true)->whereNotIn('category', Category::HIDDEN)
            ->orderBy('home_sort_order')->latest()->latest('id')->limit(12)->get()
            ->map(fn ($p) => array_merge($p->toArray(), ['discount' => $p->discount_percentage]));

        $newArrivals = Product::where('is_new', true)->whereNotIn('category', Category::HIDDEN)
            ->orderBy('home_sort_order')->latest()->latest('id')->limit(12)->get()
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
            'banners' => $banners,
            'promoBanner' => $promoBanner,
            'offerBanners' => $offerBanners,
            'testimonials' => $testimonials,
            'instagramPosts' => $instagramPosts,
        ]);
    }
}
