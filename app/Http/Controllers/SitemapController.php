<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Support\Facades\Response;
use Illuminate\Support\Str;

class SitemapController extends Controller
{
    public function index()
    {
        $staticUrls = [
            ['loc' => url('/'), 'priority' => '1.0'],
            ['loc' => url('/shop'), 'priority' => '0.9'],
            ['loc' => url('/new-arrivals'), 'priority' => '0.7'],
            ['loc' => url('/sale'), 'priority' => '0.7'],
            ['loc' => url('/contact'), 'priority' => '0.3'],
            ['loc' => url('/terms'), 'priority' => '0.2'],
            ['loc' => url('/privacy'), 'priority' => '0.2'],
        ];

        $categories = Category::whereNotIn('name', Category::HIDDEN)
            ->whereHas('products')
            ->pluck('name')
            ->map(fn ($name) => [
                'loc' => url('/shop/'.Str::slug($name)),
                'priority' => '0.7',
            ]);

        $products = Product::whereNotIn('category', Category::HIDDEN)
            ->select('slug', 'updated_at')
            ->get()
            ->map(fn ($p) => [
                'loc' => url("/product/{$p->slug}"),
                'lastmod' => $p->updated_at->toAtomString(),
                'priority' => '0.8',
            ]);

        $urls = collect($staticUrls)->concat($categories)->concat($products);

        $xml = view('sitemap', ['urls' => $urls])->render();

        return Response::make($xml, 200, ['Content-Type' => 'application/xml']);
    }
}
