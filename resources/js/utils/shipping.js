// Keep in sync with App\Support\Shipping: free inside Lahore, flat fee for any other city.
export const isLahore = (city) => String(city ?? '').toLowerCase().includes('lahore');

export const shippingFor = (city, settings = {}) =>
    isLahore(city) ? 0 : Number(settings.shipping_fee ?? 200);
