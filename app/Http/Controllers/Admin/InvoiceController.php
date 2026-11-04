<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Setting;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Inertia\Inertia;

class InvoiceController extends Controller
{
    public function index(Request $request)
    {
        $orders = Order::with('user')
            ->when($request->search, fn ($q, $search) => $q->where('order_number', 'like', "%{$search}%"))
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Admin/Invoices/Index', [
            'orders' => $orders,
            'filters' => $request->only('search'),
        ]);
    }

    public function show(Order $order)
    {
        $order->load('items.product', 'user');

        return Inertia::render('Admin/Invoices/Show', [
            'order' => $order,
            'store' => $this->storeDetails(),
        ]);
    }

    public function download(Order $order)
    {
        $order->load('items.product', 'user');

        $pdf = Pdf::loadView('invoices.pdf', [
            'order' => $order,
            'store' => $this->storeDetails(),
        ])->setPaper('a4');

        return $pdf->download("invoice-{$order->order_number}.pdf");
    }

    private function storeDetails(): array
    {
        return array_merge(
            SettingController::DEFAULTS,
            Setting::allAsMap()->toArray()
        );
    }
}
