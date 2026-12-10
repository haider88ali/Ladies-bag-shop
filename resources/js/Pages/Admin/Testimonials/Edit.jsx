import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import TestimonialForm from './TestimonialForm';

export default function Edit({ testimonial }) {
    const { data, setData, put, processing, errors } = useForm({
        name: testimonial.name || '',
        text: testimonial.text || '',
        rating: testimonial.rating ?? 5,
        avatar: testimonial.avatar || '',
        sort_order: testimonial.sort_order ?? 0,
        is_active: !!testimonial.is_active,
    });

    function submit(e) {
        e.preventDefault();
        put(route('admin.testimonials.update', testimonial.id));
    }

    return (
        <AdminLayout header="Edit Testimonial">
            <Head title="Admin - Edit Testimonial" />
            <TestimonialForm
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
