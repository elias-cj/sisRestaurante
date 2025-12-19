<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Role;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $role = Role::where('nombre', 'superadmin')->first();

        User::create([
            'nombre' => 'Super Admin',
            'email' => 'admin@admin.com',
            'password' => Hash::make('password'),
            'rol_id' => $role->id,
            'telefono' => '1234567890',
            'estado' => true,
        ]);
    }
}
