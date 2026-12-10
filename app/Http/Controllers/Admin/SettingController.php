<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SettingController extends Controller
{
    public const DEFAULTS = [
        'store_name' => 'ZENUXRY',
        'promo_text' => 'Free Shipping on Orders Over Pkr 10,000',
        'currency_symbol' => 'Pkr',
        'free_shipping_threshold' => '10000',
        'shipping_fee' => '250',
        'whatsapp_number' => '',
        'meta_description' => 'Shop premium women\'s handbags, totes, crossbody and shoulder bags at ZENUXRY. Fast delivery and Cash on Delivery across Pakistan.',
        'meta_keywords' => 'ladies bags, women handbags, handbags Pakistan, tote bags, crossbody bags, shoulder bags, mini bags, saddle bags, online bags shop Pakistan, buy bags online',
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
            'meta_description' => 'nullable|string|max:300',
            'meta_keywords' => 'nullable|string|max:500',
        ]);

        foreach ($data as $key => $value) {
            Setting::set($key, $value);
        }

        return back()->with('success', 'Settings updated.');
    }
}
