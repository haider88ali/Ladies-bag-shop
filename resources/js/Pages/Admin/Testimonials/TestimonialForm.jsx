import AdminLabel from '@/Components/Admin/AdminLabel';
import AdminInput from '@/Components/Admin/AdminInput';
import InputError from '@/Components/InputError';
import AdminButton from '@/Components/AdminButton';
import ImageDropzone from '@/Components/ImageDropzone';
import { Link } from '@inertiajs/react';
import { Star } from 'lucide-react';

function Card({ title, children }) {
    return (
        <div className="rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
            <div className="border-b border-gray-100 px-6 py-4">
                <h2 className="font-semibold text-gray-800">{title}</h2>
            </div>
            <div className="p-6">{children}</div>
        </div>
    );
}

export default function TestimonialForm({ data, setData, errors, processing, onSubmit, submitLabel }) {
    return (
        <form onSubmit={onSubmit} className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Live preview */}
            <div className="lg:col-span-1">
                <div className="sticky top-24 rounded-2xl bg-cream p-8 text-center shadow-sm ring-1 ring-black/5">
                    <div className="mb-4 flex justify-center">
                        {[...Array(data.rating || 5)].map((_, i) => (
                            <Star key={i} size={16} className="fill-primary-dark text-primary-dark" />
                        ))}
                    </div>
                    <p className="font-display text-lg italic leading-relaxed text-gray-800 mb-6">
                        "{data.text || 'Testimonial text will appear here.'}"
                    </p>
                    {data.avatar ? (
                        <img src={data.avatar} alt="" className="mx-auto mb-3 h-14 w-14 rounded-full object-cover ring-4 ring-white" />
                    ) : (
                        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-primary-dark/10 text-lg font-semibold text-primary-dark ring-4 ring-white">
                            {(data.name || '?').trim().charAt(0).toUpperCase()}
                        </div>
                    )}
                    <p className="font-semibold text-gray-900">{data.name || 'Customer Name'}</p>
                </div>
            </div>

            {/* Form fields */}
            <div className="space-y-6 lg:col-span-2">
                <Card title="Customer Photo (optional)">
                    <ImageDropzone
                        images={data.avatar ? [data.avatar] : []}
                        onChange={(images) => setData('avatar', images[images.length - 1] || '')}
                        uploadRoute="admin.testimonials.upload-image"
                    />
                    <p className="mt-2 text-xs text-gray-400">
                        If left empty, a circle with the customer's initial is shown instead.
                    </p>
                    <InputError message={errors.avatar} className="mt-2" />
                </Card>

                <Card title="Testimonial">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div>
                            <AdminLabel htmlFor="name" value="Customer Name" />
                            <AdminInput
                                id="name"
                                placeholder="e.g. Sarah M."
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                            />
                            <InputError message={errors.name} className="mt-2" />
                        </div>

                        <div>
                            <AdminLabel htmlFor="rating" value="Rating" />
                            <select
                                id="rating"
                                value={data.rating}
                                onChange={(e) => setData('rating', Number(e.target.value))}
                                className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:border-primary-dark focus:ring-1 focus:ring-primary-dark"
                            >
                                {[5, 4, 3, 2, 1].map((n) => (
                                    <option key={n} value={n}>{n} Star{n > 1 ? 's' : ''}</option>
                                ))}
                            </select>
                            <InputError message={errors.rating} className="mt-2" />
                        </div>

                        <div className="sm:col-span-2">
                            <AdminLabel htmlFor="text" value="Testimonial Text" />
                            <textarea
                                id="text"
                                rows={4}
                                placeholder="What did the customer say?"
                                value={data.text}
                                onChange={(e) => setData('text', e.target.value)}
                                className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:border-primary-dark focus:ring-1 focus:ring-primary-dark"
                            />
                            <InputError message={errors.text} className="mt-2" />
                        </div>

                        <div>
                            <AdminLabel htmlFor="sort_order" value="Order (lower shows first)" />
                            <AdminInput
                                id="sort_order"
                                type="number"
                                value={data.sort_order ?? 0}
                                onChange={(e) => setData('sort_order', e.target.value)}
                            />
                            <InputError message={errors.sort_order} className="mt-2" />
                        </div>

                        <div className="flex items-end">
                            <label className="flex items-center gap-2 text-sm text-gray-700">
                                <input
                                    type="checkbox"
                                    checked={data.is_active}
                                    onChange={(e) => setData('is_active', e.target.checked)}
                                    className="rounded border border-gray-300 text-orange-500 focus:ring-orange-500"
                                />
                                Show on homepage
                            </label>
                        </div>
                    </div>
                </Card>

                <div className="flex justify-end gap-3 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
                    <Link
                        href={route('admin.testimonials.index')}
                        className="rounded-lg bg-gray-100 px-5 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-200"
                    >
                        Cancel
                    </Link>
                    <AdminButton disabled={processing}>{submitLabel}</AdminButton>
                </div>
            </div>
        </form>
    );
}
