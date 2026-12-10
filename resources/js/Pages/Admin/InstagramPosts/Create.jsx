import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import PostForm from './PostForm';

export default function Create({ nextSortOrder }) {
    const { data, setData, post, processing, errors } = useForm({
        image: '',
        href: '',
        sort_order: nextSortOrder ?? 0,
        is_active: true,
    });

    function submit(e) {
        e.preventDefault();
        post(route('admin.instagram-posts.store'));
    }

    return (
        <AdminLayout header="Add Instagram Photo">
            <Head title="Admin - Add Instagram Photo" />
            <PostForm
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                onSubmit={submit}
                submitLabel="Add Photo"
            />
        </AdminLayout>
    );
}
