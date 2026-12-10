import AdminLabel from '@/Components/Admin/AdminLabel';
import AdminInput from '@/Components/Admin/AdminInput';
import AdminSelect from '@/Components/Admin/AdminSelect';
import AdminTextarea from '@/Components/Admin/AdminTextarea';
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

export default function ExpenseForm({ data, setData, errors, processing, onSubmit, submitLabel, categories = [] }) {
    return (
        <form onSubmit={onSubmit} className="mx-auto max-w-2xl space-y-6">
            <Card title="Bill / Receipt Photo">
                <ImageDropzone
                    images={data.images || []}
                    onChange={(images) => setData('images', images)}
                    uploadRoute="admin.expenses.upload-image"
                />
                <InputError message={errors.images} className="mt-2" />
            </Card>

            <Card title="Expense Details">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                        <AdminLabel htmlFor="title" value="Title" />
                        <AdminInput
                            id="title"
                            placeholder="e.g. Leather purchase from Tariq Traders"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                        />
                        <InputError message={errors.title} className="mt-2" />
                    </div>

                    <div>
                        <AdminLabel htmlFor="category" value="Category" />
                        <AdminSelect
                            id="category"
                            value={data.category}
                            onChange={(e) => setData('category', e.target.value)}
                        >
                            {categories.map((cat) => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </AdminSelect>
                        <InputError message={errors.category} className="mt-2" />
                    </div>

                    <div>
                        <AdminLabel htmlFor="amount" value="Amount (Pkr)" />
                        <AdminInput
                            id="amount"
                            type="number"
                            step="0.01"
                            min="0"
                            placeholder="0.00"
                            value={data.amount}
                            onChange={(e) => setData('amount', e.target.value)}
                        />
                        <InputError message={errors.amount} className="mt-2" />
                    </div>

                    <div>
                        <AdminLabel htmlFor="expense_date" value="Date" />
                        <AdminInput
                            id="expense_date"
                            type="date"
                            value={data.expense_date}
                            onChange={(e) => setData('expense_date', e.target.value)}
                        />
                        <InputError message={errors.expense_date} className="mt-2" />
                    </div>

                    <div>
                        <AdminLabel htmlFor="vendor" value="Vendor / Paid To" />
                        <AdminInput
                            id="vendor"
                            placeholder="e.g. Tariq Traders"
                            value={data.vendor}
                            onChange={(e) => setData('vendor', e.target.value)}
                        />
                        <InputError message={errors.vendor} className="mt-2" />
                    </div>
                </div>

                <div className="mt-6">
                    <AdminLabel htmlFor="notes" value="Notes" />
                    <AdminTextarea
                        id="notes"
                        rows={4}
                        placeholder="Any extra detail about this expense"
                        value={data.notes}
                        onChange={(e) => setData('notes', e.target.value)}
                    />
                    <InputError message={errors.notes} className="mt-2" />
                </div>
            </Card>

            <div className="flex gap-3">
                <AdminButton disabled={processing}>{submitLabel}</AdminButton>
                <Link
                    href={route('admin.expenses.index')}
                    className="flex items-center justify-center rounded-lg bg-gray-100 px-5 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-200"
                >
                    Cancel
                </Link>
            </div>
        </form>
    );
}
