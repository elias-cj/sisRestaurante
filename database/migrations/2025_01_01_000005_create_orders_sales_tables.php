<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('mesas', function (Blueprint $table) {
            $table->id();
            $table->integer('numero')->unique();
            $table->integer('capacidad');
            $table->string('ubicacion', 50)->nullable();
            $table->enum('estado', ['libre', 'ocupada', 'reservada'])->default('libre');
        });

        Schema::create('reservas', function (Blueprint $table) {
            $table->id();
            $table->foreignId('cliente_id')->constrained('clientes');
            $table->foreignId('mesa_id')->constrained('mesas');
            $table->timestamp('fecha');
            $table->enum('estado', ['pendiente', 'confirmada', 'cancelada'])->default('pendiente');
            $table->timestamps();
        });

        Schema::create('pedidos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('cliente_id')->nullable()->constrained('clientes');
            $table->foreignId('mesa_id')->nullable()->constrained('mesas');
            $table->foreignId('usuario_id')->nullable()->constrained('usuarios');
            $table->enum('tipo', ['sala', 'delivery', 'takeaway'])->default('sala');
            $table->enum('estado', ['nuevo', 'en_preparacion', 'listo', 'entregado', 'cancelado'])->default('nuevo');
            $table->decimal('total', 10, 2)->default(0);
            $table->timestamp('fecha')->useCurrent();
            $table->timestamps();
        });

        Schema::create('pedido_detalle', function (Blueprint $table) {
            $table->id();
            $table->foreignId('pedido_id')->constrained('pedidos');
            $table->foreignId('producto_id')->constrained('productos');
            $table->integer('cantidad');
            $table->decimal('precio', 10, 2);
            $table->string('observaciones', 255)->nullable();
        });

        Schema::create('metodos_pago', function (Blueprint $table) {
            $table->id();
            $table->string('nombre', 50);
        });

        Schema::create('pagos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('pedido_id')->constrained('pedidos');
            $table->foreignId('metodo_id')->constrained('metodos_pago');
            $table->decimal('monto', 10, 2);
            $table->timestamp('fecha')->useCurrent();
        });

        Schema::create('repartidores', function (Blueprint $table) {
            $table->id();
            $table->string('nombre', 100);
            $table->string('telefono', 20)->nullable();
            $table->enum('estado', ['disponible', 'ocupado'])->default('disponible');
            $table->timestamps();
        });

        Schema::create('delivery', function (Blueprint $table) {
            $table->foreignId('pedido_id')->primary()->constrained('pedidos');
            $table->foreignId('repartidor_id')->nullable()->constrained('repartidores');
            $table->string('direccion_entrega', 255)->nullable();
            $table->timestamp('fecha_envio')->nullable();
            $table->timestamp('fecha_entrega')->nullable();
        });

        Schema::create('reparto_historial', function (Blueprint $table) {
            $table->id();
            $table->foreignId('delivery_id')->constrained('delivery', 'pedido_id');
            $table->foreignId('repartidor_id')->constrained('repartidores');
            $table->timestamp('fecha_entrega')->nullable();
            $table->enum('estado', ['pendiente', 'entregado', 'cancelado'])->default('pendiente');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('reparto_historial');
        Schema::dropIfExists('delivery');
        Schema::dropIfExists('repartidores');
        Schema::dropIfExists('pagos');
        Schema::dropIfExists('metodos_pago');
        Schema::dropIfExists('pedido_detalle');
        Schema::dropIfExists('pedidos');
        Schema::dropIfExists('reservas');
        Schema::dropIfExists('mesas');
    }
};
