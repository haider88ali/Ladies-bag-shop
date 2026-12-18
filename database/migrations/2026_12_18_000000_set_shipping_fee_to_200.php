<?php

use App\Models\Setting;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    public function up(): void
    {
        // Free delivery in Lahore; a flat Pkr 200 for any other city.
        Setting::set('shipping_fee', '200');
    }

    public function down(): void
    {
        Setting::set('shipping_fee', '250');
    }
};
