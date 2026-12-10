<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    /**
     * Creates (or promotes) the single store admin account. Safe to re-run:
     * it only ever sets is_admin on this one email, never on other users.
     */
    public function run(): void
    {
        $user = User::where('email', 'zenuxrycollection@gmail.com')->first();

        if ($user) {
            // Already exists — just make sure it's flagged admin, never touch its password.
            $user->update(['is_admin' => true]);

            return;
        }

        User::create([
            'name' => 'Zenuxry Admin',
            'email' => 'zenuxrycollection@gmail.com',
            'password' => Hash::make('password'),
            'is_admin' => true,
        ]);
    }
}
