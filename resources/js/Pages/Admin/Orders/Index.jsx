import AdminLayout from '@/Layouts/AdminLayout';
import AdminInput from '@/Components/Admin/AdminInput';
import AdminSelect from '@/Components/Admin/AdminSelect';
import { Head, Link, useForm } from '@inertiajs/react';
import { useMoney } from '../../../utils/money';
import { Eye, Search } from 'lucide-react';

const statuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

const statusColors = {
    pending: 'bg-yellow-50 text-yellow-700',
    processing: 'bg-blue-50 text-blue-700',
    shipped: 'bg-indigo-50 text-indigo-700',
    delivered: 'bg-green-50 text-green-700',
    cancelled: 'bg-red-50 text-red-700',
};

export default function Index({ orders, filters }) {
    const money = useMoney();
    const { data, setData, get } = useForm({
        search: filters.search || '',
        status: filters.status || '',
    });

    function applyFilters(overrides = {}) {
        get(route('admin.orders.index'), {
            data: { ...data, ...overrides },
            preserveState: true,
        });
    }

    return (
        <AdminLayout header="Orders">
            <Head title="Admin - Orders" />

            <div className="rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
                <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
                    <h2 className="text-lg font-semibold text-gray-800">
                        All Orders List
                    </h2>

                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                            <AdminInput
                                type="text"
                                value={data.search}
                                onChange={(e) => setData('search', e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && applyFilters()}
                                placeholder="Search order #..."
                                className="w-56 pl-9"
                            />
                        </div>

                        <AdminSelect
                            value={data.status}
                            onChange={(e) => {
                                setData('status', e.target.value);
                                applyFilters({ status: e.target.value });
                            }}
                            wrapperClassName="w-40"
                        >
                            <option value="">All statuses</option>
                            {statuses.map((s) => (
                                <option key={s} value={s}>
                                    {s}
                                </option>
                            ))}
                        </AdminSelect>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="border-y border-gray-100 bg-gray-50/60 text-left text-xs uppercase tracking-wide text-gray-500">
                            <tr>
                                <th className="px-6 py-3 font-medium">Order #</th>
                                <th className="px-6 py-3 font-medium">Customer</th>
                                <th className="px-6 py-3 font-medium">Total</th>
                                <th className="px-6 py-3 font-medium">Payment</th>
                                <th className="px-6 py-3 font-medium">Status</th>
                                <th className="px-6 py-3 font-medium">Date</th>
                                <th className="px-6 py-3 font-medium text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {orders.data.length === 0 && (
                                <tr>
                                    <td colSpan={7} className="px-6 py-8 text-center text-gray-400">
                                        No orders found.
                                    </td>
                                </tr>
                            )}
                            {orders.data.map((order) => (
                                <tr key={order.id} className="hover:bg-gray-50/60">
                                    <td className="px-6 py-4 font-medium text-gray-800">
                                        {order.order_number}
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        {order.user?.name || `${order.email || 'Guest'} (guest)`}
                                    </td>
                                    <td className="px-6 py-4 text-gray-700">
                                        {money(order.total)}
                                    </td>
                                    <td className="px-6 py-4 capitalize text-gray-500">
                                        {order.payment_method} / {order.payment_status}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span
                                            className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${statusColors[order.status]}`}
                                        >
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500">
                                        {new Date(order.created_at).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex justify-end">
                                            <Link
                                                href={route('admin.orders.show', order.id)}
                                                title="View"
                                                className="rounded-lg bg-gray-100 p-2 text-gray-600 hover:bg-gray-200"
                                            >
                                                <Eye className="h-4 w-4" />
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {orders.links && orders.data.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1">
                    {orders.links.map((link, i) => (
                        <Link
                            key={i}
                            href={link.url || '#'}
                            preserveScroll
                            dangerouslySetInnerHTML={{ __html: link.label }}
                            className={`rounded px-3 py-1 text-sm ${
                                link.active
                                    ? 'bg-orange-500 text-white'
                                    : 'bg-white text-gray-600 hover:bg-gray-100'
                            } ${!link.url && 'pointer-events-none text-gray-300'}`}
                        />
                    ))}
                </div>
            )}
        </AdminLayout>
    );
}
