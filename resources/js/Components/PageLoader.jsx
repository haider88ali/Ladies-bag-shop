import { useEffect, useState } from 'react';
import { router } from '@inertiajs/react';

export default function PageLoader() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const removeStart = router.on('start', () => setVisible(true));
        const removeFinish = router.on('finish', () => setVisible(false));
        return () => {
            removeStart();
            removeFinish();
        };
    }, []);

    if (!visible) return null;

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-cream/90 backdrop-blur-sm">
            <img
                src="/images/logo.png"
                alt="Zenuxry"
                className="h-16 w-16 rounded-full animate-[pulse_1s_ease-in-out_infinite] drop-shadow-lg"
            />
        </div>
    );
}
