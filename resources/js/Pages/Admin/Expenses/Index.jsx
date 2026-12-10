import AdminLayout from '@/Layouts/AdminLayout';
import AdminInput from '@/Components/Admin/AdminInput';
import AdminSelect from '@/Components/Admin/AdminSelect';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { useMoney } from '../../../utils/money';
import { Pencil, Trash2, Plus, Search, Receipt, Download } from 'lucide-react';

export default function Index({ expenses, filters, categories, totalThisMonth }) {
    const money = useMoney();
    const { data, setData, get } = useForm({ search: filters.search || '', category: filters.category || '' });

    function handleFilter(e) {
        e?.preventDefault();
        get(route('admin.expenses.index'), { preserveState: true });
    }

    function handleDelete(expense) {
        if (confirm(`Delete expense "${expense.title}"? This cannot be undone.`)) {
            router.delete(route('admin.expenses.destroy', expense.id), { preserveScroll: true });
        }
    }

    return (
        <AdminLayout header="Expenses">
            <Head title="Admin - Expenses" />

            <div className="mb-6 flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-3 rounded-2xl bg-white px-6 py-4 shadow-sm ring-1 ring-black/5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-orange-500">
                        <Receipt className="h-5 w-5" />
                    </span>
                    <div>
                        <p className="text-xs uppercase tracking-wide text-gray-400">This Month</p>
                        <p className="text-lg font-semibold text-gray-800">{money(totalThisMonth)}</p>
                    </div>
                </div>
            </div>

            <div className="rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
                <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
                    <h2 className="text-lg font-semibold text-gray-800">All Expenses</h2>

                    <div className="flex items-center gap-3">
                        <form onSubmit={handleFilter} className="relative">
                            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                            <AdminInput
                                type="text"
                                value={data.search}
                                onChange={(e) => setData('search', e.target.value)}
                                placeholder="Search title or vendor..."
                                className="w-56 pl-9"
                            />
                        </form>

                        <AdminSelect
                            value={data.category}
                            onChange={(e) => {
                                setData('category', e.target.value);
                                router.get(route('admin.expenses.index'), { search: data.search, category: e.target.value }, { preserveState: true });
                            }}
                            wrapperClassName="w-44"
                        >
                            <option value="">All Categories</option>
                            {categories.map((cat) => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </AdminSelect>

                        <a
                            href={route('admin.expenses.download', { search: data.search, category: data.category })}
                            className="flex items-center gap-1.5 rounded-lg bg-gray-100 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-200"
                        >
                            <Download className="h-4 w-4" />
                            Download PDF
                        </a>

                        <Link
                            href={route('admin.expenses.create')}
                            className="flex items-center gap-1.5 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-orange-600"
                        >
                            <Plus className="h-4 w-4" />
                            Add Expense
                        </Link>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="border-y border-gray-100 bg-gray-50/60 text-left text-xs uppercase tracking-wide text-gray-500">
                            <tr>
                                <th className="px-6 py-3 font-medium">Expense</th>
                                <th className="px-6 py-3 font-medium">Category</th>
                                <th className="px-6 py-3 font-medium">Vendor</th>
                                <th className="px-6 py-3 font-medium">Date</th>
                                <th className="px-6 py-3 font-medium">Amount</th>
                                <th className="px-6 py-3 font-medium text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {expenses.data.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-6 py-8 text-center text-gray-400">
                                        No expenses recorded yet.
                                    </td>
                                </tr>
                            )}
                            {expenses.data.map((expense) => (
                                <tr key={expense.id} className="hover:bg-gray-50/60">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gray-100">
                                                {expense.images?.[0] ? (
                                                    <img src={expense.images[0]} alt={expense.title} className="h-full w-full object-cover" />
                                                ) : (
                                                    <Receipt className="h-4 w-4 text-gray-300" />
                                                )}
                                            </div>
                                            <span className="font-medium text-gray-800">{expense.title}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="rounded bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">{expense.category}</span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500">{expense.vendor || '—'}</td>
                                    <td className="px-6 py-4 text-gray-500">{expense.expense_date}</td>
                                    <td className="px-6 py-4 font-semibold text-gray-800">{money(expense.amount)}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-end gap-2">
                                            <Link
                                                href={route('admin.expenses.edit', expense.id)}
                                                title="Edit"
                                                className="rounded-lg bg-amber-50 p-2 text-amber-600 hover:bg-amber-100"
                                            >
                                                <Pencil className="h-4 w-4" />
                                            </Link>
                                            <button
                                                onClick={() => handleDelete(expense)}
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

            {expenses.links && expenses.data.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1">
                    {expenses.links.map((link, i) => (
                        <Link
                            key={i}
                            href={link.url || '#'}
                            preserveScroll
                            dangerouslySetInnerHTML={{ __html: link.label }}
                            className={`rounded px-3 py-1 text-sm ${
                                link.active ? 'bg-orange-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'
                            } ${!link.url && 'pointer-events-none text-gray-300'}`}
                        />
                    ))}
                </div>
            )}
        </AdminLayout>
    );
}
