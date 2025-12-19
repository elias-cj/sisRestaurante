<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('clientes', function (Blueprint $table) {
            $table->id();
            $table->string('nombre', 100);
            $table->string('email', 100)->unique()->nullable();
            $table->string('telefono', 20)->nullable();
            $table->timestamp('fecha_registro')->useCurrent();
            $table->timestamps();
        });

        Schema::create('clientes_direcciones', function (Blueprint $table) {
            $table->id();
            $table->foreignId('cliente_id')->constrained('clientes');
            $table->string('direccion', 255);
            $table->string('ciudad', 100)->nullable();
            $table->string('departamento', 100)->nullable();
        });

        Schema::create('clientes_puntos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('cliente_id')->constrained('clientes');
            $table->integer('puntos');
            $table->timestamp('fecha')->useCurrent();
            $table->string('descripcion', 255)->nullable();
        });

        Schema::create('cupones', function (Blueprint $table) {
            $table->id();
            $table->string('codigo', 50)->unique();
            $table->string('descripcion', 255)->nullable();
            $table->enum('tipo', ['descuento', 'promo', 'otro'])->default('descuento');
            $table->decimal('valor', 10, 2)->nullable();
            $table->date('fecha_inicio')->nullable();
            $table->date('fecha_fin')->nullable();
            $table->boolean('estado')->default(true);
        });

        Schema::create('cliente_cupones', function (Blueprint $table) {
            $table->foreignId('cliente_id')->constrained('clientes');
            $table->foreignId('cupon_id')->constrained('cupones');
            $table->timestamp('fecha_usado')->nullable();
            $table->primary(['cliente_id', 'cupon_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('cliente_cupones');
        Schema::dropIfExists('cupones');
        Schema::dropIfExists('clientes_puntos');
        Schema::dropIfExists('clientes_direcciones');
        Schema::dropIfExists('clientes');
    }
};
