<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Categoria;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categorias = [
            ['nombre' => 'Bebidas', 'descripcion' => 'Refrescos, jugos y aguas'],
            ['nombre' => 'Platos Fuertes', 'descripcion' => 'Almuerzos y cenas principales'],
            ['nombre' => 'Entradas', 'descripcion' => 'Aperitivos'],
            ['nombre' => 'Postres', 'descripcion' => 'Dulces y pasteles'],
        ];

        foreach ($categorias as $c) {
            Categoria::create($c);
        }
    }
}
