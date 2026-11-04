<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class TrendingProductSeeder extends Seeder
{
    /**
     * Adds the top trending bag categories identified from TikTok, Instagram,
     * and Google Trends research (Nov 2026): woven/chain totes, statement
     * chain-hardware crossbodies, barrel/bowling bags, and oversized slouchy
     * shoulder bags.
     */
    public function run(): void
    {
        $products = [
            [
                'name' => 'Capri Woven Chain Tote',
                'slug' => 'capri-woven-chain-tote',
                'description' => 'The hand-woven leather basketweave gives the Capri Tote its signature texture, while the oversized gold chain handle turns an everyday carry into a statement piece. Spacious enough for daily essentials, structured enough for the office.',
                'price' => 259,
                'category' => 'Woven Totes',
                'color' => 'Cognac',
                'color_variants' => ['#8B5E3C', '#5C3D28', '#D4A574'],
                'images' => ['https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?w=800&h=1000&fit=crop&q=80'],
                'is_featured' => true,
                'is_new' => true,
                'rating' => 5,
                'reviews_count' => 18,
            ],
            [
                'name' => 'Montage Studded Chain Crossbody',
                'slug' => 'montage-studded-chain-crossbody',
                'description' => 'Pyramid studs and a polished gold chain strap give the Montage Crossbody its edge. Compact, structured, and worn at an angle for that off-duty runway look.',
                'price' => 179,
                'original_price' => 219,
                'category' => 'Chain Crossbody',
                'color' => 'Dove Grey',
                'color_variants' => ['#9CA3AF', '#000', '#C9A96E'],
                'images' => ['https://images.unsplash.com/photo-1559563458-527698bf5295?w=800&h=1000&fit=crop&q=80'],
                'is_featured' => true,
                'on_sale' => true,
                'is_new' => true,
                'rating' => 4,
                'reviews_count' => 9,
            ],
            [
                'name' => 'Soho Barrel Bag',
                'slug' => 'soho-barrel-bag',
                'description' => 'The rounded barrel silhouette is 2026\'s fastest-rising bag shape. Dual top handles, a detachable crossbody strap, and a pebbled finish make the Soho Barrel Bag equally at home on a commute or a weekend trip.',
                'price' => 229,
                'category' => 'Barrel Bags',
                'color' => 'Taupe',
                'color_variants' => ['#A99685', '#5C3D28', '#000'],
                'images' => ['https://images.unsplash.com/photo-1713425884368-9079ba200325?w=800&h=1000&fit=crop&q=80'],
                'is_featured' => true,
                'is_new' => true,
                'rating' => 5,
                'reviews_count' => 6,
            ],
            [
                'name' => 'Nola Slouchy Hobo',
                'slug' => 'nola-slouchy-hobo',
                'description' => 'Soft, unstructured, and generously oversized, the Nola Hobo slumps perfectly on the shoulder. A full-grain pebbled leather exterior with a front zip pocket keeps it as practical as it is relaxed.',
                'price' => 249,
                'category' => 'Oversized Shoulder Bags',
                'color' => 'Black',
                'color_variants' => ['#000', '#5C3D28'],
                'images' => ['https://images.unsplash.com/photo-1751242864911-1461a0b3a2aa?w=800&h=1000&fit=crop&q=80'],
                'is_featured' => true,
                'is_new' => true,
                'rating' => 5,
                'reviews_count' => 4,
            ],
        ];

        foreach ($products as $product) {
            Product::updateOrCreate(['slug' => $product['slug']], $product);
        }
    }
}
