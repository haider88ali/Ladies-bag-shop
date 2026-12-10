import AdminLayout from '@/Layouts/AdminLayout';
import AdminInput from '@/Components/Admin/AdminInput';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { useMoney } from '../../../utils/money';
import { Eye, Pencil, Trash2, Plus, Search } from 'lucide-react';

export default function Index({ products, filters }) {
    const money = useMoney();
    const { data, setData, get } = useForm({ search: filters.search || '' });

    function handleSearch(e) {
        e.preventDefault();
        get(route('admin.products.index'), { preserveState: true });
    }

    function handleDelete(product) {
        if (confirm(`Delete "${product.name}"? This cannot be undone.`)) {
            router.delete(route('admin.products.destroy', product.id), {
                preserveScroll: true,
            });
        }
    }

    return (
        <AdminLayout header="Products">
            <Head title="Admin - Products" />

            <div className="rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
                <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
                    <h2 className="text-lg font-semibold text-gray-800">
                        All Products List
                    </h2>

                    <div className="flex items-center gap-3">
                        <form onSubmit={handleSearch} className="relative">
                            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                            <AdminInput
                                type="text"
                                value={data.search}
                                onChange={(e) => setData('search', e.target.value)}
                                placeholder="Search products..."
                                className="w-64 pl-9"
                            />
                        </form>

                        <Link
                            href={route('admin.products.create')}
                            className="flex items-center gap-1.5 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-orange-600"
                        >
                            <Plus className="h-4 w-4" />
                            Add Product
                        </Link>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="border-y border-gray-100 bg-gray-50/60 text-left text-xs uppercase tracking-wide text-gray-500">
                            <tr>
                                <th className="px-6 py-3 font-medium">Product</th>
                                <th className="px-6 py-3 font-medium">Category</th>
                                <th className="px-6 py-3 font-medium">Price</th>
                                <th className="px-6 py-3 font-medium">Stock</th>
                                <th className="px-6 py-3 font-medium">Flags</th>
                                <th className="px-6 py-3 font-medium text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {products.data.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-6 py-8 text-center text-gray-400">
                                        No products found.
                                    </td>
                                </tr>
                            )}
                            {products.data.map((product) => (
                                <tr key={product.id} className="hover:bg-gray-50/60">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gray-100">
                                                {product.images?.[0] ? (
                                                    <img
                                                        src={product.images[0]}
                                                        alt={product.name}
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <span className="text-xs text-gray-400">
                                                        N/A
                                                    </span>
                                                )}
                                            </div>
                                            <span className="font-medium text-gray-800">
                                                {product.name}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500">
                                        {product.category}
                                    </td>
                                    <td className="px-6 py-4 text-gray-700">
                                        {money(product.price)}
                                    </td>
                                    <td
                                        className={`px-6 py-4 font-medium ${
                                            product.stock <= 5
                                                ? 'text-red-600'
                                                : 'text-gray-700'
                                        }`}
                                    >
                                        {product.stock}
                                    </td>
                                    <td className="px-6 py-4 text-xs text-gray-500">
                                        {product.is_featured && (
                                            <span className="mr-1 rounded bg-indigo-50 px-1.5 py-0.5 text-indigo-600">
                                                Featured
                                            </span>
                                        )}
                                        {product.is_new && (
                                            <span className="mr-1 rounded bg-green-50 px-1.5 py-0.5 text-green-600">
                                                New
                                            </span>
                                        )}
                                        {product.on_sale && (
                                            <span className="rounded bg-red-50 px-1.5 py-0.5 text-red-600">
                                                Sale
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-end gap-2">
                                            <Link
                                                href={route('product.show', product.slug)}
                                                title="View"
                                                className="rounded-lg bg-gray-100 p-2 text-gray-600 hover:bg-gray-200"
                                            >
                                                <Eye className="h-4 w-4" />
                                            </Link>
                                            <Link
                                                href={route('admin.products.edit', product.id)}
                                                title="Edit"
                                                className="rounded-lg bg-amber-50 p-2 text-amber-600 hover:bg-amber-100"
                                            >
                                                <Pencil className="h-4 w-4" />
                                            </Link>
                                            <button
                                                onClick={() => handleDelete(product)}
                                                title="Delete"
                                                className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {products.links && products.data.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1">
                    {products.links.map((link, i) => (
                        <Link
                            key={i}
                            href={link.url || '#'}
                            preserveScroll
                            dangerouslySetInnerHTML={{ __html: link.label }}
                            className={`rounded px-3 py-1 text-sm ${
                                link.active
                                    ? 'bg-orange-500 text-white'
                                    : 'bg-white text-gray-600 hover:bg-gray-100'
                            } ${!link.url && 'pointer-events-none text-gray-300'}`}
                        />
                    ))}
                </div>
            )}
        </AdminLayout>
    );
}
