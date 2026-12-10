import MainLayout from '../Layouts/MainLayout';
import Seo from '../Components/Seo';
import { Link, router, usePage } from '@inertiajs/react';
import { useMoney } from '../utils/money';
import { Minus, Plus, X, ShoppingBag, ArrowRight } from 'lucide-react';

export default function Cart({ cartItems = [] }) {
    const money = useMoney();
    const updateQty = (item, qty) => {
        router.patch(`/cart/${item.id}`, { quantity: qty }, { preserveScroll: true });
    };

    const removeItem = (item) => {
        router.delete(`/cart/${item.id}`, { preserveScroll: true });
    };

    const subtotal = cartItems.reduce((s, i) => s + i.product.price * i.quantity, 0);
    const { settings = {} } = usePage().props;
    const shipping = subtotal >= Number(settings.free_shipping_threshold ?? 0) ? 0 : Number(settings.shipping_fee ?? 0);
    const total = subtotal + shipping;

    const primaryImage = (product) => {
        return product.images?.[0] || 'https://placehold.co/200x200/F5E6D8/8B5E3C?text=' + encodeURIComponent(product.name);
    };

    return (
        <MainLayout>
            <Seo title="Your Cart" noindex />
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h1 className="font-display text-4xl font-black text-gray-900 uppercase tracking-tight mb-10">Shopping Cart</h1>

                {cartItems.length === 0 ? (
                    <div className="text-center py-20">
                        <ShoppingBag size={48} className="mx-auto text-gray-300 mb-4" />
                        <p className="text-gray-500 text-lg mb-6">Your cart is empty</p>
                        <Link href="/shop" className="inline-flex items-center gap-2 bg-primary-dark text-white px-8 py-3 rounded-md font-bold text-sm uppercase tracking-wider hover:bg-primary transition-colors">
                            Continue Shopping <ArrowRight size={16} />
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2 space-y-6">
                            {cartItems.map((item) => (
                                <div key={item.id} className="flex gap-5 bg-white p-5 rounded-lg border border-gray-100">
                                    <Link href={`/product/${item.product.slug}`}>
                                        <img src={primaryImage(item.product)} alt={item.product.name} className="w-24 h-28 sm:w-28 sm:h-32 rounded-md object-cover bg-blush" />
                                    </Link>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <Link href={`/product/${item.product.slug}`}>
                                                    <h3 className="font-display font-bold text-gray-900 hover:text-primary-dark transition-colors">{item.product.name}</h3>
                                                </Link>
                                                <p className="text-xs text-gray-500 mt-0.5">Color: {item.selected_color || item.product.color}</p>
                                                <p className="text-xs text-gray-400">{item.product.category}</p>
                                            </div>
                                            <button onClick={() => removeItem(item)} className="text-gray-400 hover:text-red-500 transition-colors p-1">
                                                <X size={18} />
                                            </button>
                                        </div>
                                        <div className="flex items-end justify-between mt-4">
                                            <div className="inline-flex items-center border border-gray-200 rounded-md">
                                                <button onClick={() => updateQty(item, Math.max(1, item.quantity - 1))} className="p-2"><Minus size={14} /></button>
                                                <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                                                <button onClick={() => updateQty(item, Math.min(10, item.quantity + 1))} className="p-2"><Plus size={14} /></button>
                                            </div>
                                            <p className="font-bold text-primary-dark text-lg">{money(item.product.price * item.quantity)}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-lg border border-gray-100 p-8 sticky top-28">
                                <h3 className="font-display text-xl font-black text-gray-900 uppercase tracking-tight mb-6">Order Summary</h3>
                                <div className="space-y-3 text-sm">
                                    <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span className="font-semibold">{money(subtotal)}</span></div>
                                    <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span className="font-semibold">{shipping === 0 ? 'Free' : money(shipping)}</span></div>
                                    {shipping === 0 && <p className="text-xs text-green-600">You qualify for free shipping!</p>}
                                </div>
                                <div className="border-t border-gray-100 my-6" />
                                <div className="flex justify-between text-lg font-bold mb-6">
                                    <span>Total</span><span className="text-primary-dark">{money(total)}</span>
                                </div>
                                <Link
                                    href="/checkout"
                                    className="block w-full bg-primary-dark text-white py-4 rounded-md font-bold text-sm uppercase tracking-wider hover:bg-primary transition-colors text-center"
                                >
                                    Proceed to Checkout
                                </Link>
                                <Link href="/shop" className="block text-center text-sm text-primary-dark mt-4 hover:text-accent font-medium">
                                    Continue Shopping
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </MainLayout>
    );
}
