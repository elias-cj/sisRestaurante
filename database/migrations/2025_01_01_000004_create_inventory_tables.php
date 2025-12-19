<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('proveedores', function (Blueprint $table) {
            $table->id();
            $table->string('nombre', 100);
            $table->string('email', 100)->nullable();
            $table->string('telefono', 20)->nullable();
            $table->string('direccion', 255)->nullable();
            $table->timestamps();
        });

        Schema::create('almacenes', function (Blueprint $table) {
            $table->id();
            $table->string('nombre', 50);
            $table->string('ubicacion', 255)->nullable();
        });

        Schema::create('inventario', function (Blueprint $table) {
            $table->id();
            $table->foreignId('ingrediente_id')->constrained('ingredientes');
            $table->foreignId('almacen_id')->constrained('almacenes');
            $table->foreignId('proveedor_id')->nullable()->constrained('proveedores');
            $table->decimal('cantidad', 10, 2);
            $table->foreignId('unidad_id')->nullable()->constrained('unidad_medida');
            $table->decimal('costo_unitario', 10, 2)->nullable();
            $table->timestamp('fecha_actualizacion')->useCurrent();
        });

        Schema::create('compras', function (Blueprint $table) {
            $table->id();
            $table->foreignId('proveedor_id')->constrained('proveedores');
            $table->timestamp('fecha')->useCurrent();
            $table->decimal('total', 10, 2);
            $table->enum('estado', ['pendiente', 'recibido', 'cancelado'])->default('pendiente');
            $table->timestamps();
        });

        Schema::create('compra_detalle', function (Blueprint $table) {
            $table->id();
            $table->foreignId('compra_id')->constrained('compras');
            $table->foreignId('ingrediente_id')->constrained('ingredientes');
            $table->decimal('cantidad', 10, 2);
            $table->foreignId('unidad_id')->nullable()->constrained('unidad_medida');
            $table->decimal('precio_unitario', 10, 2);
        });

        Schema::create('inventario_movimientos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('inventario_id')->constrained('inventario');
            $table->enum('tipo', ['entrada', 'salida']);
            $table->decimal('cantidad', 10, 2);
            $table->timestamp('fecha')->useCurrent();
            $table->string('descripcion', 255)->nullable();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('inventario_movimientos');
        Schema::dropIfExists('compra_detalle');
        Schema::dropIfExists('compras');
        Schema::dropIfExists('inventario');
        Schema::dropIfExists('almacenes');
        Schema::dropIfExists('proveedores');
    }
};
