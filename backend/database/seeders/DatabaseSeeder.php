<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    // Demo accounts for local development only
    public function run(): void
    {
        foreach (['customer', 'officer'] as $role) {
            $user = User::firstOrNew(['email' => "$role@example.com"]);
            $user->name = 'Demo ' . ucfirst($role);
            $user->password = 'password';
            $user->role = $role;
            $user->save();
        }
    }
}
