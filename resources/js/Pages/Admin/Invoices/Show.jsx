import AdminLayout from '@/Layouts/AdminLayout';
import { Head } from '@inertiajs/react';
import { Download, Printer } from 'lucide-react';

const badgeColors = {
    paid: 'bg-green-50 text-green-700',
    pending: 'bg-yellow-50 text-yellow-700',
    failed: 'bg-red-50 text-red-700',
    refunded: 'bg-gray-100 text-gray-600',
};

export default function Show({ order, store }) {
    const subtotal = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = Number(order.total) - subtotal;

    return (
        <AdminLayout header={`Invoice ${order.order_number}`}>
            <Head title={`Admin - Invoice ${order.order_number}`} />

            <div className="mb-4 flex justify-end gap-3 print:hidden">
                <button
                    onClick={() => window.print()}
                    className="flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-200"
                >
                    <Printer className="h-4 w-4" />
                    Print
                </button>
                <a
                    href={route('admin.invoices.download', order.id)}
                    className="flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-orange-600"
                >
                    <Download className="h-4 w-4" />
                    Download PDF
                </a>
            </div>

            <div className="mx-auto max-w-3xl rounded-2xl bg-white p-10 shadow-sm ring-1 ring-black/5 print:shadow-none print:ring-0">
                <div className="flex items-start justify-between border-b border-gray-100 pb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">{store.store_name}</h1>
                        <p className="text-sm text-gray-400">Invoice</p>
                    </div>
                    <div className="text-right">
                        <h2 className="text-xl font-bold text-gray-900">
                            #{order.order_number}
                        </h2>
                        <p className="text-sm text-gray-400">
                            {new Date(order.created_at).toLocaleDateString(undefined, {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                            })}
                        </p>
                        <span
                            className={`mt-2 inline-block rounded-full px-3 py-0.5 text-xs font-semibold capitalize ${badgeColors[order.payment_status]}`}
                        >
                            {order.payment_status}
                        </span>
                    </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-8 text-sm">
                    <div>
                        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-gray-400">
                            Billed To
                        </p>
                        <p className="font-medium text-gray-800">{order.user?.name || 'Guest'}</p>
                        <p className="text-gray-500">{order.user?.email || order.email}</p>
                        <p className="text-gray-500">{order.shipping_address}</p>
                        <p className="text-gray-500">{order.city}</p>
                        <p className="text-gray-500">{order.phone}</p>
                    </div>
                    <div>
                        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-gray-400">
                            Payment
                        </p>
                        <p className="text-gray-600">
                            Method: <span className="capitalize">{order.payment_method}</span>
                        </p>
                        <p className="text-gray-600">
                            Status: <span className="capitalize">{order.status}</span>
                        </p>
                        {order.payment_id && (
                            <p className="text-gray-600">Reference: {order.payment_id}</p>
                        )}
                    </div>
                </div>

                <table className="mt-8 w-full text-sm">
                    <thead>
                        <tr className="border-b-2 border-gray-100 text-left text-xs uppercase tracking-wide text-gray-400">
                            <th className="py-2">Item</th>
                            <th className="py-2">Color</th>
                            <th className="py-2 text-right">Qty</th>
                            <th className="py-2 text-right">Price</th>
                            <th className="py-2 text-right">Subtotal</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {order.items.map((item) => (
                            <tr key={item.id}>
                                <td className="py-3 font-medium text-gray-800">
                                    {item.product?.name}
                                </td>
                                <td className="py-3 text-gray-500">
                                    {item.selected_color || '—'}
                                </td>
                                <td className="py-3 text-right text-gray-600">
                                    {item.quantity}
                                </td>
                                <td className="py-3 text-right text-gray-600">
                                    {store.currency_symbol}{Number(item.price).toFixed(2)}
                                </td>
                                <td className="py-3 text-right font-medium text-gray-800">
                                    {store.currency_symbol}{(item.price * item.quantity).toFixed(2)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="ml-auto mt-6 w-64 space-y-2 text-sm">
                    <div className="flex justify-between text-gray-600">
                        <span>Subtotal</span>
                        <span>{store.currency_symbol}{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                        <span>Shipping</span>
                        <span>{store.currency_symbol}{shipping.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between border-t border-gray-100 pt-2 text-base font-bold text-gray-900">
                        <span>Total</span>
                        <span>{store.currency_symbol}{Number(order.total).toFixed(2)}</span>
                    </div>
                </div>

                <p className="mt-10 text-center text-xs text-gray-400">
                    Thank you for shopping with {store.store_name}.
                </p>
            </div>
        </AdminLayout>
    );
}
