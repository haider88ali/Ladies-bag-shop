<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds. Backfills a Category row for every distinct
     * category string on the products table, then links products to it.
     */
    public function run(): void
    {
        $names = Product::whereNull('category_id')
            ->whereNotNull('category')
            ->distinct()
            ->pluck('category');

        foreach ($names as $name) {
            $category = Category::firstOrCreate(
                ['name' => $name],
                ['slug' => Str::slug($name)]
            );

            if (! $category->image) {
                $sample = Product::where('category', $name)->whereNotNull('images')->first();
                if ($sample && ! empty($sample->images)) {
                    $category->update(['image' => $sample->images[0]]);
                }
            }

            Product::where('category', $name)->update(['category_id' => $category->id]);
        }
    }
}
