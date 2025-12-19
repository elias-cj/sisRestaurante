<?php

namespace App\Http\Controllers;

use App\Models\Cliente;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ClientController extends Controller
{
    public function index()
    {
        $clientes = Cliente::latest()->paginate(10);
        return Inertia::render('Clients/Index', [
            'clients' => $clientes
        ]);
    }

    public function create()
    {
        return Inertia::render('Clients/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nombre' => 'required|string|max:100',
            'email' => 'nullable|email|max:100|unique:clientes,email',
            'telefono' => 'nullable|string|max:20',
        ]);

        Cliente::create($validated);

        return redirect()->route('clients.index')->with('success', 'Cliente registrado exitosamente.');
    }

    public function edit(Cliente $client)
    {
        return Inertia::render('Clients/Edit', [
            'client' => $client
        ]);
    }

    public function update(Request $request, Cliente $client)
    {
        $validated = $request->validate([
            'nombre' => 'required|string|max:100',
            'email' => 'nullable|email|max:100|unique:clientes,email,' . $client->id,
            'telefono' => 'nullable|string|max:20',
        ]);

        $client->update($validated);

        return redirect()->route('clients.index')->with('success', 'Cliente actualizado exitosamente.');
    }

    public function destroy(Cliente $client)
    {
        $client->delete();
        return redirect()->back()->with('success', 'Cliente eliminado exitosamente.');
    }
}
