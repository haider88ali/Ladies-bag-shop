<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\InstagramPost;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class InstagramPostController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/InstagramPosts/Index', [
            'posts' => InstagramPost::orderBy('sort_order')->orderBy('id')->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/InstagramPosts/Create', [
            'nextSortOrder' => (int) InstagramPost::max('sort_order') + 1,
        ]);
    }

    public function store(Request $request)
    {
        InstagramPost::create($this->validatePost($request));

        return redirect()->route('admin.instagram-posts.index')->with('success', 'Post added.');
    }

    public function edit(InstagramPost $instagramPost)
    {
        return Inertia::render('Admin/InstagramPosts/Edit', [
            'post' => $instagramPost,
        ]);
    }

    public function update(Request $request, InstagramPost $instagramPost)
    {
        $instagramPost->update($this->validatePost($request));

        return redirect()->route('admin.instagram-posts.index')->with('success', 'Post updated.');
    }

    public function destroy(InstagramPost $instagramPost)
    {
        $instagramPost->delete();

        return back()->with('success', 'Post deleted.');
    }

    public function uploadImage(Request $request)
    {
        $request->validate([
            'image' => 'required|image|max:5120',
        ]);

        $path = $request->file('image')->store('instagram', 'public');

        return response()->json(['url' => Storage::url($path)]);
    }

    private function validatePost(Request $request): array
    {
        $data = $request->validate([
            'image' => 'required|string',
            'href' => 'nullable|string|max:255',
            'sort_order' => 'nullable|integer',
            'is_active' => 'boolean',
        ]);

        $data['href'] = $data['href'] ?: '#';
        $data['sort_order'] = $data['sort_order'] ?? 0;

        return $data;
    }
}
