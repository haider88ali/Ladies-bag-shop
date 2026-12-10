import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import ExpenseForm from './ExpenseForm';

export default function Edit({ expense, categories }) {
    const { data, setData, put, processing, errors } = useForm({
        title: expense.title,
        category: expense.category,
        amount: expense.amount,
        expense_date: expense.expense_date,
        vendor: expense.vendor || '',
        notes: expense.notes || '',
        images: expense.images || [],
    });

    function submit(e) {
        e.preventDefault();
        put(route('admin.expenses.update', expense.id));
    }

    return (
        <AdminLayout header="Edit Expense">
            <Head title="Admin - Edit Expense" />
            <ExpenseForm
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                onSubmit={submit}
                submitLabel="Update Expense"
                categories={categories}
            />
        </AdminLayout>
    );
}
