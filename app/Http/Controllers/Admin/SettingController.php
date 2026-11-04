<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SettingController extends Controller
{
    public const DEFAULTS = [
        'store_name' => 'LUXE',
        'promo_text' => 'Free Shipping on Orders Over $150 | Use Code: LUXE20',
        'currency_symbol' => '$',
        'free_shipping_threshold' => '150',
        'shipping_fee' => '15',
        'whatsapp_number' => '',
    ];

    public function edit()
    {
        $settings = Setting::allAsMap();

        return Inertia::render('Admin/Settings/Edit', [
            'settings' => array_merge(self::DEFAULTS, $settings->toArray()),
        ]);
    }

    public function update(Request $request)
    {
        $data = $request->validate([
            'store_name' => 'required|string|max:100',
            'promo_text' => 'nullable|string|max:255',
            'currency_symbol' => 'required|string|max:5',
            'free_shipping_threshold' => 'required|numeric|min:0',
            'shipping_fee' => 'required|numeric|min:0',
            'whatsapp_number' => 'nullable|string|max:20',
        ]);

        foreach ($data as $key => $value) {
            Setting::set($key, $value);
        }

        return back()->with('success', 'Settings updated.');
    }
}
