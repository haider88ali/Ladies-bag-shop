import AdminLabel from '@/Components/Admin/AdminLabel';
import AdminInput from '@/Components/Admin/AdminInput';
import InputError from '@/Components/InputError';
import AdminButton from '@/Components/AdminButton';
import ImageDropzone from '@/Components/ImageDropzone';
import { Link } from '@inertiajs/react';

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

export default function PostForm({ data, setData, errors, processing, onSubmit, submitLabel }) {
    return (
        <form onSubmit={onSubmit} className="mx-auto max-w-2xl space-y-6">
            <Card title="Photo">
                <ImageDropzone
                    images={data.image ? [data.image] : []}
                    onChange={(images) => setData('image', images[images.length - 1] || '')}
                    uploadRoute="admin.instagram-posts.upload-image"
                />
                <InputError message={errors.image} className="mt-2" />
            </Card>

            <Card title="Details">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                        <AdminLabel htmlFor="href" value="Link (e.g. the real Instagram post URL)" />
                        <AdminInput
                            id="href"
                            placeholder="https://instagram.com/p/..."
                            value={data.href || ''}
                            onChange={(e) => setData('href', e.target.value)}
                        />
                        <InputError message={errors.href} className="mt-2" />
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
                    href={route('admin.instagram-posts.index')}
                    className="rounded-lg bg-gray-100 px-5 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-200"
                >
                    Cancel
                </Link>
                <AdminButton disabled={processing}>{submitLabel}</AdminButton>
            </div>
        </form>
    );
}
