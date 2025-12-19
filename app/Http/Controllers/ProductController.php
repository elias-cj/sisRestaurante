<?php

namespace App\Http\Controllers;

use App\Models\Producto;
use App\Models\Categoria;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function index()
    {
        $productos = Producto::with('categoria')->latest()->paginate(10);
        return Inertia::render('Products/Index', [
            'products' => $productos
        ]);
    }

    public function create()
    {
        return Inertia::render('Products/Create', [
            'categories' => Categoria::all()
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nombre' => 'required|string|max:100',
            'descripcion' => 'nullable|string|max:255',
            'precio' => 'required|numeric|min:0',
            'categoria_id' => 'required|exists:categorias,id',
            'estado' => 'boolean'
        ]);

        Producto::create($validated);

        return redirect()->route('products.index')->with('success', 'Producto creado exitosamente.');
    }

    public function edit(Producto $product)
    {
        return Inertia::render('Products/Edit', [
            'product' => $product,
            'categories' => Categoria::all()
        ]);
    }

    public function update(Request $request, Producto $product)
    {
        $validated = $request->validate([
            'nombre' => 'required|string|max:100',
            'descripcion' => 'nullable|string|max:255',
            'precio' => 'required|numeric|min:0',
            'categoria_id' => 'required|exists:categorias,id',
            'estado' => 'boolean'
        ]);

        $product->update($validated);

        return redirect()->route('products.index')->with('success', 'Producto actualizado exitosamente.');
    }

    public function destroy(Producto $product)
    {
        $product->delete();
        return redirect()->back()->with('success', 'Producto eliminado exitosamente.');
    }
}
