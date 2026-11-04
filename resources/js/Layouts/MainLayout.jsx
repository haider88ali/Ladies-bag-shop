import { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { ShoppingBag, Heart, Search, Menu, X, User, LogIn, Package, LogOut, LayoutDashboard } from 'lucide-react';
import Toast from '../Components/Toast';

export default function MainLayout({ children }) {
    const { auth, cartCount: sharedCartCount, settings = {} } = usePage().props;
    const storeName = settings.store_name || 'LUXE';
    const cartCount = sharedCartCount || 0;
    const [mobileOpen, setMobileOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Shop', href: '/shop' },
        { name: 'Collections', href: '/collections' },
        { name: 'New Arrivals', href: '/new-arrivals' },
        { name: 'Sale', href: '/sale' },
    ];

    return (
        <div className="min-h-screen flex flex-col">
            <Toast />

            {/* Top Bar */}
            <div className="bg-primary-dark text-white text-center text-[11px] py-2 tracking-[0.15em] uppercase font-medium font-body">
                {settings.promo_text || 'Free Shipping on Orders Over $150'}
            </div>

            {/* Header */}
            <header className="bg-white sticky top-0 z-50 border-b border-gray-200">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-18">
                        <button className="lg:hidden p-2 text-primary-dark" onClick={() => setMobileOpen(!mobileOpen)}>
                            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>

                        <Link href="/" className="flex-shrink-0">
                            <h1 className="font-display text-2xl font-black text-primary-dark tracking-tight uppercase">
                                {storeName}
                            </h1>
                        </Link>

                        <nav className="hidden lg:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <Link key={link.name} href={link.href} className="text-[13px] font-semibold text-gray-700 hover:text-primary-dark transition-colors tracking-wide uppercase">
                                    {link.name}
                                </Link>
                            ))}
                        </nav>

                        <div className="flex items-center gap-3">
                            <button onClick={() => setSearchOpen(!searchOpen)} className="p-2 text-gray-600 hover:text-primary transition-colors">
                                <Search size={20} />
                            </button>

                            {auth?.user ? (
                                <>
                                    {auth.user.is_admin && (
                                        <Link href={route('admin.dashboard')} className="p-2 text-gray-600 hover:text-primary transition-colors hidden sm:block" title="Admin Panel">
                                            <LayoutDashboard size={20} />
                                        </Link>
                                    )}
                                    <Link href="/orders" className="p-2 text-gray-600 hover:text-primary transition-colors hidden sm:block" title="My Orders">
                                        <Package size={20} />
                                    </Link>
                                    <Link href="/cart" className="p-2 text-gray-600 hover:text-primary transition-colors relative">
                                        <ShoppingBag size={20} />
                                        {cartCount > 0 && (
                                            <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] rounded-full w-4.5 h-4.5 flex items-center justify-center font-bold">
                                                {cartCount}
                                            </span>
                                        )}
                                    </Link>
                                    <Link href={route('logout')} method="post" as="button" className="p-2 text-gray-600 hover:text-primary transition-colors hidden sm:block" title="Logout">
                                        <LogOut size={20} />
                                    </Link>
                                </>
                            ) : (
                                <>
                                    <Link href={route('login')} className="p-2 text-gray-600 hover:text-primary transition-colors hidden sm:flex items-center gap-1.5 text-sm font-medium">
                                        <LogIn size={18} /> Login
                                    </Link>
                                    <Link href={route('register')} className="hidden sm:inline-flex bg-primary-dark text-white px-4 py-2 rounded-md text-xs font-semibold uppercase tracking-wider hover:bg-primary transition-colors">
                                        Register
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {searchOpen && (
                    <div className="border-t border-gray-200 bg-white py-4 px-4 sm:px-6 lg:px-8">
                        <div className="max-w-2xl mx-auto relative">
                            <input type="text" placeholder="Search for bags, collections..." className="w-full pl-12 pr-4 py-3 bg-cream border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-light" autoFocus />
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        </div>
                    </div>
                )}

                {mobileOpen && (
                    <div className="lg:hidden border-t border-gray-200 bg-white">
                        <div className="px-4 py-6 space-y-4">
                            {navLinks.map((link) => (
                                <Link key={link.name} href={link.href} className="block text-base font-medium text-gray-700 hover:text-primary py-2" onClick={() => setMobileOpen(false)}>
                                    {link.name}
                                </Link>
                            ))}
                            {!auth?.user && (
                                <>
                                    <Link href={route('login')} className="block text-base font-medium text-gray-700 hover:text-primary py-2">Login</Link>
                                    <Link href={route('register')} className="block text-base font-medium text-gray-700 hover:text-primary py-2">Register</Link>
                                </>
                            )}
                            {auth?.user && (
                                <>
                                    <Link href="/orders" className="block text-base font-medium text-gray-700 hover:text-primary py-2">My Orders</Link>
                                    <Link href="/cart" className="block text-base font-medium text-gray-700 hover:text-primary py-2">Cart ({cartCount})</Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </header>

            <main className="flex-1">{children}</main>

            {/* Footer */}
            <footer className="bg-primary-dark text-white">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        <div>
                            <h3 className="font-display text-xl font-black uppercase tracking-tight mb-4">{storeName}</h3>
                            <p className="text-sm text-gray-400 leading-relaxed">Curating the finest collection of handbags for the modern woman. Every piece tells a story.</p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-xs uppercase tracking-widest mb-4 text-gray-400">Quick Links</h4>
                            <ul className="space-y-3 text-sm text-gray-300">
                                <li><Link href="/shop" className="hover:text-white transition-colors">Shop All</Link></li>
                                <li><Link href="/new-arrivals" className="hover:text-white transition-colors">New Arrivals</Link></li>
                                <li><Link href="/collections" className="hover:text-white transition-colors">Collections</Link></li>
                                <li><Link href="/sale" className="hover:text-white transition-colors">Sale</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-xs uppercase tracking-widest mb-4 text-gray-400">Customer Care</h4>
                            <ul className="space-y-3 text-sm text-gray-300">
                                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Size Guide</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-xs uppercase tracking-widest mb-4 text-gray-400">Newsletter</h4>
                            <p className="text-sm text-gray-400 mb-4">Subscribe for exclusive offers and new arrivals.</p>
                            <div className="flex">
                                <input type="email" placeholder="Your email" className="flex-1 px-4 py-2.5 bg-white/10 border border-white/20 rounded-l-md text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-white" />
                                <button className="px-6 py-2.5 bg-white text-primary-dark font-semibold text-sm rounded-r-md hover:bg-gray-200 transition-colors">Join</button>
                            </div>
                        </div>
                    </div>
                    <div className="border-t border-white/10 mt-12 pt-8 text-center text-sm text-gray-500">
                        &copy; {new Date().getFullYear()} {storeName}. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
}
