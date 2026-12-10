import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Trash2, Plus, Image as ImageIcon } from 'lucide-react';

export default function Index({ posts }) {
    function handleDelete(post) {
        if (confirm('Delete this photo? This cannot be undone.')) {
            router.delete(route('admin.instagram-posts.destroy', post.id), { preserveScroll: true });
        }
    }

    return (
        <AdminLayout header="Instagram Feed">
            <Head title="Admin - Instagram Feed" />

            <div className="rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
                <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-800">"@zenuxry" Photo Grid</h2>
                        <p className="mt-1 text-sm text-gray-400">These appear in the "Follow Us" section near the bottom of the homepage.</p>
                    </div>

                    <Link
                        href={route('admin.instagram-posts.create')}
                        className="flex items-center gap-1.5 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-orange-600"
                    >
                        <Plus className="h-4 w-4" />
                        Add Photo
                    </Link>
                </div>

                <div className="grid grid-cols-2 gap-4 px-6 pb-6 sm:grid-cols-3 lg:grid-cols-6">
                    {posts.length === 0 && (
                        <p className="col-span-full py-8 text-center text-gray-400">
                            No photos yet — add some to replace the default stock photos.
                        </p>
                    )}
                    {posts.map((post) => (
                        <div key={post.id} className="group relative aspect-square overflow-hidden rounded-lg bg-gray-100 ring-1 ring-black/5">
                            {post.image ? (
                                <img src={post.image} alt="" className="h-full w-full object-cover" />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center">
                                    <ImageIcon className="h-6 w-6 text-gray-300" />
                                </div>
                            )}
                            <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/40 opacity-0 transition group-hover:opacity-100">
                                <Link
                                    href={route('admin.instagram-posts.edit', post.id)}
                                    title="Edit"
                                    className="rounded-lg bg-white/90 p-2 text-amber-600 hover:bg-white"
                                >
                                    <Pencil className="h-4 w-4" />
                                </Link>
                                <button
                                    onClick={() => handleDelete(post)}
                                    title="Delete"
                                    className="rounded-lg bg-white/90 p-2 text-red-600 hover:bg-white"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            </div>
                            {!post.is_active && (
                                <span className="absolute left-1.5 top-1.5 rounded bg-gray-900/70 px-1.5 py-0.5 text-[10px] font-medium text-white">
                                    Hidden
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </AdminLayout>
    );
}
