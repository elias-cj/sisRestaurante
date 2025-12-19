<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Role;
use App\Models\Permiso;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        $roles = [
            ['nombre' => 'superadmin', 'descripcion' => 'Acceso total al sistema'],
            ['nombre' => 'admin', 'descripcion' => 'Administrador de tienda/sucursal'],
            ['nombre' => 'camarero', 'descripcion' => 'Personal de atención'],
            ['nombre' => 'cocinero', 'descripcion' => 'Personal de cocina'],
            ['nombre' => 'delivery', 'descripcion' => 'Repartidor'],
            ['nombre' => 'cliente', 'descripcion' => 'Cliente registrado'],
        ];

        foreach ($roles as $role) {
            Role::create($role);
        }

        // Create some basic permissions
        // Create permissions for all modules
        $permisos = [
            // Dashboard
            ['nombre' => 'ver_dashboard', 'descripcion' => 'Ver panel principal'],
            
            // Usuarios
            ['nombre' => 'ver_usuarios', 'descripcion' => 'Ver lista de usuarios'],
            ['nombre' => 'crear_usuarios', 'descripcion' => 'Crear nuevos usuarios'],
            ['nombre' => 'editar_usuarios', 'descripcion' => 'Editar usuarios existentes'],
            ['nombre' => 'eliminar_usuarios', 'descripcion' => 'Eliminar usuarios'],
            
            // Roles y Permisos
            ['nombre' => 'ver_roles', 'descripcion' => 'Ver roles y permisos'],
            ['nombre' => 'crear_roles', 'descripcion' => 'Crear nuevos roles'],
            ['nombre' => 'editar_roles', 'descripcion' => 'Editar roles y asignar permisos'],
            ['nombre' => 'eliminar_roles', 'descripcion' => 'Eliminar roles'],
            
            // Productos
            ['nombre' => 'ver_productos', 'descripcion' => 'Ver inventario de productos'],
            ['nombre' => 'crear_productos', 'descripcion' => 'Agregar productos al menú'],
            ['nombre' => 'editar_productos', 'descripcion' => 'Modificar detalles de productos'],
            ['nombre' => 'eliminar_productos', 'descripcion' => 'Eliminar productos del menú'],
            
            // Pedidos
            ['nombre' => 'ver_pedidos', 'descripcion' => 'Visualizar pedidos'],
            ['nombre' => 'crear_pedidos', 'descripcion' => 'Registrar nuevos pedidos'],
            ['nombre' => 'editar_pedidos', 'descripcion' => 'Modificar pedidos activos'],
            ['nombre' => 'eliminar_pedidos', 'descripcion' => 'Cancelar/Eliminar pedidos'],
            ['nombre' => 'gestionar_estado_pedidos', 'descripcion' => 'Cambiar estado (cocina, entregado, etc)'],

            // Clientes
            ['nombre' => 'ver_clientes', 'descripcion' => 'Ver base de datos de clientes'],
            ['nombre' => 'crear_clientes', 'descripcion' => 'Registrar nuevos clientes'],
            ['nombre' => 'editar_clientes', 'descripcion' => 'Actualizar datos de clientes'],
            ['nombre' => 'eliminar_clientes', 'descripcion' => 'Eliminar registros de clientes'],

            // Categorías
            ['nombre' => 'ver_categorias', 'descripcion' => 'Ver categorías de productos'],
            ['nombre' => 'crear_categorias', 'descripcion' => 'Crear nuevas categorías'],
            ['nombre' => 'editar_categorias', 'descripcion' => 'Editar categorías existentes'],
            ['nombre' => 'eliminar_categorias', 'descripcion' => 'Eliminar categorías'],

            // Mesas
            ['nombre' => 'ver_mesas', 'descripcion' => 'Ver listado de mesas'],
            ['nombre' => 'crear_mesas', 'descripcion' => 'Registrar nuevas mesas'],
            ['nombre' => 'editar_mesas', 'descripcion' => 'Editar información de mesas'],
            ['nombre' => 'eliminar_mesas', 'descripcion' => 'Eliminar mesas'],
        ];

        foreach ($permisos as $permiso) {
            Permiso::firstOrCreate(
                ['nombre' => $permiso['nombre']],
                ['descripcion' => $permiso['descripcion']]
            );
        }

        // Assign all permissions to superadmin
        $superadmin = Role::where('nombre', 'superadmin')->first();
        $allPermisos = Permiso::all();
        $superadmin->permisos()->attach($allPermisos);
    }
}
