import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link } from '@inertiajs/react';
import { useMoney } from '../../utils/money';
import {
    Banknote,
    ShoppingCart,
    Clock,
    Package,
    AlertTriangle,
    Users as UsersIcon,
} from 'lucide-react';

const cards = [
    { key: 'total_revenue', label: 'Total Revenue', icon: Banknote, color: 'bg-orange-50 text-orange-600', format: (v, money) => money(v) },
    { key: 'orders_count', label: 'Total Orders', icon: ShoppingCart, color: 'bg-blue-50 text-blue-600' },
    { key: 'pending_orders', label: 'Pending Orders', icon: Clock, color: 'bg-amber-50 text-amber-600' },
    { key: 'products_count', label: 'Products', icon: Package, color: 'bg-emerald-50 text-emerald-600' },
    { key: 'low_stock_count', label: 'Low Stock (≤5)', icon: AlertTriangle, color: 'bg-red-50 text-red-600' },
    { key: 'users_count', label: 'Users', icon: UsersIcon, color: 'bg-indigo-50 text-indigo-600' },
];

export default function Dashboard({ stats, recentOrders, lowStockProducts }) {
    const money = useMoney();
    return (
        <AdminLayout header="Dashboard">
            <Head title="Admin Dashboard" />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {cards.map(({ key, label, icon: Icon, color, format }) => (
                    <div
                        key={key}
                        className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5"
                    >
                        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${color}`}>
                            <Icon className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">{label}</p>
                            <p className="mt-0.5 text-2xl font-semibold text-gray-900">
                                {format ? format(stats[key], money) : stats[key]}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
                    <div className="flex items-center justify-between px-6 py-5">
                        <h2 className="text-lg font-semibold text-gray-800">
                            Recent Orders
                        </h2>
                        <Link
                            href={route('admin.orders.index')}
                            className="text-sm font-medium text-orange-600 hover:underline"
                        >
                            View all
                        </Link>
                    </div>
                    <table className="w-full text-sm">
                        <tbody className="divide-y divide-gray-100">
                            {recentOrders.length === 0 && (
                                <tr>
                                    <td className="px-6 py-6 text-gray-400">
                                        No orders yet.
                                    </td>
                                </tr>
                            )}
                            {recentOrders.map((order) => (
                                <tr key={order.id} className="hover:bg-gray-50/60">
                                    <td className="px-6 py-3">
                                        <Link
                                            href={route('admin.orders.show', order.id)}
                                            className="font-medium text-gray-800 hover:text-orange-600"
                                        >
                                            {order.order_number}
                                        </Link>
                                        <p className="text-xs text-gray-500">
                                            {order.user?.name}
                                        </p>
                                    </td>
                                    <td className="px-6 py-3 text-right text-gray-700">
                                        {money(order.total)}
                                    </td>
                                    <td className="px-6 py-3 text-right capitalize text-gray-500">
                                        {order.status}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
                    <div className="flex items-center justify-between px-6 py-5">
                        <h2 className="text-lg font-semibold text-gray-800">
                            Low Stock Products
                        </h2>
                        <Link
                            href={route('admin.products.index')}
                            className="text-sm font-medium text-orange-600 hover:underline"
                        >
                            View all
                        </Link>
                    </div>
                    <table className="w-full text-sm">
                        <tbody className="divide-y divide-gray-100">
                            {lowStockProducts.length === 0 && (
                                <tr>
                                    <td className="px-6 py-6 text-gray-400">
                                        All stocked up.
                                    </td>
                                </tr>
                            )}
                            {lowStockProducts.map((product) => (
                                <tr key={product.id} className="hover:bg-gray-50/60">
                                    <td className="px-6 py-3">
                                        <Link
                                            href={route('admin.products.edit', product.id)}
                                            className="font-medium text-gray-800 hover:text-orange-600"
                                        >
                                            {product.name}
                                        </Link>
                                    </td>
                                    <td className="px-6 py-3 text-right text-gray-700">
                                        {money(product.price)}
                                    </td>
                                    <td className="px-6 py-3 text-right font-semibold text-red-600">
                                        {product.stock} left
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}
