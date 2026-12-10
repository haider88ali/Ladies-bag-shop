import MainLayout from '../../Layouts/MainLayout';
import Seo from '../../Components/Seo';
import { Link } from '@inertiajs/react';
import { useMoney } from '../../utils/money';
import { ChevronRight, CheckCircle, MessageCircle } from 'lucide-react';

const statusColor = {
    pending: 'bg-yellow-100 text-yellow-800',
    processing: 'bg-blue-100 text-blue-800',
    shipped: 'bg-purple-100 text-purple-800',
    delivered: 'bg-emerald-100 text-emerald-800',
    cancelled: 'bg-red-100 text-red-800',
};

export default function OrderShow({ order, whatsappNumber }) {
    const money = useMoney();
    const primaryImage = (product) => {
        return product?.images?.[0] || 'https://placehold.co/100x100/F5E6D8/8B5E3C?text=Product';
    };

    const whatsappLink = () => {
        const itemLines = order.items
            .map((item) => `- ${item.product?.name} x${item.quantity}${item.selected_color ? ` (${item.selected_color})` : ''}`)
            .join('\n');
        const message =
            `Hi! I'd like to confirm my order ${order.order_number}\n\n` +
            `${itemLines}\n\n` +
            `Total: ${money(order.total)}\n` +
            `Payment: ${order.payment_method === 'cod' ? 'Cash on Delivery' : 'Card'}\n` +
            `Address: ${order.shipping_address}, ${order.city}\n` +
            `Phone: ${order.phone}`;
        return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    };

    return (
        <MainLayout>
            <Seo title={`Order ${order.order_number}`} noindex />
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex items-center gap-2 text-xs text-gray-400 uppercase tracking-wider mb-8">
                    <Link href="/" className="hover:text-primary">Home</Link>
                    <ChevronRight size={12} />
                    <Link href="/orders" className="hover:text-primary">Orders</Link>
                    <ChevronRight size={12} />
                    <span className="text-gray-700">{order.order_number}</span>
                </div>

                {/* Success message */}
                <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-8 flex items-center gap-4">
                    <CheckCircle size={24} className="text-green-600 shrink-0" />
                    <div>
                        <p className="font-semibold text-green-800">Order placed successfully!</p>
                        <p className="text-sm text-green-600">Thank you for your purchase. We'll notify you when your order ships.</p>
                    </div>
                </div>

                {whatsappNumber && order.payment_method === 'cod' && (
                    <a
                        href={whatsappLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full mb-8 py-4 rounded-full bg-[#25D366] text-white font-semibold text-sm tracking-wide uppercase hover:bg-[#1ebe57] transition-colors"
                    >
                        <MessageCircle size={18} />
                        Confirm Order on WhatsApp
                    </a>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                    <div>
                        <h1 className="font-display text-2xl font-bold text-gray-900">{order.order_number}</h1>
                        <p className="text-sm text-gray-500 mt-1">
                            Placed {new Date(order.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </p>
                    </div>
                    <span className={`text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full ${statusColor[order.status]}`}>
                        {order.status}
                    </span>
                </div>

                {/* Items */}
                <div className="space-y-4 mb-8">
                    {order.items.map((item) => (
                        <div key={item.id} className="flex gap-4 p-5 bg-white rounded-2xl border border-gray-50">
                            <img src={primaryImage(item.product)} alt={item.product?.name} className="w-20 h-24 object-cover bg-blush rounded-xl" />
                            <div className="flex-1">
                                <p className="text-xs text-primary uppercase tracking-wider">{item.product?.category}</p>
                                <p className="font-display font-semibold text-gray-900">{item.product?.name}</p>
                                {item.selected_color && <p className="text-xs text-gray-500">Color: {item.selected_color}</p>}
                                <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-primary-dark">{money(item.price * item.quantity)}</p>
                                <p className="text-sm text-gray-400">{money(item.price)} each</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Summary */}
                <div className="bg-white rounded-2xl p-6 sm:p-8">
                    <div className="space-y-3 text-sm max-w-xs ml-auto">
                        <div className="flex justify-between font-bold text-lg border-t border-gray-100 pt-3">
                            <span>Total</span>
                            <span className="text-primary-dark">{money(order.total)}</span>
                        </div>
                    </div>
                    <div className="mt-6 pt-6 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                            <h3 className="text-xs font-bold tracking-widest uppercase text-gray-500 mb-2">Shipping Address</h3>
                            <p className="text-sm text-gray-700 whitespace-pre-line">{order.shipping_address}</p>
                            <p className="text-sm text-gray-700">{order.city}</p>
                        </div>
                        <div>
                            <h3 className="text-xs font-bold tracking-widest uppercase text-gray-500 mb-2">Contact</h3>
                            <p className="text-sm text-gray-700">{order.phone}</p>
                            <h3 className="text-xs font-bold tracking-widest uppercase text-gray-500 mb-2 mt-4">Payment</h3>
                            <p className="text-sm text-gray-700 capitalize">{order.payment_method === 'cod' ? 'Cash on Delivery' : 'Credit Card'}</p>
                        </div>
                    </div>
                </div>

                <div className="mt-8 flex gap-4">
                    <Link href="/orders" className="text-sm text-primary hover:text-primary-dark font-medium">&larr; Back to Orders</Link>
                    <Link href="/shop" className="text-sm text-primary hover:text-primary-dark font-medium">Continue Shopping</Link>
                </div>
            </div>
        </MainLayout>
    );
}
