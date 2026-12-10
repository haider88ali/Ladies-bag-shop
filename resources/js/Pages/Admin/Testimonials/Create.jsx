import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import TestimonialForm from './TestimonialForm';

export default function Create({ nextSortOrder }) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        text: '',
        rating: 5,
        avatar: '',
        sort_order: nextSortOrder ?? 0,
        is_active: true,
    });

    function submit(e) {
        e.preventDefault();
        post(route('admin.testimonials.store'));
    }

    return (
        <AdminLayout header="Add Testimonial">
            <Head title="Admin - Add Testimonial" />
            <TestimonialForm
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                onSubmit={submit}
                submitLabel="Create Testimonial"
            />
        </AdminLayout>
    );
}
