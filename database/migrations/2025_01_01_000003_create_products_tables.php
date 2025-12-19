<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('categorias', function (Blueprint $table) {
            $table->id();
            $table->string('nombre', 50);
            $table->string('descripcion', 255)->nullable();
            $table->timestamps();
        });

        Schema::create('productos', function (Blueprint $table) {
            $table->id();
            $table->string('nombre', 100);
            $table->string('descripcion', 255)->nullable();
            $table->decimal('precio', 10, 2);
            $table->foreignId('categoria_id')->constrained('categorias');
            $table->boolean('estado')->default(true);
            $table->timestamps();
        });

        Schema::create('ingredientes', function (Blueprint $table) {
            $table->id();
            $table->string('nombre', 100);
            $table->string('descripcion', 255)->nullable();
            $table->timestamps();
        });

        Schema::create('producto_ingredientes', function (Blueprint $table) {
            $table->foreignId('producto_id')->constrained('productos');
            $table->foreignId('ingrediente_id')->constrained('ingredientes');
            $table->decimal('cantidad', 10, 2);
            $table->string('unidad', 20)->nullable();
            $table->primary(['producto_id', 'ingrediente_id']);
        });

        Schema::create('productos_imagenes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('producto_id')->constrained('productos');
            $table->string('url', 255);
        });

        Schema::create('promociones', function (Blueprint $table) {
            $table->id();
            $table->string('nombre', 100);
            $table->string('descripcion', 255)->nullable();
            $table->enum('tipo', ['descuento', 'combo', 'otro'])->default('descuento');
            $table->decimal('valor', 10, 2)->nullable();
            $table->date('fecha_inicio')->nullable();
            $table->date('fecha_fin')->nullable();
            $table->boolean('estado')->default(true);
            $table->timestamps();
        });

        Schema::create('productos_promociones', function (Blueprint $table) {
            $table->foreignId('producto_id')->constrained('productos');
            $table->foreignId('promocion_id')->constrained('promociones');
            $table->primary(['producto_id', 'promocion_id']);
        });

        Schema::create('unidad_medida', function (Blueprint $table) {
            $table->id();
            $table->string('nombre', 50);
            $table->string('abreviatura', 10)->nullable();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('unidad_medida');
        Schema::dropIfExists('productos_promociones');
        Schema::dropIfExists('promociones');
        Schema::dropIfExists('productos_imagenes');
        Schema::dropIfExists('producto_ingredientes');
        Schema::dropIfExists('ingredientes');
        Schema::dropIfExists('productos');
        Schema::dropIfExists('categorias');
    }
};
