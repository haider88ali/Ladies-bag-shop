import { usePage } from '@inertiajs/react';

// Formats an amount in the store currency, e.g. "Pkr 25,000".
export function useMoney() {
    const { settings = {} } = usePage().props;
    const symbol = settings.currency_symbol || 'Pkr';
    return (amount) => `${symbol} ${Math.round(Number(amount) || 0).toLocaleString('en-PK')}`;
}
