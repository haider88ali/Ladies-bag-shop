<?php

namespace App\Support;

use App\Models\Setting;

class Shipping
{
    /** Delivery inside Lahore is free; any other city pays the flat fee (default Pkr 200). */
    public static function fee(?string $city): float
    {
        return self::isLahore($city) ? 0.0 : (float) Setting::get('shipping_fee', 200);
    }

    public static function isLahore(?string $city): bool
    {
        return str_contains(mb_strtolower(trim((string) $city)), 'lahore');
    }
}
