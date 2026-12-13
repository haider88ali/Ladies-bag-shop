<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $products = Product::with('categoryModel')
            ->when($request->search, fn ($q, $search) => $q->where('name', 'like', "%{$search}%"))
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Admin/Products/Index', [
            'products' => $products,
            'filters' => $request->only('search'),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Products/Create', [
            'categories' => Category::orderBy('name')->get(['id', 'name']),
            'colorGroups' => $this->existingColorGroups(),
        ]);
    }

    public function store(Request $request)
    {
        $data = $this->validateProduct($request);
        $data['slug'] = $this->uniqueSlug($data['name']);
        $data['category'] = Category::find($data['category_id'])->name;
        $data['color_group'] = $this->resolveColorGroup($data['color_group'], $data['name'], $data['color']);
        $data['home_sort_order'] = $data['home_sort_order'] ?? 0;

        Product::create($data);

        return redirect()->route('admin.products.index')->with('success', 'Product created.');
    }

    public function edit(Product $product)
    {
        return Inertia::render('Admin/Products/Edit', [
            'product' => $product,
            'categories' => Category::orderBy('name')->get(['id', 'name']),
            'colorGroups' => $this->existingColorGroups(),
        ]);
    }

    public function update(Request $request, Product $product)
    {
        $data = $this->validateProduct($request, $product->id);
        $data['category'] = Category::find($data['category_id'])->name;
        $data['color_group'] = $this->resolveColorGroup($data['color_group'], $data['name'], $data['color']);
        $data['home_sort_order'] = $data['home_sort_order'] ?? 0;

        if ($data['name'] !== $product->name) {
            $data['slug'] = $this->uniqueSlug($data['name'], $product->id);
        }

        $product->update($data);

        return redirect()->route('admin.products.index')->with('success', 'Product updated.');
    }

    public function destroy(Product $product)
    {
        $product->delete();

        return back()->with('success', 'Product deleted.');
    }

    public function uploadImage(Request $request)
    {
        $request->validate([
            'image' => 'required|image|max:5120',
        ]);

        $path = $request->file('image')->store('products', 'public');

        return response()->json(['url' => Storage::url($path)]);
    }

    private function validateProduct(Request $request, ?int $ignoreId = null): array
    {
        return $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric|min:0',
            'original_price' => 'nullable|numeric|min:0',
            'category_id' => 'required|exists:categories,id',
            'color' => 'required|string|max:100',
            'color_group' => 'nullable|string|max:100',
            'color_hex' => 'nullable|string|max:20',
            'color_variants' => 'nullable|array',
            'images' => 'nullable|array',
            'images.*' => 'string',
            'stock' => 'required|integer|min:0',
            'is_featured' => 'boolean',
            'is_new' => 'boolean',
            'on_sale' => 'boolean',
            'home_sort_order' => 'nullable|integer',
            'free_gift_text' => 'nullable|string|max:100',
            'features' => 'nullable|array',
            'features.*' => 'string|max:255',
            'rating' => 'nullable|integer|min:1|max:5',
            'reviews_count' => 'nullable|integer|min:0',
        ]);
    }

    private function resolveColorGroup(?string $colorGroup, string $name, string $color): ?string
    {
        if ($colorGroup) {
            return Str::slug($colorGroup);
        }

        // e.g. "Reina Croc Handbag – Maroon" + color "Maroon" -> "reina-croc-handbag",
        // regardless of where/how the color appears in the name, so every color
        // of the same bag resolves to the same group.
        $withoutColor = str_ireplace($color, '', $name);
        $withoutColor = trim($withoutColor, " -–—:|(),\t\n\r\0\x0B");

        return $withoutColor !== '' ? Str::slug($withoutColor) : null;
    }

    private function existingColorGroups()
    {
        return Product::whereNotNull('color_group')->distinct()->orderBy('color_group')->pluck('color_group');
    }

    private function uniqueSlug(string $name, ?int $ignoreId = null): string
    {
        $base = Str::slug($name);
        $slug = $base;
        $i = 1;

        while (Product::where('slug', $slug)->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))->exists()) {
            $slug = "{$base}-{$i}";
            $i++;
        }

        return $slug;
    }
}
