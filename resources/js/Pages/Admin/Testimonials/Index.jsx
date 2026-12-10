import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Trash2, Plus, Star } from 'lucide-react';

export default function Index({ testimonials }) {
    function handleDelete(testimonial) {
        if (confirm(`Delete testimonial from "${testimonial.name}"? This cannot be undone.`)) {
            router.delete(route('admin.testimonials.destroy', testimonial.id), { preserveScroll: true });
        }
    }

    return (
        <AdminLayout header="Testimonials">
            <Head title="Admin - Testimonials" />

            <div className="rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
                <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-800">Customer Testimonials</h2>
                        <p className="mt-1 text-sm text-gray-400">These rotate in the "What Our Customers Say" section on the homepage.</p>
                    </div>

                    <Link
                        href={route('admin.testimonials.create')}
                        className="flex items-center gap-1.5 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-orange-600"
                    >
                        <Plus className="h-4 w-4" />
                        Add Testimonial
                    </Link>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="border-y border-gray-100 bg-gray-50/60 text-left text-xs uppercase tracking-wide text-gray-500">
                            <tr>
                                <th className="px-6 py-3 font-medium">Customer</th>
                                <th className="px-6 py-3 font-medium">Testimonial</th>
                                <th className="px-6 py-3 font-medium">Rating</th>
                                <th className="px-6 py-3 font-medium">Order</th>
                                <th className="px-6 py-3 font-medium">Status</th>
                                <th className="px-6 py-3 font-medium text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {testimonials.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-6 py-8 text-center text-gray-400">
                                        No testimonials yet — add one to replace the default homepage reviews.
                                    </td>
                                </tr>
                            )}
                            {testimonials.map((testimonial) => (
                                <tr key={testimonial.id} className="hover:bg-gray-50/60">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            {testimonial.avatar ? (
                                                <img src={testimonial.avatar} alt={testimonial.name} className="h-10 w-10 shrink-0 rounded-full object-cover" />
                                            ) : (
                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-dark/10 text-sm font-semibold text-primary-dark">
                                                    {testimonial.name.trim().charAt(0).toUpperCase()}
                                                </div>
                                            )}
                                            <span className="font-medium text-gray-800">{testimonial.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 max-w-xs truncate text-gray-500">{testimonial.text}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-0.5">
                                            {[...Array(testimonial.rating)].map((_, i) => (
                                                <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                                            ))}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500">{testimonial.sort_order}</td>
                                    <td className="px-6 py-4">
                                        <span className={`rounded px-2 py-0.5 text-xs font-medium ${testimonial.is_active ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-100 text-gray-500'}`}>
                                            {testimonial.is_active ? 'Visible' : 'Hidden'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-end gap-2">
                                            <Link
                                                href={route('admin.testimonials.edit', testimonial.id)}
                                                title="Edit"
                                                className="rounded-lg bg-amber-50 p-2 text-amber-600 hover:bg-amber-100"
                                            >
                                                <Pencil className="h-4 w-4" />
                                            </Link>
                                            <button
                                                onClick={() => handleDelete(testimonial)}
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
