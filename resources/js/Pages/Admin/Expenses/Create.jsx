import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import ExpenseForm from './ExpenseForm';

export default function Create({ categories }) {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        category: categories[0] || 'Other',
        amount: '',
        expense_date: new Date().toISOString().slice(0, 10),
        vendor: '',
        notes: '',
        images: [],
    });

    function submit(e) {
        e.preventDefault();
        post(route('admin.expenses.store'));
    }

    return (
        <AdminLayout header="Add Expense">
            <Head title="Admin - Add Expense" />
            <ExpenseForm
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                onSubmit={submit}
                submitLabel="Save Expense"
                categories={categories}
            />
        </AdminLayout>
    );
}
