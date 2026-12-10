import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import PostForm from './PostForm';

export default function Edit({ post: instagramPost }) {
    const { data, setData, put, processing, errors } = useForm({
        image: instagramPost.image || '',
        href: instagramPost.href || '',
        sort_order: instagramPost.sort_order ?? 0,
        is_active: !!instagramPost.is_active,
    });

    function submit(e) {
        e.preventDefault();
        put(route('admin.instagram-posts.update', instagramPost.id));
    }

    return (
        <AdminLayout header="Edit Instagram Photo">
            <Head title="Admin - Edit Instagram Photo" />
            <PostForm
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
