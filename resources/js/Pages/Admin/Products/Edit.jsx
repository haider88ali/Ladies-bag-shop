import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import ProductForm from './ProductForm';

export default function Edit({ product, categories, colorGroups }) {
    const { data, setData, put, processing, errors } = useForm({
        name: product.name || '',
        description: product.description || '',
        price: product.price || '',
        original_price: product.original_price || '',
        category_id: product.category_id || '',
        color: product.color || '',
        color_group: product.color_group || '',
        color_hex: product.color_hex || '',
        color_variants: product.color_variants || [],
        images: product.images || [],
        stock: product.stock ?? 0,
        is_featured: !!product.is_featured,
        is_new: !!product.is_new,
        on_sale: !!product.on_sale,
        free_gift_text: product.free_gift_text || '',
        home_sort_order: product.home_sort_order ?? 0,
        rating: product.rating ?? 5,
        reviews_count: product.reviews_count ?? 0,
    });

    function submit(e) {
        e.preventDefault();
        put(route('admin.products.update', product.id));
    }

    return (
        <AdminLayout header="Edit Product">
            <Head title="Admin - Edit Product" />
            <ProductForm
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                onSubmit={submit}
                submitLabel="Save Changes"
                categories={categories}
                colorGroups={colorGroups}
            />
        </AdminLayout>
    );
}
