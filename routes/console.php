<?php

use Illuminate\Foundation\Inspiring;
use App\Services\WhatsAppAi;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

// WhatsApp AI Manager: pull orders taken on WhatsApp, then send the full catalogue and stock.
Artisan::command('whatsapp:sync', function (WhatsAppAi $whatsApp) {
    if (! $whatsApp->enabled()) {
        return $this->warn('Set WHATSAPP_AI_URL and WHATSAPP_AI_KEY in .env first.');
    }

    // Orders first, so their stock is taken here before the catalogue goes back.
    [$imported, $updated] = $whatsApp->pullOrders();
    $this->info("WhatsApp orders: {$imported} new, {$updated} updated.");
    $this->info('Products sent: '.$whatsApp->pushAllProducts().'.');
})->purpose('Sync products and orders with the WhatsApp AI Manager');

Schedule::command('whatsapp:sync')->everyFiveMinutes()->withoutOverlapping();
