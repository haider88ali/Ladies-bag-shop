<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Expense;
use App\Models\Setting;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ExpenseController extends Controller
{
    public function index(Request $request)
    {
        $expenses = Expense::with('creator')
            ->when($request->search, fn ($q, $search) => $q->where('title', 'like', "%{$search}%")->orWhere('vendor', 'like', "%{$search}%"))
            ->when($request->category, fn ($q, $category) => $q->where('category', $category))
            ->latest('expense_date')
            ->latest('id')
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Admin/Expenses/Index', [
            'expenses' => $expenses,
            'filters' => $request->only('search', 'category'),
            'categories' => Expense::CATEGORIES,
            'totalThisMonth' => Expense::whereBetween('expense_date', [now()->startOfMonth(), now()->endOfMonth()])->sum('amount'),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Expenses/Create', [
            'categories' => Expense::CATEGORIES,
        ]);
    }

    public function store(Request $request)
    {
        $data = $this->validateExpense($request);
        $data['created_by'] = $request->user()->id;

        Expense::create($data);

        return redirect()->route('admin.expenses.index')->with('success', 'Expense added.');
    }

    public function edit(Expense $expense)
    {
        return Inertia::render('Admin/Expenses/Edit', [
            'expense' => $expense,
            'categories' => Expense::CATEGORIES,
        ]);
    }

    public function update(Request $request, Expense $expense)
    {
        $expense->update($this->validateExpense($request));

        return redirect()->route('admin.expenses.index')->with('success', 'Expense updated.');
    }

    public function destroy(Expense $expense)
    {
        $expense->delete();

        return back()->with('success', 'Expense deleted.');
    }

    public function download(Request $request)
    {
        $expenses = Expense::when($request->search, fn ($q, $search) => $q->where('title', 'like', "%{$search}%")->orWhere('vendor', 'like', "%{$search}%"))
            ->when($request->category, fn ($q, $category) => $q->where('category', $category))
            ->orderBy('expense_date')
            ->orderBy('id')
            ->get();

        $pdf = Pdf::loadView('expenses.pdf', [
            'expenses' => $expenses,
            'total' => $expenses->sum('amount'),
            'storeName' => Setting::get('store_name', 'ZENUXRY'),
            'category' => $request->category,
            'generatedAt' => now(),
        ])->setPaper('a4');

        return $pdf->download('expenses-'.now()->format('Y-m-d').'.pdf');
    }

    public function uploadImage(Request $request)
    {
        $request->validate([
            'image' => 'required|image|max:5120',
        ]);

        $path = $request->file('image')->store('expenses', 'public');

        return response()->json(['url' => Storage::url($path)]);
    }

    private function validateExpense(Request $request): array
    {
        return $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'required|string|max:50',
            'amount' => 'required|numeric|min:0',
            'expense_date' => 'required|date',
            'vendor' => 'nullable|string|max:255',
            'notes' => 'nullable|string',
            'images' => 'nullable|array',
            'images.*' => 'string',
        ]);
    }
}
