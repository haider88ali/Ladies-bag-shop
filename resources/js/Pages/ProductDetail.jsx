import MainLayout from '../Layouts/MainLayout';
import Seo from '../Components/Seo';
import ProductCard from '../Components/ProductCard';
import { useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import { useMoney } from '../utils/money';
import { Heart, ShoppingBag, Star, Minus, Plus, Truck, RotateCcw, ChevronRight } from 'lucide-react';

export default function ProductDetail({ product, related = [], colorSiblings = [] }) {
    const { settings = {} } = usePage().props;
    const money = useMoney();
    const baseImages = product.images || [];
    const colors = product.color_variants || [];

    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedColor, setSelectedColor] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [liked, setLiked] = useState(false);
    const [activeTab, setActiveTab] = useState('description');
    const [adding, setAdding] = useState(false);
    const [zoomStyle, setZoomStyle] = useState({ transformOrigin: 'center', transform: 'scale(1)' });

    const handleImageMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setZoomStyle({ transformOrigin: `${x}% ${y}%`, transform: 'scale(2.2)' });
    };

    const resetZoom = () => setZoomStyle({ transformOrigin: 'center', transform: 'scale(1)' });

    const activeColor = colors[selectedColor];
    // The gallery is always exactly the product's own photos — a color just jumps to its matching one.
    const images = baseImages;

    const selectColor = (i) => {
        setSelectedColor(i);
        const color = colors[i];
        const targetIndex = color?.images?.length ? baseImages.indexOf(color.images[0]) : -1;
        setSelectedImage(targetIndex >= 0 ? targetIndex : 0);
        resetZoom();
    };

    const selectImage = (i) => {
        setSelectedImage(i);
        resetZoom();
    };

    const addToCart = () => {
        setAdding(true);
        router.post(route('cart.store'), {
            product_id: product.id,
            quantity,
            selected_color: activeColor?.name || (colors.length > 0 ? `Option ${selectedColor + 1}` : product.color),
        }, {
            preserveScroll: true,
            onSuccess: () => window.dispatchEvent(new CustomEvent('cart:added')),
            onFinish: () => setAdding(false),
        });
    };

    const seoKeywords = [product.name, product.category, product.color].filter(Boolean).join(', ');
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        description: product.description,
        image: baseImages,
        category: product.category,
        sku: String(product.id),
        brand: { '@type': 'Brand', name: settings.store_name || 'ZENUXRY' },
        offers: {
            '@type': 'Offer',
            url: typeof window !== 'undefined' ? window.location.href.split('?')[0] : undefined,
            priceCurrency: 'PKR',
            price: product.price,
            itemCondition: 'https://schema.org/NewCondition',
            availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
            // Free inside Lahore; the flat fee applies to every other city (Google can't express a per-city rule).
            shippingDetails: {
                '@type': 'OfferShippingDetails',
                shippingRate: {
                    '@type': 'MonetaryAmount',
                    value: Number(settings.shipping_fee ?? 200),
                    currency: 'PKR',
                },
                shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'PK' },
                deliveryTime: {
                    '@type': 'ShippingDeliveryTime',
                    handlingTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 3, unitCode: 'DAY' },
                    transitTime: { '@type': 'QuantitativeValue', minValue: 3, maxValue: 7, unitCode: 'DAY' },
                },
            },
            hasMerchantReturnPolicy: {
                '@type': 'MerchantReturnPolicy',
                applicableCountry: 'PK',
                returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
                merchantReturnDays: 7,
            },
        },
        ...(product.reviews_count > 0 && {
            aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: product.rating,
                reviewCount: product.reviews_count,
            },
        }),
    };

    return (
        <MainLayout>
            <Seo
                title={product.name}
                description={product.description?.slice(0, 160)}
                keywords={seoKeywords}
                image={baseImages[0]}
                type="product"
                jsonLd={jsonLd}
            />
            <div className="bg-white">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="flex items-center gap-2 text-xs text-gray-400 uppercase tracking-wider mb-8">
                        <span>Home</span><ChevronRight size={12} /><span>Shop</span><ChevronRight size={12} /><span className="text-gray-700">{product.name}</span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Images */}
                        <div>
                            <div className="flex gap-4">
                                {images.length > 1 && (
                                    <div className="hidden sm:flex flex-col gap-3">
                                        {images.map((img, i) => (
                                            <button key={i} onClick={() => selectImage(i)} className={`w-20 h-24 rounded-xl overflow-hidden border-2 transition-all ${i === selectedImage ? 'border-primary' : 'border-transparent opacity-60 hover:opacity-100'}`}>
                                                <img src={img} alt="" className="w-full h-full object-cover" />
                                            </button>
                                        ))}
                                    </div>
                                )}
                                <div
                                    className="flex-1 aspect-[3/4] rounded-2xl overflow-hidden bg-blush cursor-zoom-in"
                                    onMouseMove={handleImageMouseMove}
                                    onMouseLeave={resetZoom}
                                >
                                    <img
                                        src={images[selectedImage] || images[0]}
                                        alt={product.name}
                                        style={zoomStyle}
                                        className="w-full h-full object-cover transition-transform duration-150 ease-out will-change-transform"
                                    />
                                </div>
                            </div>

                            {images.length > 1 && (
                                <div className="flex sm:hidden gap-3 mt-4 overflow-x-auto pb-1">
                                    {images.map((img, i) => (
                                        <button key={i} onClick={() => selectImage(i)} className={`shrink-0 w-16 h-20 rounded-xl overflow-hidden border-2 transition-all ${i === selectedImage ? 'border-primary' : 'border-transparent opacity-60'}`}>
                                            <img src={img} alt="" className="w-full h-full object-cover" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Details */}
                        <div className="flex flex-col justify-center">
                            <p className="text-xs text-primary font-semibold uppercase tracking-[0.2em] mb-2">{product.category}</p>
                            <h1 className="font-display text-3xl sm:text-4xl font-black text-gray-900 mb-3 tracking-tight">{product.name}</h1>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="flex">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={16} className={i < product.rating ? 'fill-primary-dark text-primary-dark' : 'text-gray-300'} />
                                    ))}
                                </div>
                                <span className="text-sm text-gray-500">({product.reviews_count} reviews)</span>
                            </div>
                            <div className="mb-6">
                                <div className="flex items-center gap-3">
                                    <span className="text-3xl font-bold text-primary-dark">{money(product.price)}</span>
                                    {product.original_price && <span className="text-xl text-gray-400 line-through">{money(product.original_price)}</span>}
                                    {product.discount > 0 && <span className="bg-accent text-white text-xs font-bold px-2.5 py-1 rounded-sm">-{product.discount}% OFF</span>}
                                    {product.free_gift_text && <span className="bg-emerald-600 text-white text-xs font-bold px-2.5 py-1 rounded-sm">🎁 FREE GIFT</span>}
                                </div>
                                {product.free_gift_text && (
                                    <p className="text-sm text-emerald-600 font-medium mt-1">+ Free {product.free_gift_text}</p>
                                )}
                            </div>

                            <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>

                            {/* Other colors — each is its own product page */}
                            {colorSiblings.length > 0 && (
                                <div className="mb-6">
                                    <p className="text-sm font-semibold text-gray-900 mb-3">
                                        Color: <span className="font-normal text-gray-500">{product.color}</span>
                                    </p>
                                    <div className="flex gap-3">
                                        <span
                                            title={product.color}
                                            className="w-10 h-10 rounded-full ring-2 ring-primary ring-offset-2"
                                            style={{ backgroundColor: product.color_hex || '#ccc' }}
                                        />
                                        {colorSiblings.map((sibling) => (
                                            <Link
                                                key={sibling.id}
                                                href={`/product/${sibling.slug}`}
                                                title={sibling.color}
                                                className="w-10 h-10 rounded-full border-2 border-gray-200 hover:border-primary transition-all"
                                                style={{ backgroundColor: sibling.color_hex || '#ccc' }}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Color */}
                            {colorSiblings.length === 0 && colors.length > 0 && (
                                <div className="mb-6">
                                    <p className="text-sm font-semibold text-gray-900 mb-3">
                                        Color: <span className="font-normal text-gray-500">{activeColor?.name || `Option ${selectedColor + 1}`}</span>
                                    </p>
                                    <div className="flex gap-3">
                                        {colors.map((c, i) => (
                                            <button key={i} onClick={() => selectColor(i)} title={c.name || `Option ${i + 1}`} className={`w-10 h-10 rounded-full border-2 transition-all ${i === selectedColor ? 'ring-2 ring-primary ring-offset-2' : 'border-gray-200'}`} style={{ backgroundColor: c.hex ?? c }} />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Quantity */}
                            <div className="mb-8">
                                <p className="text-sm font-semibold text-gray-900 mb-3">Quantity</p>
                                <div className="inline-flex items-center border border-gray-200 rounded-md">
                                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:text-primary-dark transition-colors"><Minus size={16} /></button>
                                    <span className="w-12 text-center font-semibold">{quantity}</span>
                                    <button onClick={() => setQuantity(Math.min(10, quantity + 1))} className="p-3 hover:text-primary-dark transition-colors"><Plus size={16} /></button>
                                </div>
                                {product.stock <= 5 && <p className="text-xs text-red-500 mt-2">Only {product.stock} left in stock!</p>}
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3 mb-8">
                                <button
                                    onClick={addToCart}
                                    disabled={adding || product.stock === 0}
                                    className="flex-1 bg-primary-dark text-white py-4 rounded-md font-bold text-sm uppercase tracking-wider hover:bg-primary transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                                >
                                    <ShoppingBag size={18} />
                                    {adding ? 'Adding...' : product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                                </button>
                                <button onClick={() => setLiked(!liked)} className={`p-4 rounded-md border-2 transition-all ${liked ? 'border-red-400 text-red-500' : 'border-gray-200 text-gray-500 hover:border-primary-dark hover:text-primary-dark'}`}>
                                    <Heart size={20} className={liked ? 'fill-red-500' : ''} />
                                </button>
                            </div>

                            <div className="grid grid-cols-2 gap-4 py-6 border-t border-gray-100">
                                {[{ icon: Truck, label: 'Free Shipping' }, { icon: RotateCcw, label: '7-Day Returns' }].map(({ icon: Icon, label }) => (
                                    <div key={label} className="text-center">
                                        <Icon size={20} className="mx-auto mb-1.5 text-primary" />
                                        <p className="text-xs text-gray-600 font-medium">{label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="mt-16 border-t border-gray-100 pt-12">
                        <div className="flex gap-8 border-b border-gray-200 mb-8">
                            {['description', 'reviews'].map((tab) => (
                                <button key={tab} onClick={() => setActiveTab(tab)} className={`pb-4 text-sm font-semibold uppercase tracking-wider transition-colors border-b-2 ${activeTab === tab ? 'text-primary-dark border-primary' : 'text-gray-400 border-transparent hover:text-gray-600'}`}>
                                    {tab}
                                </button>
                            ))}
                        </div>
                        {activeTab === 'description' && <p className="text-gray-600 leading-relaxed max-w-3xl">{product.description}</p>}
                        {activeTab === 'reviews' && <p className="text-gray-500">{product.reviews_count} reviews — {product.rating}.0 average rating</p>}
                    </div>
                </div>
            </div>

            {related.length > 0 && (
                <section className="py-16 bg-cream">
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="font-display text-3xl font-black text-gray-900 uppercase tracking-tight mb-10">You May Also Like</h2>
                        <div className="grid grid-cols-2 min-[700px]:grid-cols-3 min-[1000px]:grid-cols-4 gap-x-3 sm:gap-x-5 gap-y-10">
                            {related.map((p) => <ProductCard key={p.id} product={p} />)}
                        </div>
                    </div>
                </section>
            )}
        </MainLayout>
    );
}
