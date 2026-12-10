import { Link, usePage } from '@inertiajs/react';
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    Users,
    ShoppingBasket,
    LogOut,
    Tags,
    Settings,
    Bell,
    Search,
    ChevronsLeft,
    FileText,
    Receipt,
    Image,
    Quote,
    Camera,
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
    { name: 'Dashboard', href: 'admin.dashboard', icon: LayoutDashboard },
    { name: 'Products', href: 'admin.products.index', icon: Package },
    { name: 'Categories', href: 'admin.categories.index', icon: Tags },
    { name: 'Banners', href: 'admin.banners.index', icon: Image },
    { name: 'Testimonials', href: 'admin.testimonials.index', icon: Quote },
    { name: 'Instagram Feed', href: 'admin.instagram-posts.index', icon: Camera },
    { name: 'Orders', href: 'admin.orders.index', icon: ShoppingCart },
    { name: 'Invoices', href: 'admin.invoices.index', icon: FileText },
    { name: 'Expenses', href: 'admin.expenses.index', icon: Receipt },
    { name: 'Users', href: 'admin.users.index', icon: Users },
    { name: 'Settings', href: 'admin.settings.edit', icon: Settings },
];

export default function AdminLayout({ header, children }) {
    const { auth, flash, settings = {} } = usePage().props;
    const [collapsed, setCollapsed] = useState(false);
    const storeName = settings.store_name || 'ZENUXRY';

    return (
        <div className="flex min-h-screen bg-[#f4f6fb]">
            <aside
                className={`hidden shrink-0 flex-col bg-[#1a2136] text-slate-300 sm:flex transition-all ${
                    collapsed ? 'w-20' : 'w-64'
                }`}
            >
                <div className="flex h-16 items-center justify-between gap-2 px-5">
                    <Link href={route('admin.dashboard')} className="flex items-center gap-2 text-lg font-bold text-white">
                        <img src="/images/logo.png" alt={storeName} className="h-9 w-9 shrink-0 rounded-full object-cover" />
                        {!collapsed && storeName}
                    </Link>
                    <button
                        onClick={() => setCollapsed((c) => !c)}
                        className="hidden rounded p-1 text-slate-400 hover:bg-white/5 hover:text-white sm:block"
                    >
                        <ChevronsLeft
                            className={`h-4 w-4 transition-transform ${collapsed ? 'rotate-180' : ''}`}
                        />
                    </button>
                </div>

                {!collapsed && (
                    <p className="px-5 pb-1 pt-4 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                        General
                    </p>
                )}

                <nav className="flex-1 space-y-1 px-3">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const active = route().current(
                            item.href.includes('.index')
                                ? item.href.replace('.index', '.*')
                                : item.href,
                        );

                        return (
                            <Link
                                key={item.name}
                                href={route(item.href)}
                                title={collapsed ? item.name : undefined}
                                className={`relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                                    active
                                        ? 'bg-white/5 text-white'
                                        : 'text-slate-400 hover:bg-white/5 hover:text-white'
                                }`}
                            >
                                {active && (
                                    <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r bg-orange-500" />
                                )}
                                <Icon className="h-[18px] w-[18px] shrink-0" />
                                {!collapsed && item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="space-y-1 border-t border-white/10 p-3">
                    <Link
                        href={route('home')}
                        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-400 hover:bg-white/5 hover:text-white"
                    >
                        <ShoppingBasket className="h-[18px] w-[18px] shrink-0" />
                        {!collapsed && 'View Store'}
                    </Link>
                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-400 hover:bg-white/5 hover:text-white"
                    >
                        <LogOut className="h-[18px] w-[18px] shrink-0" />
                        {!collapsed && 'Log Out'}
                    </Link>
                </div>
            </aside>

            <div className="flex flex-1 flex-col">
                <header className="flex h-16 items-center justify-between gap-4 border-b border-gray-200 bg-white px-6">
                    <h1 className="shrink-0 text-sm font-bold uppercase tracking-widest text-slate-500">
                        {header}
                    </h1>

                    <div className="relative hidden max-w-sm flex-1 md:block">
                        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-full rounded-full border-0 bg-gray-100 py-2.5 pl-10 pr-4 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                        />
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                        <button className="relative rounded-full p-2.5 text-gray-500 hover:bg-gray-100">
                            <Bell className="h-5 w-5" />
                        </button>
                        <Link
                            href={route('admin.settings.edit')}
                            className="rounded-full p-2.5 text-gray-500 hover:bg-gray-100"
                        >
                            <Settings className="h-5 w-5" />
                        </Link>
                        <div className="ml-1 flex items-center gap-2.5 border-l border-gray-200 pl-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 text-sm font-semibold text-orange-600">
                                {auth.user?.name?.charAt(0).toUpperCase()}
                            </div>
                            <span className="hidden text-sm font-medium text-gray-700 lg:block">
                                {auth.user?.name}
                            </span>
                        </div>
                    </div>
                </header>

                {flash?.success && (
                    <div className="m-6 mb-0 rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
                        {flash.success}
                    </div>
                )}
                {flash?.error && (
                    <div className="m-6 mb-0 rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                        {flash.error}
                    </div>
                )}

                <main className="flex-1 p-6">{children}</main>
            </div>
        </div>
    );
}
