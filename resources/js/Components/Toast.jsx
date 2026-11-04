import { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';
import { CheckCircle, XCircle, X, ShoppingBag } from 'lucide-react';

export default function Toast() {
    const { flash } = usePage().props;
    const [toasts, setToasts] = useState([]);

    useEffect(() => {
        if (flash?.success) {
            const id = Date.now();
            const isCart = flash.success.toLowerCase().includes('cart') || flash.success.toLowerCase().includes('added');
            setToasts((prev) => [...prev, { id, message: flash.success, type: 'success', isCart }]);
            setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4000);
        }
        if (flash?.error) {
            const id = Date.now();
            setToasts((prev) => [...prev, { id, message: flash.error, type: 'error' }]);
            setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4000);
        }
    }, [flash?.success, flash?.error]);

    const dismiss = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));

    if (toasts.length === 0) return null;

    return (
        <div className="fixed top-24 right-6 z-[100] flex flex-col gap-3 max-w-sm">
            {toasts.map((toast) => (
                <div
                    key={toast.id}
                    className={`flex items-start gap-3 px-5 py-4 rounded-2xl shadow-xl border backdrop-blur-sm animate-slide-in ${
                        toast.type === 'success'
                            ? 'bg-white border-green-200'
                            : 'bg-white border-red-200'
                    }`}
                >
                    <div className={`shrink-0 mt-0.5 p-1.5 rounded-full ${
                        toast.type === 'success' ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                        {toast.isCart ? (
                            <ShoppingBag size={16} className="text-green-600" />
                        ) : toast.type === 'success' ? (
                            <CheckCircle size={16} className="text-green-600" />
                        ) : (
                            <XCircle size={16} className="text-red-600" />
                        )}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-900">
                            {toast.isCart ? 'Added to Cart!' : toast.type === 'success' ? 'Success' : 'Error'}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">{toast.message}</p>
                    </div>
                    <button onClick={() => dismiss(toast.id)} className="shrink-0 text-gray-400 hover:text-gray-600 transition-colors">
                        <X size={14} />
                    </button>
                </div>
            ))}
        </div>
    );
}
