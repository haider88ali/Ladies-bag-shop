import AdminLayout from '@/Layouts/AdminLayout';
import AdminInput from '@/Components/Admin/AdminInput';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { Search, ShieldCheck, ShieldOff } from 'lucide-react';

export default function Index({ users, filters }) {
    const { data, setData, get } = useForm({ search: filters.search || '' });
    const currentUserId = usePage().props.auth.user.id;

    function handleSearch(e) {
        e.preventDefault();
        get(route('admin.users.index'), { preserveState: true });
    }

    function toggleAdmin(user) {
        router.patch(route('admin.users.toggle-admin', user.id), {}, { preserveScroll: true });
    }

    return (
        <AdminLayout header="Users">
            <Head title="Admin - Users" />

            <div className="rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
                <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
                    <h2 className="text-lg font-semibold text-gray-800">
                        All Users List
                    </h2>

                    <form onSubmit={handleSearch} className="relative">
                        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                        <AdminInput
                            type="text"
                            value={data.search}
                            onChange={(e) => setData('search', e.target.value)}
                            placeholder="Search name or email..."
                            className="w-64 pl-9"
                        />
                    </form>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="border-y border-gray-100 bg-gray-50/60 text-left text-xs uppercase tracking-wide text-gray-500">
                            <tr>
                                <th className="px-6 py-3 font-medium">Name</th>
                                <th className="px-6 py-3 font-medium">Email</th>
                                <th className="px-6 py-3 font-medium">Orders</th>
                                <th className="px-6 py-3 font-medium">Role</th>
                                <th className="px-6 py-3 font-medium">Joined</th>
                                <th className="px-6 py-3 font-medium text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {users.data.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-6 py-8 text-center text-gray-400">
                                        No users found.
                                    </td>
                                </tr>
                            )}
                            {users.data.map((user) => (
                                <tr key={user.id} className="hover:bg-gray-50/60">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-100 text-sm font-semibold text-orange-600">
                                                {user.name?.charAt(0).toUpperCase()}
                                            </div>
                                            <span className="font-medium text-gray-800">
                                                {user.name}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500">
                                        {user.email}
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">{user.orders_count}</td>
                                    <td className="px-6 py-4">
                                        <span
                                            className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                                                user.is_admin
                                                    ? 'bg-indigo-50 text-indigo-700'
                                                    : 'bg-gray-100 text-gray-600'
                                            }`}
                                        >
                                            {user.is_admin ? 'Admin' : 'Customer'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500">
                                        {new Date(user.created_at).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex justify-end">
                                            {user.id !== currentUserId && (
                                                <button
                                                    onClick={() => toggleAdmin(user)}
                                                    title={user.is_admin ? 'Revoke Admin' : 'Make Admin'}
                                                    className={`rounded-lg p-2 ${
                                                        user.is_admin
                                                            ? 'bg-red-50 text-red-600 hover:bg-red-100'
                                                            : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
                                                    }`}
                                                >
                                                    {user.is_admin ? (
                                                        <ShieldOff className="h-4 w-4" />
                                                    ) : (
                                                        <ShieldCheck className="h-4 w-4" />
                                                    )}
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {users.links && users.data.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1">
                    {users.links.map((link, i) => (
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
