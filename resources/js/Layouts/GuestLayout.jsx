import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center bg-cream pt-6 sm:justify-center sm:pt-0">
            <div className="mb-6">
                <Link href="/" className="flex flex-col items-center gap-2">
                    <img src="/images/logo.png" alt="ZENUXRY" className="h-20 w-20 rounded-full object-cover" />
                    <h1 className="font-display text-4xl font-bold text-primary-dark tracking-tight">
                        ZENUXRY<span className="text-gold">.</span>
                    </h1>
                </Link>
            </div>

            <div className="w-full overflow-hidden bg-white px-8 py-8 shadow-sm sm:max-w-md sm:rounded-2xl border border-blush">
                {children}
            </div>

            <Link href="/" className="mt-6 text-sm text-gray-500 hover:text-primary transition-colors">
                &larr; Back to store
            </Link>
        </div>
    );
}
