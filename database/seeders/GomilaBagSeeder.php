<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;

/**
 * Bags from gomilaintersole.pk/collections/womens-bag. Data lives in
 * database/data/gomila_bags.json, photos in storage/app/public/products/gomila.
 * Safe to re-run: products are matched by slug and updated in place.
 */
class GomilaBagSeeder extends Seeder
{
    public function run(): void
    {
        $bags = json_decode(file_get_contents(database_path('data/gomila_bags.json')), true);
        $categoryIds = Category::pluck('id', 'name');

        foreach ($bags as $bag) {
            Product::updateOrCreate(['slug' => $bag['slug']], $bag + [
                'category_id' => $categoryIds[$bag['category']] ?? null,
                'stock' => 10,
            ]);
        }
    }
}
