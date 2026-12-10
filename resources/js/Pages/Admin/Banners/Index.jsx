import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Trash2, Plus, Image as ImageIcon } from 'lucide-react';

export default function Index({ banners }) {
    function handleDelete(banner) {
        if (confirm(`Delete banner "${banner.title}"? This cannot be undone.`)) {
            router.delete(route('admin.banners.destroy', banner.id), { preserveScroll: true });
        }
    }

    return (
        <AdminLayout header="Banners">
            <Head title="Admin - Banners" />

            <div className="rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
                <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-800">Homepage Banners</h2>
                        <p className="mt-1 text-sm text-gray-400">Manage the hero slider at the top of the homepage, and the sale/promo strip further down.</p>
                    </div>

                    <Link
                        href={route('admin.banners.create')}
                        className="flex items-center gap-1.5 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-orange-600"
                    >
                        <Plus className="h-4 w-4" />
                        Add Banner
                    </Link>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="border-y border-gray-100 bg-gray-50/60 text-left text-xs uppercase tracking-wide text-gray-500">
                            <tr>
                                <th className="px-6 py-3 font-medium">Banner</th>
                                <th className="px-6 py-3 font-medium">Section</th>
                                <th className="px-6 py-3 font-medium">Order</th>
                                <th className="px-6 py-3 font-medium">Status</th>
                                <th className="px-6 py-3 font-medium text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {banners.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-8 text-center text-gray-400">
                                        No banners yet — add one to replace the default homepage slider.
                                    </td>
                                </tr>
                            )}
                            {banners.map((banner) => (
                                <tr key={banner.id} className="hover:bg-gray-50/60">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg"
                                                style={{ backgroundColor: banner.bg_color || '#F4E4E1' }}
                                            >
                                                {banner.image ? (
                                                    <img src={banner.image} alt={banner.title} className="h-full w-full object-contain" style={{ mixBlendMode: 'multiply' }} />
                                                ) : (
                                                    <ImageIcon className="h-4 w-4 text-gray-300" />
                                                )}
                                            </div>
                                            <div>
                                                <span className="font-medium text-gray-800">{banner.title}</span>
                                                {banner.tag && <p className="text-xs text-gray-400">{banner.tag}</p>}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`rounded px-2 py-0.5 text-xs font-medium ${banner.position === 'promo' ? 'bg-purple-50 text-purple-600' : 'bg-blue-50 text-blue-600'}`}>
                                            {banner.position === 'promo' ? 'Promo Strip' : 'Hero Slider'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500">{banner.sort_order}</td>
                                    <td className="px-6 py-4">
                                        <span className={`rounded px-2 py-0.5 text-xs font-medium ${banner.is_active ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-100 text-gray-500'}`}>
                                            {banner.is_active ? 'Visible' : 'Hidden'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-end gap-2">
                                            <Link
                                                href={route('admin.banners.edit', banner.id)}
                                                title="Edit"
                                                className="rounded-lg bg-amber-50 p-2 text-amber-600 hover:bg-amber-100"
                                            >
                                                <Pencil className="h-4 w-4" />
                                            </Link>
                                            <button
                                                onClick={() => handleDelete(banner)}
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
        </AdminLayout>
    );
}
