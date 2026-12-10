<?php

namespace App\Http\Middleware;

use App\Http\Controllers\Admin\SettingController;
use App\Models\CartItem;
use App\Models\Setting;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user()?->only(['id', 'name', 'email', 'is_admin']),
            ],
            'cartCount' => fn () => $request->user()
                ? CartItem::where('user_id', $request->user()->id)->sum('quantity')
                : CartItem::where('session_id', $request->attributes->get('cart_token'))->sum('quantity'),
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
            ],
            'settings' => fn () => array_merge(
                SettingController::DEFAULTS,
                Setting::allAsMap()->toArray()
            ),
        ];
    }
}
