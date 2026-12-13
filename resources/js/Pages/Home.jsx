import MainLayout from '../Layouts/MainLayout';
import Seo from '../Components/Seo';
import ProductCard from '../Components/ProductCard';
import { Link, usePage } from '@inertiajs/react';
import { useMoney } from '../utils/money';
import { ArrowRight, Truck, Shield, RotateCcw, Sparkles, Star, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { useState, useEffect } from 'react';

const BAGS = '/storage/products/gomila';

function categorySlug(name) {
    return name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

// Bag photos are shot on white, so each slide sits on a tint and the photos
// use mix-blend-multiply to drop their white background into it.
const heroSlides = [
    {
        bg: '#F4E4E1',
        image: `${BAGS}/ariana-blush-pink-faux-leather-hand-bag-1.jpg`,
        accent: `${BAGS}/victoria-blush-pink-hand-bag-1.jpg`,
        tag: 'New Collection 2026',
        title: 'Bag Energy, Elevated',
        subtitle: 'Handcrafted leather bags built for everyday life. Fast delivery and Cash on Delivery across Pakistan.',
        cta: 'Shop Now',
        href: '/shop',
    },
    {
        bg: '#F1E3D6',
        image: `${BAGS}/orla-red-calf-leather-hand-bag-1.png`,
        accent: `${BAGS}/victoria-cognac-hand-bag-1.jpg`,
        tag: 'Limited Time Offer',
        title: 'Summer Sale — Up to 40% Off',
        subtitle: 'Discover incredible deals on our most coveted styles before they sell out.',
        cta: 'Shop the Sale',
        href: '/sale',
    },
    {
        bg: '#ECE4DC',
        image: `${BAGS}/alora-oxblood-crocodile-print-faux-leather-hand-bag-1.jpg`,
        accent: `${BAGS}/victoria-oxblood-crocodile-textured-micro-bag-1.jpg`,
        tag: 'Fresh Drops',
        title: 'New In, Almost Gone',
        subtitle: 'Limited first drop — once a colour sells out, it\'s not restocked.',
        cta: 'Shop New Arrivals',
        href: '/new-arrivals',
    },
];

const defaultInstagramPhotos = ['photo-1584917865442-de89df76afd3', 'photo-1548036328-c9fa89d128fa', 'photo-1566150905458-1bf1fc113f0d', 'photo-1590874103328-eac38a683ce7', 'photo-1614179689702-355944cd0918', 'photo-1594223274512-ad4803739b7c'];

const defaultTestimonials = [
    { name: 'Sarah M.', text: 'The quality is absolutely stunning. My Milano Tote is my everyday companion and it still looks brand new after months of use.', rating: 5, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop' },
    { name: 'Emily R.', text: "I've never received so many compliments on a bag before. The Parisian Crossbody is the perfect blend of style and functionality.", rating: 5, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop' },
    { name: 'Jessica L.', text: 'ZENUXRY has become my go-to for all things bags. The craftsmanship is unmatched and their customer service is exceptional.', rating: 5, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop' },
];

const trendingSearches = ['Woven Totes', 'Chain Crossbody'];

export default function Home({ featuredProducts = [], newArrivals = [], categories = [], banners = [], promoBanner = null, offerBanners = [], testimonials: testimonialsProp = [], instagramPosts = [] }) {
    const money = useMoney();
    const { settings: shopSettings = {} } = usePage().props;
    const [testimonialIdx, setTestimonialIdx] = useState(0);
    const [slideIdx, setSlideIdx] = useState(0);
    const popularProducts = featuredProducts.length > 0 ? featuredProducts : newArrivals;

    const testimonials = testimonialsProp.length > 0
        ? testimonialsProp.map((t) => ({ name: t.name, text: t.text, rating: t.rating, avatar: t.avatar }))
        : defaultTestimonials;

    const slides = banners.length > 0
        ? banners.map((b) => ({
            bg: b.bg_color,
            image: b.image,
            accent: null,
            tag: b.tag,
            title: b.title,
            subtitle: b.subtitle,
            cta: b.cta_text,
            href: b.href,
        }))
        : heroSlides;

    useEffect(() => {
        const timer = setInterval(() => {
            setSlideIdx((i) => (i + 1) % slides.length);
        }, 5500);
        return () => clearInterval(timer);
    }, [slides.length]);

    const goToSlide = (i) => setSlideIdx(i);
    const prevSlide = () => setSlideIdx((i) => (i - 1 + slides.length) % slides.length);
    const nextSlide = () => setSlideIdx((i) => (i + 1) % slides.length);

    return (
        <MainLayout>
            <Seo
                title="Premium Women's Handbags Online in Pakistan"
                description="Shop handcrafted tote bags, crossbody bags, shoulder bags and more at ZENUXRY. Fast delivery and Cash on Delivery across Pakistan."
                keywords="buy bags online Pakistan, women's handbags, designer handbags Pakistan"
            />
            {/* Hero Slider */}
            <section className="relative h-[88vh] min-h-[640px] max-h-[900px] overflow-hidden" style={{ backgroundColor: slides[slideIdx].bg }}>
                {slides.map((slide, i) => (
                    <div
                        key={i}
                        style={{ backgroundColor: slide.bg }}
                        className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${i === slideIdx ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                    >
                        <div className="relative h-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16 flex flex-col lg:flex-row lg:items-center pt-8 pb-20 lg:py-0">
                            {/* Bags */}
                            <div className="relative flex-1 min-h-0 lg:order-2 lg:h-full">
                                <img
                                    src={slide.image}
                                    alt={slide.title}
                                    className={`absolute inset-0 m-auto h-[88%] w-[88%] object-contain mix-blend-multiply brightness-[1.04] contrast-[1.04] transition-all duration-1000 ease-out ${i === slideIdx ? 'translate-y-0 scale-100' : 'translate-y-6 scale-95'}`}
                                />
                                {slide.accent && (
                                    <img
                                        src={slide.accent}
                                        alt=""
                                        aria-hidden="true"
                                        className={`absolute left-0 bottom-0 lg:bottom-[10%] w-[34%] max-w-[260px] object-contain mix-blend-multiply brightness-[1.04] contrast-[1.04] transition-all duration-1000 delay-150 ease-out ${i === slideIdx ? 'translate-x-0 opacity-100' : '-translate-x-6 opacity-0'}`}
                                    />
                                )}
                            </div>

                            {/* Copy */}
                            <div className="max-w-xl lg:flex-1 lg:order-1 shrink-0">
                                <div className={`flex items-center gap-3 mb-5 transition-all duration-700 ${i === slideIdx ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
                                    <span className="h-px w-8 bg-accent" />
                                    <p className="text-accent text-xs font-semibold uppercase tracking-[0.3em]">{slide.tag}</p>
                                </div>
                                <h1 className={`font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-900 uppercase tracking-tight mb-5 leading-[1.08] transition-all duration-700 delay-100 ${i === slideIdx ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}>
                                    {slide.title}
                                </h1>
                                <p className={`text-[15px] text-gray-500 mb-9 leading-relaxed max-w-md transition-all duration-700 delay-200 ${i === slideIdx ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}>
                                    {slide.subtitle}
                                </p>
                                <Link href={slide.href} className="group inline-flex items-center gap-3 border border-primary-dark text-primary-dark px-9 py-4 font-semibold text-xs uppercase tracking-[0.2em] rounded-full hover:bg-primary-dark hover:text-white transition-all duration-300">
                                    {slide.cta} <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Subtle vignette for depth */}
                <div className="absolute inset-0 z-[5] pointer-events-none bg-gradient-to-t from-black/5 via-transparent to-transparent" />

                {/* Arrows */}
                <button
                    onClick={prevSlide}
                    aria-label="Previous slide"
                    className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 hidden sm:flex items-center justify-center w-11 h-11 rounded-full border border-gray-900/15 text-gray-800 hover:border-gray-900/40 hover:bg-white/50 transition-colors"
                >
                    <ChevronLeft size={18} strokeWidth={1.5} />
                </button>
                <button
                    onClick={nextSlide}
                    aria-label="Next slide"
                    className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 hidden sm:flex items-center justify-center w-11 h-11 rounded-full border border-gray-900/15 text-gray-800 hover:border-gray-900/40 hover:bg-white/50 transition-colors"
                >
                    <ChevronRight size={18} strokeWidth={1.5} />
                </button>

                {/* Progress rail */}
                <div className="absolute bottom-8 inset-x-0 z-20 flex justify-center gap-2.5">
                    {slides.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => goToSlide(i)}
                            aria-label={`Go to slide ${i + 1}`}
                            className="relative h-[3px] w-10 rounded-full bg-gray-900/15 overflow-hidden"
                        >
                            <span
                                className={`absolute inset-y-0 left-0 bg-gray-900 rounded-full ${i === slideIdx ? 'w-full transition-all ease-linear duration-[5500ms]' : 'w-0'}`}
                            />
                        </button>
                    ))}
                </div>
            </section>

            {/* Trending Now */}
            <section className="bg-white py-6 border-b border-gray-200">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center gap-3">
                    <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-gray-400 shrink-0">
                        <Search size={13} /> Trending Now
                    </span>
                    <div className="flex flex-wrap gap-2">
                        {trendingSearches.map((term) => (
                            <Link key={term} href={`/shop?category=${encodeURIComponent(term)}`} className="px-4 py-1.5 rounded-full border border-gray-200 text-xs font-semibold text-gray-700 hover:border-primary-dark hover:text-primary-dark transition-colors">
                                {term}
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="bg-cream py-8 border-b border-gray-200">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { icon: Truck, label: 'Free Shipping', desc: `On orders over ${money(shopSettings.free_shipping_threshold)}` },
                            { icon: Shield, label: 'Authenticity', desc: 'Original product, as shown in images' },
                            { icon: RotateCcw, label: 'Easy Returns', desc: '7-day return policy' },
                            { icon: Sparkles, label: 'Cash on Delivery', desc: 'Pay when it arrives' },
                        ].map(({ icon: Icon, label, desc }) => (
                            <div key={label} className="flex items-center gap-3 py-4">
                                <div className="p-3 rounded-md bg-white text-primary-dark"><Icon size={22} /></div>
                                <div>
                                    <p className="font-semibold text-sm text-gray-900">{label}</p>
                                    <p className="text-xs text-gray-500">{desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Offer Banners — admin-managed, e.g. "Free Matte Silk Stole" */}
            {offerBanners.length > 0 && (
                <section className="bg-white">
                    {offerBanners.map((banner) => (
                        <Link key={banner.id} href={banner.href || '/shop'} className="relative block">
                            <img src={banner.image} alt={banner.title} className="w-full h-auto" />
                            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
                                <span className="inline-flex items-center gap-2 bg-primary-dark text-white px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.2em] hover:bg-accent transition-colors">
                                    {banner.cta_text || 'Shop Now'}
                                </span>
                            </div>
                        </Link>
                    ))}
                </section>
            )}

            {/* Top Categories */}
            <section className="py-20 bg-cream">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-14">
                        <p className="text-gray-400 text-xs font-bold uppercase tracking-[0.3em] mb-2">Browse by</p>
                        <h2 className="font-display text-4xl font-semibold text-gray-900 uppercase tracking-tight">Top Categories</h2>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-5 gap-5">
                        {categories.map((cat) => (
                            <Link key={cat.name} href={`/shop/${categorySlug(cat.name)}`} className="group relative aspect-[3/4] rounded-lg overflow-hidden">
                                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                                <div className="absolute bottom-0 inset-x-0 p-5">
                                    <h3 className="font-display text-lg font-bold text-white">{cat.name}</h3>
                                    <p className="text-xs text-gray-300 mt-1">{cat.count} Products</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* New In, Almost Gone */}
            {newArrivals.length > 0 && (
                <section className="py-20 bg-white">
                    <div className="max-w-[1800px] mx-auto px-5 sm:px-6 lg:px-8">
                        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-4">
                            <div>
                                <p className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-2">New In, Almost Gone</p>
                                <h2 className="font-display text-4xl font-semibold text-gray-900 uppercase tracking-tight">Fresh Drops</h2>
                            </div>
                            <Link href="/new-arrivals" className="mt-4 sm:mt-0 text-sm font-semibold text-primary-dark hover:text-accent flex items-center gap-1 uppercase tracking-wider">
                                View All <ArrowRight size={14} />
                            </Link>
                        </div>
                        <p className="text-sm text-gray-500 mb-14 max-w-lg">Limited first drop — once a colour sells out, it's not restocked.</p>
                        <div className="grid grid-cols-2 min-[700px]:grid-cols-3 min-[1000px]:grid-cols-4 gap-x-3 sm:gap-x-5 gap-y-10">
                            {newArrivals.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Popular Products */}
            <section className="py-20 bg-white">
                <div className="max-w-[1800px] mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-14">
                        <div>
                            <p className="text-gray-400 text-xs font-bold uppercase tracking-[0.3em] mb-2">Customer Favorites</p>
                            <h2 className="font-display text-4xl font-semibold text-gray-900 uppercase tracking-tight">Popular Products</h2>
                        </div>
                        <Link href="/shop" className="mt-4 sm:mt-0 text-sm font-semibold text-primary-dark hover:text-accent flex items-center gap-1 uppercase tracking-wider">
                            View All <ArrowRight size={14} />
                        </Link>
                    </div>
                    <div className="grid grid-cols-2 min-[700px]:grid-cols-3 min-[1000px]:grid-cols-4 gap-x-3 sm:gap-x-5 gap-y-10">
                        {popularProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Banner */}
            <section className="relative py-20 overflow-hidden bg-accent-light">
                <div className="relative max-w-3xl mx-auto text-center px-4">
                    <p className="text-accent text-xs font-semibold uppercase tracking-[0.3em] mb-4">{promoBanner?.tag || 'Limited Time Offer'}</p>
                    <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-900 mb-4 tracking-tight uppercase">
                        {promoBanner?.title || 'Summer Sale — Up to 40% Off'}
                    </h2>
                    <p className="text-gray-600 mb-10 text-[15px]">{promoBanner?.subtitle || 'Discover incredible deals on our most coveted styles.'}</p>
                    <Link href={promoBanner?.href || '/sale'} className="group inline-flex items-center gap-3 border border-primary-dark text-primary-dark px-10 py-4 font-semibold text-xs uppercase tracking-[0.2em] rounded-full hover:bg-primary-dark hover:text-white transition-all duration-300">
                        {promoBanner?.cta_text || 'Shop the Sale'} <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </div>
                {promoBanner?.images?.length > 0 ? (
                    <div
                        className="relative max-w-5xl mx-auto mt-12 px-4 grid gap-4 sm:gap-10 items-end"
                        style={{ gridTemplateColumns: `repeat(${promoBanner.images.length}, 1fr)` }}
                    >
                        {promoBanner.images.map((img, i) => (
                            <img key={i} src={img} alt="" aria-hidden="true" loading="lazy" className="w-full aspect-square object-contain mix-blend-multiply brightness-[1.04] contrast-[1.04]" />
                        ))}
                    </div>
                ) : (
                    <div className="relative max-w-5xl mx-auto mt-12 px-4 grid grid-cols-3 gap-4 sm:gap-10 items-end">
                        {[
                            'niva-black-calf-leather-hand-bag-1.png',
                            'luvra-pink-calf-leather-hand-bag-1.jpg',
                            'velva-cognac-kids-seude-hand-bag-1.jpg',
                        ].map((file) => (
                            <img key={file} src={`${BAGS}/${file}`} alt="" aria-hidden="true" loading="lazy" className="w-full aspect-square object-contain mix-blend-multiply brightness-[1.04] contrast-[1.04]" />
                        ))}
                    </div>
                )}
            </section>

            {/* Testimonials */}
            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <p className="text-gray-400 text-xs font-bold uppercase tracking-[0.3em] mb-2">Testimonials</p>
                    <h2 className="font-display text-4xl font-semibold text-gray-900 uppercase tracking-tight mb-14">What Our Customers Say</h2>
                    <div className="bg-cream rounded-lg p-8 sm:p-12">
                        <div className="flex justify-center mb-4">
                            {[...Array(testimonials[testimonialIdx].rating)].map((_, i) => (
                                <Star key={i} size={18} className="fill-primary-dark text-primary-dark" />
                            ))}
                        </div>
                        <p className="font-display text-xl sm:text-2xl text-gray-800 italic leading-relaxed mb-8">"{testimonials[testimonialIdx].text}"</p>
                        {testimonials[testimonialIdx].avatar ? (
                            <img src={testimonials[testimonialIdx].avatar} alt="" className="w-14 h-14 rounded-full object-cover mx-auto mb-3 ring-4 ring-white" />
                        ) : (
                            <div className="w-14 h-14 rounded-full bg-primary-dark/10 text-primary-dark text-lg font-semibold flex items-center justify-center mx-auto mb-3 ring-4 ring-white">
                                {testimonials[testimonialIdx].name.trim().charAt(0).toUpperCase()}
                            </div>
                        )}
                        <p className="font-semibold text-gray-900">{testimonials[testimonialIdx].name}</p>
                    </div>
                    <div className="flex justify-center gap-3 mt-8">
                        <button onClick={() => setTestimonialIdx((testimonialIdx - 1 + testimonials.length) % testimonials.length)} className="p-2.5 rounded-md border border-gray-200 hover:border-primary-dark hover:text-primary-dark transition-colors"><ChevronLeft size={18} /></button>
                        {testimonials.map((_, i) => (
                            <button key={i} onClick={() => setTestimonialIdx(i)} className={`w-2.5 h-2.5 rounded-full transition-colors my-auto ${i === testimonialIdx ? 'bg-primary-dark' : 'bg-gray-300'}`} />
                        ))}
                        <button onClick={() => setTestimonialIdx((testimonialIdx + 1) % testimonials.length)} className="p-2.5 rounded-md border border-gray-200 hover:border-primary-dark hover:text-primary-dark transition-colors"><ChevronRight size={18} /></button>
                    </div>
                </div>
            </section>

            {/* Instagram */}
            <section className="py-20 bg-cream">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <p className="text-gray-400 text-xs font-bold uppercase tracking-[0.3em] mb-2">Follow Us</p>
                    <h2 className="font-display text-4xl font-semibold text-gray-900 uppercase tracking-tight mb-3">@zenuxry</h2>
                    <p className="text-gray-500 mb-10">Tag us to be featured</p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                        {(instagramPosts.length > 0
                            ? instagramPosts.map((p) => ({ src: p.image, href: p.href }))
                            : defaultInstagramPhotos.map((id) => ({ src: `https://images.unsplash.com/${id}?w=300&h=300&fit=crop`, href: '#' }))
                        ).map((post, i) => (
                            <a key={i} href={post.href} target={post.href !== '#' ? '_blank' : undefined} rel="noopener noreferrer" className="aspect-square rounded-md overflow-hidden group">
                                <img src={post.src} alt="Instagram" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            </a>
                        ))}
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
