import { useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import { useMoney } from '../utils/money';
import { Heart, ShoppingBag, Check } from 'lucide-react';

const MAX_SWATCHES = 5;

export default function ProductCard({ product }) {
    const [liked, setLiked] = useState(false);
    const [adding, setAdding] = useState(false);
    const [added, setAdded] = useState(false);
    const { settings = {} } = usePage().props;
    const money = useMoney();

    const images = Array.isArray(product.images) && product.images.length > 0 ? product.images : [product.image];
    const hoverImage = images[1];
    const colors = product.color_variants || product.colors || [];
    const visibleColors = colors.slice(0, MAX_SWATCHES);
    const extraColors = colors.length - MAX_SWATCHES;
    const discount = product.discount || product.discount_percentage || 0;
    const isNew = product.is_new || product.isNew;
    const soldOut = product.stock === 0;
    const lowStock = typeof product.stock === 'number' && product.stock > 0 && product.stock <= 5;
    const href = `/product/${product.slug}`;

    const toggleLike = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setLiked((l) => !l);
    };

    const quickAdd = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (soldOut || adding) return;
        setAdding(true);
        router.post(route('cart.store'), { product_id: product.id, quantity: 1 }, {
            preserveScroll: true,
            onSuccess: () => {
                setAdded(true);
                setTimeout(() => setAdded(false), 1800);
                window.dispatchEvent(new CustomEvent('cart:added'));
            },
            onFinish: () => setAdding(false),
        });
    };

    return (
        <div className="group relative">
            <Link href={href} className="block relative aspect-[4/5] overflow-hidden rounded-md bg-[#F3EFE9]">
                <img
                    src={images[0]}
                    alt={product.name}
                    loading="lazy"
                    className={`absolute inset-0 w-full h-full object-cover transition duration-500 ease-out group-hover:scale-[1.04] ${hoverImage ? 'group-hover:opacity-0' : ''} ${soldOut ? 'opacity-60' : ''}`}
                />
                {hoverImage && (
                    <img
                        src={hoverImage}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover opacity-0 transition duration-500 ease-out group-hover:opacity-100 group-hover:scale-[1.04]"
                    />
                )}

                <div className="absolute top-3 left-3 flex flex-col items-start gap-1.5 z-10">
                    {soldOut && <span className="bg-white text-gray-900 text-[10px] font-semibold uppercase tracking-[0.12em] px-2.5 py-1 rounded-full">Sold Out</span>}
                    {!soldOut && isNew && <span className="bg-primary-dark text-white text-[10px] font-semibold uppercase tracking-[0.12em] px-2.5 py-1 rounded-full">New</span>}
                    {!soldOut && discount > 0 && <span className="bg-accent text-white text-[10px] font-semibold uppercase tracking-[0.12em] px-2.5 py-1 rounded-full">-{discount}%</span>}
                    {!soldOut && product.free_gift_text && <span className="bg-emerald-600 text-white text-[10px] font-semibold uppercase tracking-[0.12em] px-2.5 py-1 rounded-full">🎁 Free Gift</span>}
                </div>

                <button
                    type="button"
                    onClick={toggleLike}
                    aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
                    className="absolute top-3 right-3 z-10 p-2 bg-white/90 rounded-full shadow-sm hover:bg-white transition-colors"
                >
                    <Heart size={16} className={liked ? 'fill-accent text-accent' : 'text-gray-700'} />
                </button>

                {/* Quick add: round icon on mobile, slide-up bar on hover for desktop */}
                {!soldOut && (
                    <button
                        type="button"
                        onClick={quickAdd}
                        disabled={adding}
                        aria-label="Add to bag"
                        className="absolute z-10 bottom-3 right-3 p-2.5 rounded-full bg-primary-dark text-white shadow-md transition-all duration-300 hover:bg-accent disabled:opacity-70 min-[1000px]:left-3 min-[1000px]:flex min-[1000px]:items-center min-[1000px]:justify-center min-[1000px]:gap-2 min-[1000px]:py-3 min-[1000px]:translate-y-4 min-[1000px]:opacity-0 min-[1000px]:group-hover:translate-y-0 min-[1000px]:group-hover:opacity-100 min-[1000px]:focus-visible:translate-y-0 min-[1000px]:focus-visible:opacity-100"
                    >
                        {added ? <Check size={16} /> : <ShoppingBag size={16} />}
                        <span className="hidden min-[1000px]:inline text-[11px] font-semibold uppercase tracking-[0.14em]">
                            {added ? 'Added' : adding ? 'Adding…' : 'Quick Add'}
                        </span>
                    </button>
                )}
            </Link>

            <div className="pt-4 px-0.5">
                {product.category && (
                    <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-gray-400 mb-1">{product.category}</p>
                )}
                <Link href={href}>
                    <h3 className="text-sm font-medium text-[#1A1A1A] leading-snug line-clamp-2 hover:underline underline-offset-4">{product.name}</h3>
                </Link>
                <div className="flex items-baseline gap-2 mt-1.5">
                    <span className={`text-sm font-semibold ${discount > 0 ? 'text-accent' : 'text-gray-900'}`}>{money(product.price)}</span>
                    {product.original_price && <span className="text-xs text-gray-400 line-through">{money(product.original_price)}</span>}
                </div>
                {product.free_gift_text && (
                    <p className="text-[11px] text-emerald-600 font-medium mt-0.5">+ Free {product.free_gift_text}</p>
                )}
                {(colors.length > 0 || lowStock) && (
                    <div className="flex items-center justify-between gap-2 mt-2.5">
                        <div className="flex items-center gap-1.5">
                            {visibleColors.map((color, i) => (
                                <span
                                    key={i}
                                    className="w-3.5 h-3.5 rounded-full shrink-0"
                                    style={{ backgroundColor: color.hex ?? color, boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.14)' }}
                                />
                            ))}
                            {extraColors > 0 && <span className="text-[11px] text-gray-400 ml-0.5">+{extraColors}</span>}
                        </div>
                        {lowStock && <span className="text-[11px] font-medium text-accent">Only {product.stock} left</span>}
                    </div>
                )}
            </div>
        </div>
    );
}
