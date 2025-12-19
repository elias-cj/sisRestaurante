<?php

namespace App\Http\Controllers;

use App\Models\Role;
use App\Models\Permiso;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RoleController extends Controller
{
    public function index()
    {
        $roles = Role::with('permisos')->get(); // Roles usually are few, get all is fine
        return Inertia::render('Roles/Index', [
            'roles' => $roles
        ]);
    }

    public function create()
    {
        return Inertia::render('Roles/Create', [
            'permissions' => Permiso::all()
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nombre' => 'required|string|max:50|unique:roles',
            'descripcion' => 'nullable|string|max:255',
            'permissions' => 'array',
            'permissions.*' => 'exists:permisos,id',
        ]);

        $role = Role::create([
            'nombre' => $validated['nombre'],
            'descripcion' => $validated['descripcion'] ?? null,
        ]);

        if (isset($validated['permissions'])) {
            $role->permisos()->sync($validated['permissions']);
        }

        return redirect()->route('roles.index')->with('success', 'Rol creado exitosamente.');
    }

    public function edit(Role $role)
    {
        $role->load('permisos');
        return Inertia::render('Roles/Edit', [
            'role' => $role,
            'permissions' => Permiso::all(),
            'currentPermissions' => $role->permisos->pluck('id'),
        ]);
    }

    public function update(Request $request, Role $role)
    {
        $validated = $request->validate([
            'nombre' => 'required|string|max:50|unique:roles,nombre,' . $role->id,
            'descripcion' => 'nullable|string|max:255',
            'permissions' => 'array',
            'permissions.*' => 'exists:permisos,id',
        ]);

        $role->update([
            'nombre' => $validated['nombre'],
            'descripcion' => $validated['descripcion'],
        ]);

        if (isset($validated['permissions'])) {
             $role->permisos()->sync($validated['permissions']);
        }

        return redirect()->route('roles.index')->with('success', 'Rol actualizado exitosamente.');
    }

    public function destroy(Role $role)
    {
        // Prevent deleting superadmin or critical roles if needed
        if ($role->nombre === 'superadmin') {
            return back()->with('error', 'No se puede eliminar el rol Super Admin.');
        }
        
        $role->delete();
        return redirect()->route('roles.index')->with('success', 'Rol eliminado.');
    }
}
