import MainLayout from '../../Layouts/MainLayout';
import Seo from '../../Components/Seo';
import { Link } from '@inertiajs/react';
import { useMoney } from '../../utils/money';
import { Package, ArrowRight } from 'lucide-react';

const statusColor = {
    pending: 'bg-yellow-100 text-yellow-800',
    processing: 'bg-blue-100 text-blue-800',
    shipped: 'bg-purple-100 text-purple-800',
    delivered: 'bg-emerald-100 text-emerald-800',
    cancelled: 'bg-red-100 text-red-800',
};

export default function OrdersIndex({ orders = [] }) {
    const money = useMoney();
    return (
        <MainLayout>
            <Seo title="My Orders" noindex />
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h1 className="font-display text-4xl font-bold text-gray-900 mb-10">My Orders</h1>

                {orders.length === 0 ? (
                    <div className="text-center py-20">
                        <Package size={48} className="mx-auto text-gray-300 mb-4" />
                        <h2 className="text-xl font-bold mb-2">No orders yet</h2>
                        <p className="text-gray-500 mb-8">Start shopping to see your orders here</p>
                        <Link href="/shop" className="inline-flex items-center gap-2 bg-primary-dark text-white px-8 py-3 rounded-full font-semibold text-sm uppercase tracking-wider hover:bg-primary transition-colors">
                            Browse Products <ArrowRight size={16} />
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <Link key={order.id} href={`/orders/${order.id}`} className="block bg-white rounded-2xl p-6 hover:shadow-md transition-shadow border border-gray-50">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                                    <div>
                                        <p className="font-display font-bold text-gray-900">{order.order_number}</p>
                                        <p className="text-sm text-gray-500">{new Date(order.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${statusColor[order.status]}`}>
                                            {order.status}
                                        </span>
                                        <span className="font-bold text-primary-dark text-lg">{money(order.total)}</span>
                                    </div>
                                </div>
                                <div className="flex gap-2 overflow-x-auto">
                                    {order.items?.slice(0, 4).map((item) => (
                                        <div key={item.id} className="w-16 h-20 bg-blush rounded-lg shrink-0 overflow-hidden">
                                            {item.product?.images?.[0] && (
                                                <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                                            )}
                                        </div>
                                    ))}
                                    {order.items?.length > 4 && (
                                        <div className="w-16 h-20 bg-blush rounded-lg shrink-0 flex items-center justify-center text-sm text-gray-500 font-medium">
                                            +{order.items.length - 4}
                                        </div>
                                    )}
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </MainLayout>
    );
}
