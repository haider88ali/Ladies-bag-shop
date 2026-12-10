import MainLayout from '../../Layouts/MainLayout';
import Seo from '../../Components/Seo';
import { Link } from '@inertiajs/react';
import { XCircle } from 'lucide-react';

export default function PaymentCancel({ order }) {
    return (
        <MainLayout>
            <Seo title="Payment Cancelled" noindex />
            <div className="max-w-2xl mx-auto px-4 py-16 md:py-24 text-center">
                <div className="w-20 h-20 mx-auto mb-6 bg-red-100 rounded-full flex items-center justify-center">
                    <XCircle size={40} className="text-red-600" />
                </div>

                <h1 className="font-display text-3xl font-bold text-gray-900 mb-2">Payment Cancelled</h1>
                <p className="text-gray-500 text-lg mb-8">Your payment was not completed. No charges were made.</p>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Link href="/checkout" className="bg-primary-dark text-white px-8 py-3 rounded-full text-sm font-bold tracking-wider uppercase hover:bg-primary transition">
                        Try Again
                    </Link>
                    <Link href="/cart" className="border-2 border-primary-dark text-primary-dark px-8 py-3 rounded-full text-sm font-bold tracking-wider uppercase hover:bg-primary-dark hover:text-white transition">
                        Back to Cart
                    </Link>
                </div>
            </div>
        </MainLayout>
    );
}
