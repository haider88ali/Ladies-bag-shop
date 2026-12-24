import { useEffect, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { ShoppingBag, Heart, Search, Menu, X, User, LogIn, Package, LogOut, LayoutDashboard, Truck, Banknote } from 'lucide-react';
import Toast from '../Components/Toast';
import CartDrawer from '../Components/CartDrawer';

export default function MainLayout({ children }) {
    const { auth, cartCount: sharedCartCount, settings = {} } = usePage().props;
    const storeName = settings.store_name || 'ZENUXRY';
    const cartCount = sharedCartCount || 0;
    const [mobileOpen, setMobileOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
    const [cartDrawerItems, setCartDrawerItems] = useState([]);
    const [cartDrawerLoading, setCartDrawerLoading] = useState(false);

    const loadCartDrawer = () => {
        setCartDrawerLoading(true);
        window.axios.get(route('cart.items'))
            .then((res) => setCartDrawerItems(res.data.cartItems || []))
            .finally(() => setCartDrawerLoading(false));
    };

    const openCartDrawer = () => {
        setCartDrawerOpen(true);
        loadCartDrawer();
    };

    useEffect(() => {
        const handler = () => openCartDrawer();
        window.addEventListener('cart:added', handler);
        return () => window.removeEventListener('cart:added', handler);
    }, []);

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

            {/* Top Bar — scrolling announcement rail */}
            <div className="bg-primary-dark text-white text-[11px] py-2 tracking-[0.15em] uppercase font-medium font-body overflow-hidden">
                <div className="flex w-max animate-marquee justify-center">
                    {[0, 1, 2, 3, 4, 5, 6, 7].map((rep) => (
                        <div key={rep} className="flex shrink-0 items-center">
                            {[
                                { icon: Truck, text: settings.promo_text || 'Free Shipping on All Orders' },
                                { icon: Banknote, text: 'Cash on Delivery Available' },
                            ].map(({ icon: Icon, text }, i) => (
                                <span key={i} className="flex items-center gap-2 px-8">
                                    <Icon size={13} className="shrink-0" />
                                    {text}
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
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
                        <form action="/shop" method="get" className="max-w-2xl mx-auto relative">
                            <input type="text" name="search" placeholder="Search for bags, collections..." className="w-full pl-12 pr-4 py-3 bg-cream border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-light" autoFocus />
                            <button type="submit" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                <Search size={18} />
                            </button>
                        </form>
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
                                <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
                                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                                <li><Link href="/terms" className="hover:text-white transition-colors">Terms &amp; Conditions</Link></li>
                                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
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

            <CartDrawer
                open={cartDrawerOpen}
                onClose={() => setCartDrawerOpen(false)}
                cartItems={cartDrawerItems}
                loading={cartDrawerLoading}
                onChanged={loadCartDrawer}
            />

            {settings.whatsapp_number && (
                <a
                    href={`https://wa.me/${settings.whatsapp_number}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat with us on WhatsApp"
                    className="fixed bottom-24 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] shadow-lg transition-transform hover:scale-110"
                >
                    <svg viewBox="0 0 32 32" fill="white" className="h-9 w-9">
                        <path d="M16.004 0C7.164 0 0 7.163 0 16c0 3.2.95 6.17 2.58 8.66L1.07 29.9a1.1 1.1 0 0 0 1.35 1.36l5.4-1.46A15.9 15.9 0 0 0 16.004 32C24.84 32 32 24.837 32 16S24.84 0 16.004 0Zm0 29.09c-2.76 0-5.33-.82-7.49-2.24a1.1 1.1 0 0 0-.84-.14l-4.08 1.1 1.1-3.96a1.1 1.1 0 0 0-.15-.9A13.02 13.02 0 0 1 2.9 16c0-7.23 5.88-13.1 13.1-13.1S29.1 8.77 29.1 16 23.23 29.09 16.004 29.09Z" />
                        <path d="M23.4 19.1c-.4-.2-2.36-1.16-2.72-1.3-.37-.13-.64-.2-.9.2-.27.4-1.03 1.3-1.27 1.57-.23.26-.47.3-.87.1-2.35-1.17-3.9-2.1-5.46-4.76-.41-.72.41-.67 1.18-2.22.13-.26.07-.49-.03-.7-.1-.2-.9-2.18-1.23-2.98-.33-.78-.66-.67-.9-.68-.23-.02-.5-.02-.76-.02-.27 0-.7.1-1.07.5-.37.4-1.4 1.37-1.4 3.33s1.44 3.87 1.63 4.13c.2.27 2.74 4.3 6.78 5.78 3.37 1.23 4.05.98 4.78.9.74-.07 2.38-.97 2.72-1.9.33-.95.33-1.75.23-1.92-.1-.17-.37-.27-.77-.47Z" />
                    </svg>
                </a>
            )}
        </div>
    );
}
