import AdminLayout from '@/Layouts/AdminLayout';
import AdminInput from '@/Components/Admin/AdminInput';
import AdminButton from '@/Components/AdminButton';
import InputError from '@/Components/InputError';
import ImageDropzone from '@/Components/ImageDropzone';
import { Head, router, useForm } from '@inertiajs/react';
import { useMoney } from '../../../utils/money';
import { useState } from 'react';
import { Eye, Pencil, Trash2, Plus, X, Tags } from 'lucide-react';

const tileColors = [
    'bg-slate-100',
    'bg-rose-50',
    'bg-amber-50',
    'bg-cyan-50',
];

export default function Index({ categories }) {
    const money = useMoney();
    const [showCreate, setShowCreate] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        image: '',
    });
    const [editingId, setEditingId] = useState(null);
    const editForm = useForm({ name: '', image: '' });

    function submitNew(e) {
        e.preventDefault();
        post(route('admin.categories.store'), {
            onSuccess: () => {
                reset();
                setShowCreate(false);
            },
        });
    }

    function startEdit(category) {
        setEditingId(category.id);
        editForm.setData({ name: category.name, image: category.image || '' });
    }

    function submitEdit(e, id) {
        e.preventDefault();
        editForm.put(route('admin.categories.update', id), {
            onSuccess: () => setEditingId(null),
        });
    }

    function handleDelete(category) {
        if (confirm(`Delete category "${category.name}"?`)) {
            router.delete(route('admin.categories.destroy', category.id), {
                preserveScroll: true,
            });
        }
    }

    const topTiles = [...categories]
        .sort((a, b) => (b.products_count || 0) - (a.products_count || 0))
        .slice(0, 4);

    const priceRange = (c) =>
        c.products_min_price
            ? `${money(c.products_min_price)} to ${money(c.products_max_price)}`
            : '—';

    return (
        <AdminLayout header="Categories">
            <Head title="Admin - Categories" />

            {/* Featured tiles */}
            <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
                {topTiles.map((cat, i) => (
                    <div
                        key={cat.id}
                        className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5"
                    >
                        <div
                            className={`flex h-36 items-center justify-center rounded-xl ${tileColors[i % tileColors.length]}`}
                        >
                            {cat.image ? (
                                <img
                                    src={cat.image}
                                    alt={cat.name}
                                    className="h-full w-full rounded-xl object-cover"
                                />
                            ) : (
                                <Tags className="h-10 w-10 text-gray-400" />
                            )}
                        </div>
                        <p className="mt-4 text-center font-semibold text-gray-800">
                            {cat.name}
                        </p>
                        <p className="text-center text-xs text-gray-400">
                            {cat.products_count} Products
                        </p>
                    </div>
                ))}
                {topTiles.length === 0 && (
                    <div className="col-span-full rounded-2xl bg-white p-10 text-center text-gray-400 shadow-sm ring-1 ring-black/5">
                        No categories yet — add your first one below.
                    </div>
                )}
            </div>

            {/* Table card */}
            <div className="mt-6 rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
                <div className="flex items-center justify-between px-6 py-5">
                    <h2 className="text-lg font-semibold text-gray-800">
                        All Categories List
                    </h2>
                    <button
                        onClick={() => setShowCreate((s) => !s)}
                        className="flex items-center gap-1.5 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-orange-600"
                    >
                        <Plus className="h-4 w-4" />
                        Add Category
                    </button>
                </div>

                {showCreate && (
                    <form
                        onSubmit={submitNew}
                        className="mx-6 mb-5 space-y-4 rounded-xl bg-gray-50 p-4"
                    >
                        <div className="flex flex-wrap items-start gap-3">
                            <div>
                                <AdminInput
                                    type="text"
                                    autoFocus
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="Category name"
                                />
                                <InputError message={errors.name} className="mt-1" />
                            </div>
                            <AdminButton type="submit" disabled={processing}>
                                Save
                            </AdminButton>
                            <button
                                type="button"
                                onClick={() => setShowCreate(false)}
                                className="rounded-lg p-2 text-gray-400 hover:bg-gray-200"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                        <div className="max-w-sm">
                            <ImageDropzone
                                images={data.image ? [data.image] : []}
                                onChange={(images) => setData('image', images[images.length - 1] || '')}
                                uploadRoute="admin.categories.upload-image"
                            />
                            <InputError message={errors.image} className="mt-1" />
                        </div>
                    </form>
                )}

                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="border-y border-gray-100 bg-gray-50/60 text-left text-xs uppercase tracking-wide text-gray-500">
                            <tr>
                                <th className="px-6 py-3 font-medium">Categories</th>
                                <th className="px-6 py-3 font-medium">Starting Price</th>
                                <th className="px-6 py-3 font-medium">Slug</th>
                                <th className="px-6 py-3 font-medium">Product Stock</th>
                                <th className="px-6 py-3 font-medium text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {categories.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-8 text-center text-gray-400">
                                        No categories found.
                                    </td>
                                </tr>
                            )}
                            {categories.map((category) =>
                                editingId === category.id ? (
                                    <tr key={category.id} className="bg-gray-50/60">
                                        <td className="px-6 py-4" colSpan={5}>
                                            <form
                                                onSubmit={(e) => submitEdit(e, category.id)}
                                                className="space-y-4"
                                            >
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <AdminInput
                                                        type="text"
                                                        value={editForm.data.name}
                                                        onChange={(e) => editForm.setData('name', e.target.value)}
                                                    />
                                                    <button
                                                        type="submit"
                                                        className="rounded-lg bg-orange-500 px-3 py-1.5 text-sm font-medium text-white hover:bg-orange-600"
                                                    >
                                                        Save
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => setEditingId(null)}
                                                        className="text-sm text-gray-500 hover:underline"
                                                    >
                                                        Cancel
                                                    </button>
                                                </div>
                                                <div className="max-w-sm">
                                                    <ImageDropzone
                                                        images={editForm.data.image ? [editForm.data.image] : []}
                                                        onChange={(images) => editForm.setData('image', images[images.length - 1] || '')}
                                                        uploadRoute="admin.categories.upload-image"
                                                    />
                                                    <InputError message={editForm.errors.image} className="mt-1" />
                                                </div>
                                            </form>
                                        </td>
                                    </tr>
                                ) : (
                                    <tr key={category.id} className="hover:bg-gray-50/60">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gray-100">
                                                    {category.image ? (
                                                        <img
                                                            src={category.image}
                                                            alt={category.name}
                                                            className="h-full w-full object-cover"
                                                        />
                                                    ) : (
                                                        <Tags className="h-5 w-5 text-gray-400" />
                                                    )}
                                                </div>
                                                <span className="font-medium text-gray-800">
                                                    {category.name}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">
                                            {priceRange(category)}
                                        </td>
                                        <td className="px-6 py-4 text-gray-500">
                                            {category.slug}
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">
                                            {category.products_sum_stock ?? 0}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => startEdit(category)}
                                                    title="Edit"
                                                    className="rounded-lg bg-amber-50 p-2 text-amber-600 hover:bg-amber-100"
                                                >
                                                    <Pencil className="h-4 w-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(category)}
                                                    title="Delete"
                                                    className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ),
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}
