<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Banner;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class BannerController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Banners/Index', [
            'banners' => Banner::orderBy('sort_order')->orderBy('id')->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Banners/Create', [
            'nextSortOrder' => (int) Banner::max('sort_order') + 1,
        ]);
    }

    public function store(Request $request)
    {
        Banner::create($this->validateBanner($request));

        return redirect()->route('admin.banners.index')->with('success', 'Banner added.');
    }

    public function edit(Banner $banner)
    {
        return Inertia::render('Admin/Banners/Edit', [
            'banner' => $banner,
        ]);
    }

    public function update(Request $request, Banner $banner)
    {
        $banner->update($this->validateBanner($request));

        return redirect()->route('admin.banners.index')->with('success', 'Banner updated.');
    }

    public function destroy(Banner $banner)
    {
        $banner->delete();

        return back()->with('success', 'Banner deleted.');
    }

    public function uploadImage(Request $request)
    {
        $request->validate([
            'image' => 'required|image|max:5120',
        ]);

        $path = $request->file('image')->store('banners', 'public');

        return response()->json(['url' => Storage::url($path)]);
    }

    private function validateBanner(Request $request): array
    {
        $isPromo = $request->position === 'promo';
        $isOffer = $request->position === 'offer';

        $data = $request->validate([
            'position' => 'required|in:hero,promo,offer',
            'image' => $isPromo ? 'nullable|string' : 'required|string',
            'images' => $isPromo ? 'required|array|min:1' : 'nullable|array',
            'images.*' => 'string',
            'tag' => 'nullable|string|max:100',
            'title' => $isOffer ? 'nullable|string|max:255' : 'required|string|max:255',
            'subtitle' => 'nullable|string|max:500',
            'cta_text' => 'nullable|string|max:50',
            'href' => 'nullable|string|max:255',
            'bg_color' => 'nullable|string|max:20',
            'sort_order' => 'nullable|integer',
            'is_active' => 'boolean',
        ]);

        if ($isPromo) {
            $data['images'] = $data['images'] ?? [];
            $data['image'] = $data['images'][0] ?? '';
        } else {
            $data['images'] = null;
        }

        $data['title'] = $data['title'] ?: 'Offer';
        $data['cta_text'] = $data['cta_text'] ?: 'Shop Now';
        $data['href'] = $data['href'] ?: '/shop';
        $data['bg_color'] = $data['bg_color'] ?: '#F4E4E1';
        $data['sort_order'] = $data['sort_order'] ?? 0;

        return $data;
    }
}
