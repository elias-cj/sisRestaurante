<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('cajas', function (Blueprint $table) {
            $table->id();
            $table->foreignId('usuario_id')->constrained('usuarios');
            $table->timestamp('fecha_apertura')->useCurrent();
            $table->timestamp('fecha_cierre')->nullable();
            $table->decimal('monto_inicial', 10, 2)->nullable();
            $table->decimal('monto_final', 10, 2)->nullable();
            $table->timestamps();
        });

        Schema::create('movimientos_caja', function (Blueprint $table) {
            $table->id();
            $table->foreignId('caja_id')->constrained('cajas');
            $table->enum('tipo', ['ingreso', 'egreso']);
            $table->decimal('monto', 10, 2);
            $table->string('descripcion', 255)->nullable();
            $table->timestamp('fecha')->useCurrent();
        });

        Schema::create('gastos', function (Blueprint $table) {
            $table->id();
            $table->string('descripcion', 255)->nullable();
            $table->decimal('monto', 10, 2);
            $table->timestamp('fecha')->useCurrent();
        });

        Schema::create('ingresos', function (Blueprint $table) {
            $table->id();
            $table->string('descripcion', 255)->nullable();
            $table->decimal('monto', 10, 2);
            $table->timestamp('fecha')->useCurrent();
        });

        Schema::create('impuestos', function (Blueprint $table) {
            $table->id();
            $table->string('nombre', 50)->nullable();
            $table->decimal('porcentaje', 5, 2)->nullable();
        });

        Schema::create('reportes_generados', function (Blueprint $table) {
            $table->id();
            $table->string('nombre', 100)->nullable();
            $table->enum('tipo', ['ventas', 'inventario', 'finanzas', 'otros'])->nullable();
            $table->timestamp('fecha')->useCurrent();
            $table->foreignId('usuario_id')->nullable()->constrained('usuarios');
        });

        Schema::create('auditoria', function (Blueprint $table) {
            $table->id();
            $table->string('tabla', 50)->nullable();
            $table->integer('registro_id')->nullable();
            $table->foreignId('usuario_id')->nullable()->constrained('usuarios');
            $table->enum('accion', ['insert', 'update', 'delete'])->nullable();
            $table->timestamp('fecha')->useCurrent();
            $table->text('detalle')->nullable();
        });

        Schema::create('notificaciones', function (Blueprint $table) {
            $table->id();
            $table->foreignId('cliente_id')->nullable()->constrained('clientes');
            $table->text('mensaje')->nullable();
            $table->enum('tipo', ['email', 'sms', 'push'])->default('email');
            $table->timestamp('fecha')->useCurrent();
            $table->boolean('leido')->default(false);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('notificaciones');
        Schema::dropIfExists('auditoria');
        Schema::dropIfExists('reportes_generados');
        Schema::dropIfExists('impuestos');
        Schema::dropIfExists('ingresos');
        Schema::dropIfExists('gastos');
        Schema::dropIfExists('movimientos_caja');
        Schema::dropIfExists('cajas');
    }
};
