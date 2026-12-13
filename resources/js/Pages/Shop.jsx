import MainLayout from '../Layouts/MainLayout';
import Seo from '../Components/Seo';
import ProductCard from '../Components/ProductCard';
import { useState } from 'react';
import { usePage } from '@inertiajs/react';
import { useMoney } from '../utils/money';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';

const PAGE_SIZE = 12;

function initialCategory(categoryList, serverCategory) {
    if (serverCategory && categoryList.includes(serverCategory)) return serverCategory;
    if (typeof window === 'undefined') return 'All';
    const requested = new URLSearchParams(window.location.search).get('category');
    return requested && categoryList.includes(requested) ? requested : 'All';
}

function initialSearch() {
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get('search') || '';
}

export default function Shop({ products = [], categories = [], initialCategory: serverCategory = null }) {
    const { settings = {} } = usePage().props;
    const money = useMoney();
    const maxPrice = Math.ceil(Math.max(0, ...products.map((p) => Number(p.price))));
    const categoryList = ['All', ...categories];
    const [selectedCategory, setSelectedCategory] = useState(() => initialCategory(categoryList, serverCategory));
    const [sortBy, setSortBy] = useState('featured');
    const [filterOpen, setFilterOpen] = useState(false);
    const [priceRange, setPriceRange] = useState([0, maxPrice]);
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
    const [searchQuery, setSearchQuery] = useState(initialSearch);

    const selectCategory = (cat) => {
        setSelectedCategory(cat);
        setVisibleCount(PAGE_SIZE);
    };

    let filtered = selectedCategory === 'All'
        ? products
        : products.filter((p) => p.category === selectedCategory);

    if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        filtered = filtered.filter((p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }

    filtered = filtered.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    if (sortBy === 'price-low') filtered = [...filtered].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') filtered = [...filtered].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);
    if (sortBy === 'newest') filtered = [...filtered].sort((a, b) => (b.is_new ? 1 : 0) - (a.is_new ? 1 : 0));

    const visible = filtered.slice(0, visibleCount);

    return (
        <MainLayout>
            <Seo
                title="Shop All Bags - Totes, Crossbody & Shoulder Bags"
                description="Browse the full ZENUXRY collection — tote bags, crossbody bags, shoulder bags, mini bags and saddle bags. Cash on Delivery across Pakistan."
                keywords={categories.join(', ')}
            />
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-[1800px] mx-auto px-5 sm:px-6 lg:px-8 py-10">
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">Home / Shop</p>
                    <h1 className="font-display text-4xl font-black text-gray-900 uppercase tracking-tight">Shop All Bags</h1>
                    {searchQuery.trim() ? (
                        <p className="text-gray-500 mt-2">
                            {filtered.length} result{filtered.length === 1 ? '' : 's'} for &ldquo;{searchQuery}&rdquo;
                            <button onClick={() => setSearchQuery('')} className="ml-3 text-primary underline">Clear</button>
                        </p>
                    ) : (
                        <p className="text-gray-500 mt-2">Discover our curated collection of {products.length} handcrafted bags</p>
                    )}
                </div>
            </div>

            <div className="max-w-[1800px] mx-auto px-5 sm:px-6 lg:px-8 py-10">
                <p className="min-[700px]:hidden text-center text-sm text-gray-500 mb-6">{filtered.length} products</p>

                {/* Desktop-only inline filter/sort bar */}
                <div className="hidden min-[700px]:flex items-center justify-between gap-4 mb-10">
                    <button onClick={() => setFilterOpen(true)} className="flex items-center gap-2 px-5 py-2.5 border border-gray-300 rounded-full text-xs font-semibold uppercase tracking-wider hover:border-primary-dark transition-colors">
                        <SlidersHorizontal size={14} /> Filters
                    </button>
                    <p className="text-sm text-gray-500">{filtered.length} products</p>
                    <div className="relative">
                        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="appearance-none bg-white border border-gray-300 rounded-full px-5 py-2.5 pr-10 text-xs font-semibold uppercase tracking-wider focus:outline-none focus:border-primary-dark cursor-pointer">
                            <option value="featured">Featured</option>
                            <option value="newest">Newest</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="rating">Top Rated</option>
                        </select>
                        <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                </div>

                <div className="grid grid-cols-2 min-[700px]:grid-cols-3 min-[1000px]:grid-cols-4 gap-x-3 sm:gap-x-5 gap-y-10">
                    {visible.map((product) => <ProductCard key={product.id} product={product} />)}
                </div>
                {filtered.length === 0 && (
                    <div className="text-center py-20"><p className="text-gray-400 text-lg">No products found for this filter.</p></div>
                )}
                {visibleCount < filtered.length && (
                    <div className="flex justify-center mt-16">
                        <button
                            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                            className="px-10 py-3.5 border border-gray-300 rounded-full text-sm font-bold uppercase tracking-wider text-gray-900 hover:border-primary-dark hover:bg-primary-dark hover:text-white transition-colors"
                        >
                            View More
                        </button>
                    </div>
                )}
            </div>

            {/* Floating filter/sort pill — mobile only */}
            <button
                onClick={() => setFilterOpen(true)}
                className="min-[700px]:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 px-5 py-2.5 bg-[#1A1A1A] text-[#F5F1E8] border border-[#B49B6C] rounded-full text-[10px] font-semibold uppercase tracking-[0.12em] shadow-[0_4px_14px_rgba(0,0,0,0.22)] hover:bg-black transition-colors"
            >
                <SlidersHorizontal size={14} /> Filter and Sort
            </button>

            {filterOpen && (
                <div className="fixed inset-0 z-50">
                    <div className="absolute inset-0 bg-black/40" onClick={() => setFilterOpen(false)} />
                    <div className="absolute right-0 top-0 h-full w-full max-w-sm bg-white p-6 overflow-y-auto">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="font-display text-xl font-bold">Filters &amp; Sort</h3>
                            <button onClick={() => setFilterOpen(false)}><X size={20} /></button>
                        </div>
                        <div className="space-y-8">
                            <div>
                                <h4 className="font-semibold text-sm uppercase tracking-wider mb-3">Sort By</h4>
                                <div className="relative">
                                    <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="appearance-none w-full bg-white border border-gray-300 rounded-md px-4 py-2.5 pr-10 text-sm focus:outline-none focus:border-primary-dark cursor-pointer">
                                        <option value="featured">Featured</option>
                                        <option value="newest">Newest</option>
                                        <option value="price-low">Price: Low to High</option>
                                        <option value="price-high">Price: High to Low</option>
                                        <option value="rating">Top Rated</option>
                                    </select>
                                    <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                                </div>
                            </div>
                            <div>
                                <h4 className="font-semibold text-sm uppercase tracking-wider mb-3">Category</h4>
                                <div className="space-y-1">
                                    {categoryList.map((cat) => (
                                        <button key={cat} onClick={() => selectCategory(cat)} className={`block w-full text-left py-2 text-sm ${selectedCategory === cat ? 'text-primary-dark font-semibold' : 'text-gray-600'}`}>{cat}</button>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <h4 className="font-semibold text-sm uppercase tracking-wider mb-3">Price Range</h4>
                                <input type="range" min="0" max={maxPrice} value={priceRange[1]} onChange={(e) => setPriceRange([0, parseInt(e.target.value)])} className="w-full accent-primary" />
                                <p className="text-xs text-gray-500 mt-1">Up to {money(priceRange[1])}</p>
                            </div>
                            <button
                                onClick={() => setFilterOpen(false)}
                                className="w-full bg-primary-dark text-white py-3.5 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-primary transition-colors"
                            >
                                Show {filtered.length} Results
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </MainLayout>
    );
}
