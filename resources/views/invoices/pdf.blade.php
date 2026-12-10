<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Invoice {{ $order->order_number }}</title>
    <style>
        body { font-family: Helvetica, Arial, sans-serif; font-size: 12px; color: #1f2937; margin: 0; padding: 40px; }
        .header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 30px; }
        .store-name { font-size: 22px; font-weight: bold; color: #111827; }
        .invoice-title { text-align: right; }
        .invoice-title h1 { font-size: 20px; margin: 0 0 4px; color: #111827; }
        .muted { color: #6b7280; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; }
        .meta-table td { padding: 3px 0; vertical-align: top; }
        .items-table { margin-top: 30px; }
        .items-table th { text-align: left; border-bottom: 2px solid #e5e7eb; padding: 8px 6px; font-size: 11px; text-transform: uppercase; color: #6b7280; }
        .items-table td { padding: 8px 6px; border-bottom: 1px solid #f3f4f6; }
        .text-right { text-align: right; }
        .totals { width: 260px; margin-left: auto; margin-top: 20px; }
        .totals td { padding: 4px 6px; }
        .totals .grand { font-size: 14px; font-weight: bold; border-top: 2px solid #e5e7eb; padding-top: 8px; }
        .badge { display: inline-block; padding: 3px 10px; border-radius: 12px; font-size: 10px; text-transform: uppercase; font-weight: bold; }
        .badge-paid { background: #d1fae5; color: #065f46; }
        .badge-pending { background: #fef3c7; color: #92400e; }
        .badge-failed { background: #fee2e2; color: #991b1b; }
        .badge-refunded { background: #e5e7eb; color: #374151; }
        .footer { margin-top: 50px; text-align: center; color: #9ca3af; font-size: 10px; }
    </style>
</head>
<body>
    <div class="header">
        <div>
            <div class="store-name">{{ $store['store_name'] }}</div>
            <div class="muted">Invoice</div>
        </div>
        <div class="invoice-title">
            <h1>#{{ $order->order_number }}</h1>
            <div class="muted">{{ $order->created_at->format('F j, Y') }}</div>
            <span class="badge badge-{{ $order->payment_status }}">{{ $order->payment_status }}</span>
        </div>
    </div>

    <table class="meta-table">
        <tr>
            <td width="50%">
                <div class="muted">Billed To</div>
                <strong>{{ $order->user->name ?? 'Guest' }}</strong><br>
                {{ $order->user->email ?? $order->email }}<br>
                {{ $order->shipping_address }}<br>
                {{ $order->city }}<br>
                {{ $order->phone }}
            </td>
            <td width="50%">
                <div class="muted">Payment</div>
                Method: {{ ucfirst($order->payment_method) }}<br>
                Status: {{ ucfirst($order->status) }}<br>
                @if($order->payment_id)
                    Reference: {{ $order->payment_id }}<br>
                @endif
            </td>
        </tr>
    </table>

    <table class="items-table">
        <thead>
            <tr>
                <th>Item</th>
                <th>Color</th>
                <th class="text-right">Qty</th>
                <th class="text-right">Price</th>
                <th class="text-right">Subtotal</th>
            </tr>
        </thead>
        <tbody>
            @foreach($order->items as $item)
                <tr>
                    <td>{{ $item->product->name ?? 'Product' }}</td>
                    <td class="muted">{{ $item->selected_color ?: '—' }}</td>
                    <td class="text-right">{{ $item->quantity }}</td>
                    <td class="text-right">{{ $store['currency_symbol'] }} {{ number_format($item->price) }}</td>
                    <td class="text-right">{{ $store['currency_symbol'] }} {{ number_format($item->price * $item->quantity) }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>

    <table class="totals">
        <tr>
            <td>Subtotal</td>
            <td class="text-right">
                {{ $store['currency_symbol'] }} {{ number_format($order->items->sum(fn($i) => $i->price * $i->quantity)) }}
            </td>
        </tr>
        <tr>
            <td>Shipping</td>
            <td class="text-right">
                {{ $store['currency_symbol'] }} {{ number_format($order->total - $order->items->sum(fn($i) => $i->price * $i->quantity)) }}
            </td>
        </tr>
        <tr class="grand">
            <td>Total</td>
            <td class="text-right">{{ $store['currency_symbol'] }} {{ number_format($order->total) }}</td>
        </tr>
    </table>

    <div class="footer">
        Thank you for shopping with {{ $store['store_name'] }}.
    </div>
</body>
</html>
