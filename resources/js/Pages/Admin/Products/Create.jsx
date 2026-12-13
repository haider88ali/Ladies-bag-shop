import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import ProductForm from './ProductForm';

export default function Create({ categories, colorGroups }) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        description: '',
        price: '',
        original_price: '',
        category_id: '',
        color: '',
        color_group: '',
        color_hex: '',
        color_variants: [],
        images: [],
        stock: 10,
        is_featured: false,
        is_new: false,
        on_sale: false,
        free_gift_text: '',
        home_sort_order: 0,
        rating: 5,
        reviews_count: 0,
    });

    function submit(e) {
        e.preventDefault();
        post(route('admin.products.store'));
    }

    return (
        <AdminLayout header="Add Product">
            <Head title="Admin - Add Product" />
            <ProductForm
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                onSubmit={submit}
                submitLabel="Create Product"
                categories={categories}
                colorGroups={colorGroups}
            />
        </AdminLayout>
    );
}
