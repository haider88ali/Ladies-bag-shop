import AdminLayout from '@/Layouts/AdminLayout';
import AdminLabel from '@/Components/Admin/AdminLabel';
import AdminInput from '@/Components/Admin/AdminInput';
import InputError from '@/Components/InputError';
import AdminButton from '@/Components/AdminButton';
import { Head, useForm } from '@inertiajs/react';

export default function Edit({ settings }) {
    const { data, setData, patch, processing, errors } = useForm({
        store_name: settings.store_name,
        promo_text: settings.promo_text,
        currency_symbol: settings.currency_symbol,
        free_shipping_threshold: settings.free_shipping_threshold,
        shipping_fee: settings.shipping_fee,
        whatsapp_number: settings.whatsapp_number,
    });

    function submit(e) {
        e.preventDefault();
        patch(route('admin.settings.update'));
    }

    return (
        <AdminLayout header="Store Settings">
            <Head title="Admin - Settings" />

            <form
                onSubmit={submit}
                className="max-w-2xl space-y-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5"
            >
                <div>
                    <AdminLabel htmlFor="store_name" value="Store Name" />
                    <AdminInput
                        id="store_name"
                        value={data.store_name}
                        onChange={(e) => setData('store_name', e.target.value)}
                    />
                    <InputError message={errors.store_name} className="mt-2" />
                </div>

                <div>
                    <AdminLabel htmlFor="promo_text" value="Promo Bar Text" />
                    <AdminInput
                        id="promo_text"
                        value={data.promo_text}
                        onChange={(e) => setData('promo_text', e.target.value)}
                    />
                    <InputError message={errors.promo_text} className="mt-2" />
                </div>

                <div>
                    <AdminLabel htmlFor="whatsapp_number" value="WhatsApp Number (with country code)" />
                    <AdminInput
                        id="whatsapp_number"
                        placeholder="e.g. 923001234567"
                        value={data.whatsapp_number}
                        onChange={(e) => setData('whatsapp_number', e.target.value)}
                    />
                    <p className="mt-1 text-xs text-gray-400">Customers can confirm their order with you on this number after checkout. Digits only, no + or spaces.</p>
                    <InputError message={errors.whatsapp_number} className="mt-2" />
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                    <div>
                        <AdminLabel htmlFor="currency_symbol" value="Currency Symbol" />
                        <AdminInput
                            id="currency_symbol"
                            value={data.currency_symbol}
                            onChange={(e) => setData('currency_symbol', e.target.value)}
                        />
                        <InputError message={errors.currency_symbol} className="mt-2" />
                    </div>

                    <div>
                        <AdminLabel htmlFor="free_shipping_threshold" value="Free Shipping Over" />
                        <AdminInput
                            id="free_shipping_threshold"
                            type="number"
                            step="0.01"
                            value={data.free_shipping_threshold}
                            onChange={(e) => setData('free_shipping_threshold', e.target.value)}
                        />
                        <InputError message={errors.free_shipping_threshold} className="mt-2" />
                    </div>

                    <div>
                        <AdminLabel htmlFor="shipping_fee" value="Shipping Fee" />
                        <AdminInput
                            id="shipping_fee"
                            type="number"
                            step="0.01"
                            value={data.shipping_fee}
                            onChange={(e) => setData('shipping_fee', e.target.value)}
                        />
                        <InputError message={errors.shipping_fee} className="mt-2" />
                    </div>
                </div>

                <div className="flex justify-end">
                    <AdminButton disabled={processing}>Save Settings</AdminButton>
                </div>
            </form>
        </AdminLayout>
    );
}
