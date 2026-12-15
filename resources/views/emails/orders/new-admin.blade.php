<x-mail::message>
# New order received

Order **{{ $order->order_number }}** has just been placed.

**Customer:** {{ $customerName }}
**Email:** {{ $customerEmail }}
**Phone:** {{ $order->phone }}

<x-mail::table>
| Item | Qty | Price |
| :--- | :-: | ----: |
@foreach ($order->items as $item)
| {{ $item->product->name }}@if($item->selected_color) ({{ $item->selected_color }}) @endif | {{ $item->quantity }} | {{ $currencySymbol }} {{ number_format($item->price * $item->quantity) }} |
@endforeach
</x-mail::table>

**Total: {{ $currencySymbol }} {{ number_format($order->total) }}**

Ship to:
{{ $order->shipping_address }}, {{ $order->city }}

Payment: {{ $order->payment_method === 'cod' ? 'Cash on Delivery' : ucfirst($order->payment_method) }} ({{ $order->payment_status ?? 'pending' }})

<x-mail::button :url="$adminUrl">
Open in admin
</x-mail::button>
</x-mail::message>
