import { Link, router } from '@inertiajs/react';
import { useMoney } from '../utils/money';
import { Minus, Plus, X, ShoppingBag } from 'lucide-react';

export default function CartDrawer({ open, onClose, cartItems = [], loading, onChanged }) {
    const money = useMoney();

    const primaryImage = (product) => {
        return product.images?.[0] || 'https://placehold.co/160x180/F5E6D8/8B5E3C?text=' + encodeURIComponent(product.name);
    };

    const updateQty = (item, qty) => {
        router.patch(`/cart/${item.id}`, { quantity: qty }, { preserveScroll: true, onSuccess: onChanged });
    };

    const removeItem = (item) => {
        router.delete(`/cart/${item.id}`, { preserveScroll: true, onSuccess: onChanged });
    };

    const subtotal = cartItems.reduce((s, i) => s + i.product.price * i.quantity, 0);

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-[60]">
            <div className="absolute inset-0 bg-black/40" onClick={onClose} />
            <div className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-xl">
                <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
                    <h3 className="font-display text-lg font-black uppercase tracking-tight text-gray-900">
                        Added to Cart{cartItems.length > 0 ? ` (${cartItems.length})` : ''}
                    </h3>
                    <button onClick={onClose} className="p-1 text-gray-400 hover:text-gray-700">
                        <X size={20} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto px-6 py-4">
                    {loading ? (
                        <p className="py-10 text-center text-sm text-gray-400">Loading…</p>
                    ) : cartItems.length === 0 ? (
                        <div className="py-20 text-center">
                            <ShoppingBag size={40} className="mx-auto mb-4 text-gray-300" />
                            <p className="text-gray-500">Your cart is empty</p>
                        </div>
                    ) : (
                        <div className="space-y-5">
                            {cartItems.map((item) => (
                                <div key={item.id} className="flex gap-4">
                                    <Link href={`/product/${item.product.slug}`} onClick={onClose}>
                                        <img src={primaryImage(item.product)} alt={item.product.name} className="h-20 w-16 rounded-md bg-blush object-cover" />
                                    </Link>
                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-start justify-between gap-2">
                                            <Link href={`/product/${item.product.slug}`} onClick={onClose} className="min-w-0">
                                                <p className="truncate text-sm font-semibold text-gray-900 hover:text-primary-dark">{item.product.name}</p>
                                            </Link>
                                            <button onClick={() => removeItem(item)} className="shrink-0 p-1 text-gray-400 hover:text-red-500">
                                                <X size={16} />
                                            </button>
                                        </div>
                                        <p className="text-xs text-gray-400">{item.selected_color || item.product.color}</p>
                                        <div className="mt-2 flex items-center justify-between">
                                            <div className="inline-flex items-center rounded-md border border-gray-200">
                                                <button onClick={() => updateQty(item, Math.max(1, item.quantity - 1))} className="p-1.5"><Minus size={12} /></button>
                                                <span className="w-6 text-center text-xs font-semibold">{item.quantity}</span>
                                                <button onClick={() => updateQty(item, Math.min(10, item.quantity + 1))} className="p-1.5"><Plus size={12} /></button>
                                            </div>
                                            <p className="text-sm font-bold text-primary-dark">{money(item.product.price * item.quantity)}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {cartItems.length > 0 && (
                    <div className="border-t border-gray-100 px-6 py-5">
                        <div className="mb-4 flex justify-between text-sm font-semibold text-gray-900">
                            <span>Subtotal</span>
                            <span>{money(subtotal)}</span>
                        </div>
                        <Link
                            href="/checkout"
                            className="block w-full rounded-md bg-primary-dark py-3.5 text-center text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-primary"
                        >
                            Checkout
                        </Link>
                        <Link href="/cart" onClick={onClose} className="mt-3 block text-center text-sm font-medium text-primary-dark hover:text-accent">
                            View Cart
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
