<x-mail::message>
# Thanks for your order!

Hi {{ $order->user->name ?? 'there' }}, we've received your order **{{ $order->order_number }}** and it's being prepared.

<x-mail::table>
| Item | Qty | Price |
| :--- | :-: | ----: |
@foreach ($order->items as $item)
| {{ $item->product->name }}@if($item->selected_color) ({{ $item->selected_color }}) @endif | {{ $item->quantity }} | {{ $currencySymbol }} {{ number_format($item->price * $item->quantity) }} |
@endforeach
</x-mail::table>

**Total: {{ $currencySymbol }} {{ number_format($order->total) }}**

Shipping to:
{{ $order->shipping_address }}, {{ $order->city }}
{{ $order->phone }}

Payment method: {{ $order->payment_method === 'cod' ? 'Cash on Delivery' : ucfirst($order->payment_method) }}

<x-mail::button :url="$orderUrl">
View Order
</x-mail::button>

Thanks for shopping with {{ $storeName }}!
</x-mail::message>
