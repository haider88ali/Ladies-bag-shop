<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Concerns\IdentifiesCart;
use App\Models\CartItem;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CartController extends Controller
{
    use IdentifiesCart;

    public function index(Request $request)
    {
        $cartItems = CartItem::with('product')
            ->where($this->cartOwner($request))
            ->get();

        return Inertia::render('Cart', [
            'cartItems' => $cartItems,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'integer|min:1|max:10',
            'selected_color' => 'nullable|string',
        ]);

        $owner = $this->cartOwner($request);

        $existing = CartItem::where($owner)
            ->where('product_id', $request->product_id)
            ->first();

        if ($existing) {
            $existing->update(['quantity' => $existing->quantity + ($request->quantity ?? 1)]);
        } else {
            CartItem::create([
                ...$owner,
                'product_id' => $request->product_id,
                'quantity' => $request->quantity ?? 1,
                'selected_color' => $request->selected_color,
            ]);
        }

        return back()->with('success', 'Added to cart!');
    }

    public function update(Request $request, CartItem $cartItem)
    {
        $this->authorizeCartItem($request, $cartItem);

        $request->validate(['quantity' => 'required|integer|min:1|max:10']);
        $cartItem->update(['quantity' => $request->quantity]);

        return back();
    }

    public function destroy(Request $request, CartItem $cartItem)
    {
        $this->authorizeCartItem($request, $cartItem);

        $cartItem->delete();
        return back()->with('success', 'Item removed from cart.');
    }

    public function count(Request $request)
    {
        $count = CartItem::where($this->cartOwner($request))->sum('quantity');

        return response()->json(['count' => $count]);
    }

    /** Lightweight JSON feed for the header's cart drawer (avoids a full Inertia page render). */
    public function items(Request $request)
    {
        $cartItems = CartItem::with('product')->where($this->cartOwner($request))->get();

        return response()->json(['cartItems' => $cartItems]);
    }

    private function authorizeCartItem(Request $request, CartItem $cartItem): void
    {
        foreach ($this->cartOwner($request) as $key => $value) {
            if ($cartItem->{$key} !== $value) {
                abort(403);
            }
        }
    }
}
