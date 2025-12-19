<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\OrderController;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [\App\Http\Controllers\DashboardController::class, 'index'])->name('dashboard');

    // Rutas para Productos
    Route::resource('products', ProductController::class);

    // Rutas para Pedidos
    Route::resource('orders', OrderController::class);

    // Rutas para Clientes
    // Rutas para Clientes
    Route::resource('clients', \App\Http\Controllers\ClientController::class);

    // Rutas para Usuarios
    Route::resource('users', \App\Http\Controllers\UserController::class);

    // Rutas para Roles
    Route::resource('roles', \App\Http\Controllers\RoleController::class);

    // Rutas para Categorías
    Route::resource('categories', \App\Http\Controllers\CategoriaController::class)->parameters(['categories' => 'category']);

    // Rutas para Mesas
    Route::resource('mesas', \App\Http\Controllers\MesaController::class);
});

require __DIR__.'/settings.php';
