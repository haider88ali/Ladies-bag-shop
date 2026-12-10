import MainLayout from '../../Layouts/MainLayout';
import Seo from '../../Components/Seo';
import { Link } from '@inertiajs/react';
import { useMoney } from '../../utils/money';
import { CheckCircle } from 'lucide-react';

export default function PaymentSuccess({ order }) {
    const money = useMoney();
    const primaryImage = (product) => {
        return product?.images?.[0] || 'https://placehold.co/100x120/F5E6D8/8B5E3C?text=Product';
    };

    return (
        <MainLayout>
            <Seo title="Payment Successful" noindex />
            <div className="max-w-2xl mx-auto px-4 py-16 md:py-24 text-center">
                <div className="w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle size={40} className="text-green-600" />
                </div>

                <h1 className="font-display text-3xl font-bold text-gray-900 mb-2">Payment Successful!</h1>
                <p className="text-gray-500 text-lg mb-2">Thank you for your purchase.</p>

                {order && (
                    <div className="mt-8 bg-white rounded-2xl p-6 md:p-8 text-left">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xs font-bold tracking-widest uppercase text-gray-500">Order Details</h2>
                            <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2.5 py-1 rounded-full tracking-wider uppercase">
                                {order.payment_status}
                            </span>
                        </div>

                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-500">Order Number</span>
                                <span className="font-semibold">{order.order_number}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">Payment Method</span>
                                <span className="font-semibold capitalize">{order.payment_method}</span>
                            </div>
                            <div className="flex justify-between border-t border-gray-100 pt-2 mt-2">
                                <span className="font-bold">Total</span>
                                <span className="font-bold text-lg text-primary-dark">{money(order.total)}</span>
                            </div>
                        </div>

                        {order.items?.length > 0 && (
                            <div className="mt-6 space-y-3 border-t border-gray-100 pt-4">
                                {order.items.map((item) => (
                                    <div key={item.id} className="flex items-center gap-3">
                                        <img src={primaryImage(item.product)} alt={item.product?.name} className="w-12 h-14 object-cover bg-blush rounded-lg" />
                                        <div className="flex-1 text-sm">
                                            <p className="font-medium">{item.product?.name}</p>
                                            <p className="text-gray-400 text-xs">{item.product?.category} &middot; Qty: {item.quantity}</p>
                                        </div>
                                        <span className="text-sm font-semibold">{money(item.price * item.quantity)}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3 justify-center mt-10">
                    {order && (
                        <Link href={`/orders/${order.id}`} className="bg-primary-dark text-white px-8 py-3 rounded-full text-sm font-bold tracking-wider uppercase hover:bg-primary transition">
                            View Order
                        </Link>
                    )}
                    <Link href="/shop" className="border-2 border-primary-dark text-primary-dark px-8 py-3 rounded-full text-sm font-bold tracking-wider uppercase hover:bg-primary-dark hover:text-white transition">
                        Continue Shopping
                    </Link>
                </div>
            </div>
        </MainLayout>
    );
}
