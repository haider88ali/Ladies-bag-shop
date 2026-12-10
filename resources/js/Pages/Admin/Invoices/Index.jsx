import AdminLayout from '@/Layouts/AdminLayout';
import AdminInput from '@/Components/Admin/AdminInput';
import { Head, Link, useForm } from '@inertiajs/react';
import { useMoney } from '../../../utils/money';
import { Eye, Download, Search, FileText } from 'lucide-react';

const paymentColors = {
    paid: 'bg-green-50 text-green-700',
    pending: 'bg-yellow-50 text-yellow-700',
    failed: 'bg-red-50 text-red-700',
    refunded: 'bg-gray-100 text-gray-600',
};

export default function Index({ orders, filters }) {
    const money = useMoney();
    const { data, setData, get } = useForm({ search: filters.search || '' });

    function handleSearch(e) {
        e.preventDefault();
        get(route('admin.invoices.index'), { preserveState: true });
    }

    return (
        <AdminLayout header="Invoices">
            <Head title="Admin - Invoices" />

            <div className="rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
                <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
                    <h2 className="text-lg font-semibold text-gray-800">
                        All Invoices
                    </h2>

                    <form onSubmit={handleSearch} className="relative">
                        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                        <AdminInput
                            type="text"
                            value={data.search}
                            onChange={(e) => setData('search', e.target.value)}
                            placeholder="Search invoice #..."
                            className="w-64 pl-9"
                        />
                    </form>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="border-y border-gray-100 bg-gray-50/60 text-left text-xs uppercase tracking-wide text-gray-500">
                            <tr>
                                <th className="px-6 py-3 font-medium">Invoice #</th>
                                <th className="px-6 py-3 font-medium">Customer</th>
                                <th className="px-6 py-3 font-medium">Date</th>
                                <th className="px-6 py-3 font-medium">Amount</th>
                                <th className="px-6 py-3 font-medium">Payment</th>
                                <th className="px-6 py-3 font-medium text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {orders.data.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-6 py-8 text-center text-gray-400">
                                        No invoices found.
                                    </td>
                                </tr>
                            )}
                            {orders.data.map((order) => (
                                <tr key={order.id} className="hover:bg-gray-50/60">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 font-medium text-gray-800">
                                            <FileText className="h-4 w-4 text-gray-400" />
                                            {order.order_number}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        {order.user?.name || `${order.email || 'Guest'} (guest)`}
                                    </td>
                                    <td className="px-6 py-4 text-gray-500">
                                        {new Date(order.created_at).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 font-medium text-gray-700">
                                        {money(order.total)}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span
                                            className={`rounded px-2 py-0.5 text-xs font-medium capitalize ${paymentColors[order.payment_status]}`}
                                        >
                                            {order.payment_status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-end gap-2">
                                            <Link
                                                href={route('admin.invoices.show', order.id)}
                                                title="View"
                                                className="rounded-lg bg-gray-100 p-2 text-gray-600 hover:bg-gray-200"
                                            >
                                                <Eye className="h-4 w-4" />
                                            </Link>
                                            <a
                                                href={route('admin.invoices.download', order.id)}
                                                title="Download PDF"
                                                className="rounded-lg bg-orange-50 p-2 text-orange-600 hover:bg-orange-100"
                                            >
                                                <Download className="h-4 w-4" />
                                            </a>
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
                                    ? 'bg-gray-800 text-white'
                                    : 'bg-white text-gray-600 hover:bg-gray-100'
                            } ${!link.url && 'pointer-events-none text-gray-300'}`}
                        />
                    ))}
                </div>
            )}
        </AdminLayout>
    );
}
