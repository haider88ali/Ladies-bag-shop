<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Expense Report</title>
    <style>
        body { font-family: Helvetica, Arial, sans-serif; font-size: 12px; color: #1f2937; margin: 0; padding: 40px; }
        .header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 30px; }
        .store-name { font-size: 22px; font-weight: bold; color: #111827; }
        .report-title { text-align: right; }
        .report-title h1 { font-size: 20px; margin: 0 0 4px; color: #111827; }
        .muted { color: #6b7280; }
        table.items-table { width: 100%; border-collapse: collapse; margin-top: 10px; }
        .items-table th { text-align: left; border-bottom: 2px solid #e5e7eb; padding: 8px 6px; font-size: 10px; text-transform: uppercase; color: #6b7280; }
        .items-table td { padding: 7px 6px; border-bottom: 1px solid #f3f4f6; font-size: 11px; }
        .text-right { text-align: right; }
        .badge { display: inline-block; padding: 2px 8px; border-radius: 10px; font-size: 9px; background: #f3f4f6; color: #374151; }
        .totals { width: 260px; margin-left: auto; margin-top: 16px; }
        .totals td { padding: 4px 6px; }
        .totals .grand { font-size: 14px; font-weight: bold; border-top: 2px solid #e5e7eb; padding-top: 8px; }
        .footer { margin-top: 50px; text-align: center; color: #9ca3af; font-size: 10px; }
    </style>
</head>
<body>
    <div class="header">
        <div>
            <div class="store-name">{{ $storeName }}</div>
            <div class="muted">Expense Report</div>
        </div>
        <div class="report-title">
            <h1>{{ $category ?: 'All Categories' }}</h1>
            <div class="muted">Generated {{ $generatedAt->format('F j, Y g:i A') }}</div>
            <div class="muted">{{ $expenses->count() }} {{ $expenses->count() === 1 ? 'expense' : 'expenses' }}</div>
        </div>
    </div>

    <table class="items-table">
        <thead>
            <tr>
                <th>Date</th>
                <th>Title</th>
                <th>Category</th>
                <th>Vendor</th>
                <th class="text-right">Amount</th>
            </tr>
        </thead>
        <tbody>
            @forelse ($expenses as $expense)
                <tr>
                    <td>{{ $expense->expense_date->format('M j, Y') }}</td>
                    <td>{{ $expense->title }}</td>
                    <td><span class="badge">{{ $expense->category }}</span></td>
                    <td>{{ $expense->vendor ?: '—' }}</td>
                    <td class="text-right">{{ number_format($expense->amount, 2) }}</td>
                </tr>
            @empty
                <tr>
                    <td colspan="5" class="muted" style="text-align:center; padding: 20px 0;">No expenses found for this filter.</td>
                </tr>
            @endforelse
        </tbody>
    </table>

    <table class="totals">
        <tr class="grand">
            <td>Total</td>
            <td class="text-right">Pkr {{ number_format($total, 2) }}</td>
        </tr>
    </table>

    <div class="footer">{{ $storeName }} — Internal Expense Report</div>
</body>
</html>
