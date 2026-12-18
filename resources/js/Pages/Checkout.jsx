import MainLayout from '../Layouts/MainLayout';
import Seo from '../Components/Seo';
import { Link, useForm, usePage } from '@inertiajs/react';
import { useMoney } from '../utils/money';
import { shippingFor } from '../utils/shipping';
import { useState } from 'react';
import { Lock, CreditCard, Banknote, ChevronRight } from 'lucide-react';

const STRIPE_ENABLED = false;
const PAYPAL_ENABLED = false;

export default function Checkout({ cartItems = [], stripeKey, paypalClientId }) {
    const money = useMoney();
    const [paymentMethod, setPaymentMethod] = useState('cod');

    const stripeForm = useForm({ shipping_address: '', city: '', phone: '', email: '' });
    const paypalForm = useForm({ shipping_address: '', city: '', phone: '', email: '' });
    const codForm = useForm({ shipping_address: '', city: '', phone: '', email: '', payment_method: 'cod' });

    const activeForm = paymentMethod === 'stripe' ? stripeForm : paymentMethod === 'paypal' ? paypalForm : codForm;

    const subtotal = cartItems.reduce((s, i) => s + i.product.price * i.quantity, 0);
    const { settings = {}, auth } = usePage().props;
    const isGuest = !auth?.user;
    const cityEntered = activeForm.data.city.trim() !== '';
    const shipping = cityEntered ? shippingFor(activeForm.data.city, settings) : 0;
    const total = subtotal + shipping;

    const primaryImage = (product) => {
        return product.images?.[0] || 'https://placehold.co/100x120/F5E6D8/8B5E3C?text=' + encodeURIComponent(product.name);
    };

    const syncField = (field, val) => {
        stripeForm.setData(field, val);
        paypalForm.setData(field, val);
        codForm.setData(field, val);
    };

    const submit = (e) => {
        e.preventDefault();
        if (!activeForm.data.shipping_address || !activeForm.data.phone || !activeForm.data.city) return;
        if (isGuest && !activeForm.data.email) return;

        if (paymentMethod === 'stripe') {
            stripeForm.post(route('stripe.checkout'));
        } else if (paymentMethod === 'paypal') {
            paypalForm.post(route('paypal.checkout'));
        } else {
            codForm.post(route('checkout.store'));
        }
    };

    return (
        <MainLayout>
            <Seo title="Checkout" noindex />
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex items-center gap-2 text-xs text-gray-400 uppercase tracking-wider mb-8">
                    <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                    <ChevronRight size={12} />
                    <Link href="/cart" className="hover:text-primary transition-colors">Cart</Link>
                    <ChevronRight size={12} />
                    <span className="text-gray-700">Checkout</span>
                </div>

                <h1 className="font-display text-3xl font-black text-gray-900 uppercase tracking-tight mb-10">Checkout</h1>

                {(activeForm.errors.cart || activeForm.errors.payment_method) && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md text-sm text-red-700">
                        {activeForm.errors.cart || activeForm.errors.payment_method}
                    </div>
                )}

                <form onSubmit={submit} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-7 space-y-8">
                        {/* Contact (guests only) */}
                        {isGuest && (
                            <div className="bg-white rounded-lg border border-gray-100 p-6 sm:p-8">
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-sm font-bold tracking-widest uppercase flex items-center gap-3">
                                        <span className="w-7 h-7 bg-primary-dark text-white text-xs font-bold flex items-center justify-center rounded-full">1</span>
                                        Contact
                                    </h2>
                                    <Link href={route('login')} className="text-xs font-semibold text-primary-dark hover:text-primary underline underline-offset-2">
                                        Sign in
                                    </Link>
                                </div>
                                <div>
                                    <input
                                        type="email"
                                        value={activeForm.data.email}
                                        onChange={(e) => syncField('email', e.target.value)}
                                        required
                                        className="w-full border border-gray-200 rounded-md focus:border-primary-dark focus:ring-1 focus:ring-primary-dark text-sm p-4 placeholder-gray-400"
                                        placeholder="Email"
                                    />
                                    {activeForm.errors.email && <p className="text-red-500 text-xs mt-1">{activeForm.errors.email}</p>}
                                    <p className="text-[11px] text-gray-400 mt-2">We'll send your order confirmation here.</p>
                                </div>
                            </div>
                        )}

                        {/* Shipping */}
                        <div className="bg-white rounded-lg border border-gray-100 p-6 sm:p-8">
                            <h2 className="text-sm font-bold tracking-widest uppercase mb-6 flex items-center gap-3">
                                <span className="w-7 h-7 bg-primary-dark text-white text-xs font-bold flex items-center justify-center rounded-full">{isGuest ? 2 : 1}</span>
                                Shipping Information
                            </h2>
                            <div className="space-y-5">
                                <div>
                                    <label className="block text-xs font-semibold tracking-wider uppercase text-gray-500 mb-2">Shipping Address</label>
                                    <textarea
                                        value={activeForm.data.shipping_address}
                                        onChange={(e) => syncField('shipping_address', e.target.value)}
                                        rows="3" required
                                        className="w-full border border-gray-200 rounded-md focus:border-primary-dark focus:ring-1 focus:ring-primary-dark text-sm p-4 placeholder-gray-400"
                                        placeholder="Street address, apartment, suite..."
                                    />
                                    {activeForm.errors.shipping_address && <p className="text-red-500 text-xs mt-1">{activeForm.errors.shipping_address}</p>}
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-xs font-semibold tracking-wider uppercase text-gray-500 mb-2">City</label>
                                        <input type="text" value={activeForm.data.city} onChange={(e) => syncField('city', e.target.value)} required
                                            className="w-full border border-gray-200 rounded-md focus:border-primary-dark focus:ring-1 focus:ring-primary-dark text-sm p-4 placeholder-gray-400" placeholder="City" />
                                        {activeForm.errors.city && <p className="text-red-500 text-xs mt-1">{activeForm.errors.city}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold tracking-wider uppercase text-gray-500 mb-2">Phone Number</label>
                                        <input type="tel" value={activeForm.data.phone} onChange={(e) => syncField('phone', e.target.value)} required
                                            className="w-full border border-gray-200 rounded-md focus:border-primary-dark focus:ring-1 focus:ring-primary-dark text-sm p-4 placeholder-gray-400" placeholder="+1 (555) 000-0000" />
                                        {activeForm.errors.phone && <p className="text-red-500 text-xs mt-1">{activeForm.errors.phone}</p>}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Payment */}
                        <div className="bg-white rounded-lg border border-gray-100 p-6 sm:p-8">
                            <h2 className="text-sm font-bold tracking-widest uppercase mb-6 flex items-center gap-3">
                                <span className="w-7 h-7 bg-primary-dark text-white text-xs font-bold flex items-center justify-center rounded-full">{isGuest ? 3 : 2}</span>
                                Payment Method
                            </h2>
                            <div className="space-y-3">
                                {/* Stripe (hidden: COD only for now) */}
                                {STRIPE_ENABLED && (
                                <label className={`flex items-center gap-4 p-4 border-2 rounded-md cursor-pointer transition-all ${paymentMethod === 'stripe' ? 'border-primary-dark bg-cream' : 'border-gray-100 hover:border-gray-300'}`}>
                                    <input type="radio" value="stripe" checked={paymentMethod === 'stripe'} onChange={() => setPaymentMethod('stripe')} className="text-primary-dark focus:ring-primary" />
                                    <div className="flex items-center gap-3 flex-1">
                                        <div className="w-12 h-8 bg-[#635bff] rounded flex items-center justify-center">
                                            <svg className="h-4" viewBox="0 0 60 25" fill="white"><path d="M59.64 14.28h-8.06c.19 1.93 1.6 2.55 3.2 2.55 1.64 0 2.96-.37 4.05-.95v3.32a13 13 0 01-4.56.83c-4.14 0-6.75-2.55-6.75-7.14 0-3.92 2.2-7.26 6.23-7.26 3.72 0 5.94 2.87 5.94 7.02 0 .5-.04 1.17-.05 1.63zm-4.02-5.97c-1.2 0-2.17 1.08-2.24 2.83h4.37c0-1.67-.87-2.83-2.13-2.83z"/></svg>
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold">Credit / Debit Card</p>
                                            <p className="text-[11px] text-gray-400">Visa, Mastercard, Amex via Stripe</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-1.5">
                                        <div className="w-8 h-5 bg-[#1a1f71] rounded-sm flex items-center justify-center">
                                            <span className="text-white text-[7px] font-bold italic">VISA</span>
                                        </div>
                                        <div className="w-8 h-5 bg-[#eb001b] rounded-sm flex items-center justify-center relative overflow-hidden">
                                            <div className="absolute right-0 w-4 h-5 bg-[#f79e1b] rounded-l-full opacity-80" />
                                        </div>
                                    </div>
                                </label>
                                )}

                                {/* PayPal (hidden: it does not support PKR) */}
                                {PAYPAL_ENABLED && (
                                <label className={`flex items-center gap-4 p-4 border-2 rounded-md cursor-pointer transition-all ${paymentMethod === 'paypal' ? 'border-primary-dark bg-cream' : 'border-gray-100 hover:border-gray-300'}`}>
                                    <input type="radio" value="paypal" checked={paymentMethod === 'paypal'} onChange={() => setPaymentMethod('paypal')} className="text-primary-dark focus:ring-primary" />
                                    <div className="flex items-center gap-3 flex-1">
                                        <div className="w-12 h-8 bg-[#ffc439] rounded flex items-center justify-center">
                                            <svg className="h-4" viewBox="0 0 24 24" fill="#003087"><path d="M7.076 21.337H2.47a.641.641 0 01-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106z"/></svg>
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold">PayPal</p>
                                            <p className="text-[11px] text-gray-400">Pay securely with your PayPal account</p>
                                        </div>
                                    </div>
                                </label>
                                )}

                                {/* COD */}
                                <label className={`flex items-center gap-4 p-4 border-2 rounded-md cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-primary-dark bg-cream' : 'border-gray-100 hover:border-gray-300'}`}>
                                    <input type="radio" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="text-primary-dark focus:ring-primary" />
                                    <div className="flex items-center gap-3 flex-1">
                                        <div className="w-12 h-8 bg-green-100 rounded flex items-center justify-center">
                                            <Banknote size={18} className="text-green-700" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold">Cash on Delivery</p>
                                            <p className="text-[11px] text-gray-400">Pay when your order arrives</p>
                                        </div>
                                    </div>
                                </label>
                            </div>

                            <div className="mt-4 p-3 bg-amber-50 border border-amber-100 rounded-xl flex items-start gap-2.5">
                                <Lock size={14} className="text-amber-600 shrink-0 mt-0.5" />
                                <p className="text-[11px] text-amber-700 leading-relaxed">
                                    {paymentMethod === 'stripe' && "You'll be redirected to Stripe's secure checkout to complete payment."}
                                    {paymentMethod === 'paypal' && "You'll be redirected to PayPal to authorize your payment."}
                                    {paymentMethod === 'cod' && "Pay cash to the delivery agent when your order arrives. Please have exact change ready."}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-5">
                        <div className="bg-white rounded-lg border border-gray-100 p-6 sm:p-8 sticky top-28">
                            <h2 className="text-sm font-bold tracking-widest uppercase mb-6 flex items-center gap-3">
                                <span className="w-7 h-7 bg-primary-dark text-white text-xs font-bold flex items-center justify-center rounded-full">{isGuest ? 4 : 3}</span>
                                Order Summary
                            </h2>

                            <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto">
                                {cartItems.map((item) => (
                                    <div key={item.id} className="flex gap-3">
                                        <img src={primaryImage(item.product)} alt={item.product.name} className="w-14 h-[70px] object-cover bg-blush rounded-lg shrink-0" />
                                        <div className="flex-1 min-w-0 text-sm">
                                            <p className="font-medium truncate">{item.product.name}</p>
                                            <p className="text-[11px] text-gray-400">{item.selected_color || item.product.color} &middot; Qty: {item.quantity}</p>
                                            <p className="font-semibold mt-0.5">{money(item.product.price * item.quantity)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-gray-100 pt-4 space-y-2 text-sm">
                                <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>{money(subtotal)}</span></div>
                                <div className="flex justify-between">
                                    <span className="text-gray-500">Shipping</span>
                                    {cityEntered
                                        ? <span className={shipping === 0 ? 'text-green-600 font-semibold' : ''}>{shipping === 0 ? 'FREE' : money(shipping)}</span>
                                        : <span className="text-gray-400 text-xs">Enter your city</span>}
                                </div>
                                <p className="text-[11px] text-gray-400">Free delivery in Lahore &middot; {money(Number(settings.shipping_fee ?? 200))} delivery charge for other cities.</p>
                                <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-lg">
                                    <span>Total</span>
                                    <span className="text-primary-dark">{money(total)}</span>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={activeForm.processing}
                                className={`w-full mt-6 py-4 font-bold text-sm tracking-wider uppercase transition-all duration-300 disabled:opacity-50 rounded-md flex items-center justify-center gap-2 ${
                                    paymentMethod === 'stripe' ? 'bg-[#635bff] text-white hover:bg-[#5046e5]' :
                                    paymentMethod === 'paypal' ? 'bg-[#ffc439] text-[#003087] hover:bg-[#f0b72d]' :
                                    'bg-primary-dark text-white hover:bg-primary'
                                }`}
                            >
                                {activeForm.processing ? 'Processing...' :
                                    paymentMethod === 'stripe' ? `Pay ${money(total)} with Stripe` :
                                    paymentMethod === 'paypal' ? 'Pay with PayPal' :
                                    `Place Order — ${money(total)}`}
                            </button>

                            <Link href="/cart" className="block text-center text-sm text-gray-400 hover:text-primary mt-4 transition">
                                &larr; Back to Cart
                            </Link>

                            <div className="flex items-center justify-center gap-4 mt-6 pt-4 border-t border-gray-100">
                                <div className="flex items-center gap-1.5 text-[10px] text-gray-400"><Lock size={12} /> SSL Encrypted</div>
                                <div className="flex items-center gap-1.5 text-[10px] text-gray-400"><Lock size={12} /> Secure Checkout</div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </MainLayout>
    );
}
