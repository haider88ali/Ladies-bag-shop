import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import BannerForm from './BannerForm';

export default function Create({ nextSortOrder }) {
    const { data, setData, post, processing, errors } = useForm({
        image: '',
        images: [],
        position: 'hero',
        tag: '',
        title: '',
        subtitle: '',
        cta_text: 'Shop Now',
        href: '/shop',
        bg_color: '#F4E4E1',
        sort_order: nextSortOrder ?? 0,
        is_active: true,
    });

    function submit(e) {
        e.preventDefault();
        post(route('admin.banners.store'));
    }

    return (
        <AdminLayout header="Add Banner">
            <Head title="Admin - Add Banner" />
            <BannerForm
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                onSubmit={submit}
                submitLabel="Create Banner"
            />
        </AdminLayout>
    );
}
