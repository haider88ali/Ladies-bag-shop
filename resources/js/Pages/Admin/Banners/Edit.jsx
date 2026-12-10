import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import BannerForm from './BannerForm';

export default function Edit({ banner }) {
    const { data, setData, put, processing, errors } = useForm({
        image: banner.image || '',
        images: banner.images || [],
        position: banner.position || 'hero',
        tag: banner.tag || '',
        title: banner.title || '',
        subtitle: banner.subtitle || '',
        cta_text: banner.cta_text || 'Shop Now',
        href: banner.href || '/shop',
        bg_color: banner.bg_color || '#F4E4E1',
        sort_order: banner.sort_order ?? 0,
        is_active: !!banner.is_active,
    });

    function submit(e) {
        e.preventDefault();
        put(route('admin.banners.update', banner.id));
    }

    return (
        <AdminLayout header="Edit Banner">
            <Head title="Admin - Edit Banner" />
            <BannerForm
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                onSubmit={submit}
                submitLabel="Save Changes"
            />
        </AdminLayout>
    );
}
