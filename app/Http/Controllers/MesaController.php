<?php

namespace App\Http\Controllers;

use App\Models\Mesa;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Validation\Rule;

class MesaController extends Controller
{
    public function index()
    {
        $mesas = Mesa::orderBy('numero')->get();
        return Inertia::render('Mesas/Index', [
            'mesas' => $mesas
        ]);
    }

    public function create()
    {
        return Inertia::render('Mesas/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'numero' => 'required|integer|unique:mesas',
            'capacidad' => 'required|integer|min:1',
            'ubicacion' => 'nullable|string|max:100',
            'estado' => 'required|in:0,1',
        ]);

        Mesa::create($validated);

        return redirect()->route('mesas.index')->with('success', 'Mesa creada exitosamente.');
    }

    public function edit(Mesa $mesa)
    {
        return Inertia::render('Mesas/Edit', [
            'mesa' => $mesa
        ]);
    }

    public function update(Request $request, Mesa $mesa)
    {
        $validated = $request->validate([
            'numero' => ['required', 'integer', Rule::unique('mesas')->ignore($mesa->id)],
            'capacidad' => 'required|integer|min:1',
            'ubicacion' => 'nullable|string|max:100',
            'estado' => 'required|in:0,1',
        ]);

        $mesa->update($validated);

        return redirect()->route('mesas.index')->with('success', 'Mesa actualizada exitosamente.');
    }

    public function destroy(Mesa $mesa)
    {
        $mesa->delete();
        return redirect()->route('mesas.index')->with('success', 'Mesa eliminada.');
    }
}
