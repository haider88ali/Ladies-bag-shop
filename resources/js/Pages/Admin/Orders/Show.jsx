import AdminLayout from '@/Layouts/AdminLayout';
import AdminButton from '@/Components/AdminButton';
import AdminLabel from '@/Components/Admin/AdminLabel';
import AdminSelect from '@/Components/Admin/AdminSelect';
import { Head, Link, useForm } from '@inertiajs/react';
import { useMoney } from '../../../utils/money';
import { FileText } from 'lucide-react';

const statuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
const paymentStatuses = ['pending', 'paid', 'failed', 'refunded'];

export default function Show({ order }) {
    const money = useMoney();
    const { data, setData, patch, processing } = useForm({
        status: order.status,
        payment_status: order.payment_status,
    });

    function submit(e) {
        e.preventDefault();
        patch(route('admin.orders.update', order.id));
    }

    return (
        <AdminLayout header={`Order ${order.order_number}`}>
            <Head title={`Admin - Order ${order.order_number}`} />

            <div className="mb-4 flex justify-end">
                <Link
                    href={route('admin.invoices.show', order.id)}
                    className="flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-200"
                >
                    <FileText className="h-4 w-4" />
                    View Invoice
                </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="space-y-6 lg:col-span-2">
                    <div className="rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
                        <div className="border-b border-gray-100 px-6 py-4">
                            <h2 className="font-semibold text-gray-800">Items</h2>
                        </div>
                        <table className="w-full text-sm">
                            <tbody className="divide-y divide-gray-100">
                                {order.items.map((item) => (
                                    <tr key={item.id}>
                                        <td className="px-6 py-3">
                                            <p className="font-medium text-gray-800">
                                                {item.product?.name}
                                            </p>
                                            {item.selected_color && (
                                                <p className="text-xs text-gray-500">
                                                    Color: {item.selected_color}
                                                </p>
                                            )}
                                        </td>
                                        <td className="px-6 py-3 text-gray-500">
                                            x{item.quantity}
                                        </td>
                                        <td className="px-6 py-3 text-right font-medium text-gray-700">
                                            {money(item.price * item.quantity)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div className="flex justify-end border-t border-gray-100 px-6 py-4 text-base font-semibold text-gray-800">
                            Total: {money(order.total)}
                        </div>
                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
                        <h2 className="mb-3 font-semibold text-gray-800">
                            Shipping Details
                        </h2>
                        <dl className="space-y-1.5 text-sm text-gray-600">
                            <div>
                                <dt className="inline font-medium text-gray-800">
                                    Customer:{' '}
                                </dt>
                                <dd className="inline">
                                    {order.user?.name || 'Guest'} ({order.user?.email || order.email})
                                </dd>
                            </div>
                            <div>
                                <dt className="inline font-medium text-gray-800">
                                    Address:{' '}
                                </dt>
                                <dd className="inline">
                                    {order.shipping_address}, {order.city}
                                </dd>
                            </div>
                            <div>
                                <dt className="inline font-medium text-gray-800">
                                    Phone:{' '}
                                </dt>
                                <dd className="inline">{order.phone}</dd>
                            </div>
                            <div>
                                <dt className="inline font-medium text-gray-800">
                                    Payment Method:{' '}
                                </dt>
                                <dd className="inline capitalize">
                                    {order.payment_method}
                                </dd>
                            </div>
                        </dl>
                    </div>
                </div>

                <form
                    onSubmit={submit}
                    className="h-fit rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5"
                >
                    <h2 className="mb-4 font-semibold text-gray-800">
                        Update Order
                    </h2>

                    <AdminLabel value="Order Status" />
                    <AdminSelect
                        value={data.status}
                        onChange={(e) => setData('status', e.target.value)}
                        wrapperClassName="mb-4"
                    >
                        {statuses.map((s) => (
                            <option key={s} value={s}>
                                {s}
                            </option>
                        ))}
                    </AdminSelect>

                    <AdminLabel value="Payment Status" />
                    <AdminSelect
                        value={data.payment_status}
                        onChange={(e) => setData('payment_status', e.target.value)}
                        wrapperClassName="mb-5"
                    >
                        {paymentStatuses.map((s) => (
                            <option key={s} value={s}>
                                {s}
                            </option>
                        ))}
                    </AdminSelect>

                    <AdminButton disabled={processing} className="w-full">
                        Save
                    </AdminButton>
                </form>
            </div>
        </AdminLayout>
    );
}
