import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { route } from 'ziggy-js';
import { Role } from '@/types/role';
import { Plus, Edit2, Trash2, Lock, Shield } from 'lucide-react';

export default function Index({ roles }: { roles: Role[] }) {
    const handleDelete = (id: number) => {
        if (confirm('¿Estás seguro de eliminar este rol?')) {
            router.delete(route('roles.destroy', id));
        }
    };

    return (
        <AppLayout breadcrumbs={[
            { title: 'Dashboard', href: '/dashboard' },
            { title: 'Roles', href: '/roles' },
        ]}>
            <Head title="Roles y Permisos" />

            <div className="p-6 w-full">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-3">
                            <Lock className="h-8 w-8 text-primary-500" />
                            Roles y Permisos
                        </h1>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Defina los roles y qué acciones pueden realizar en el sistema.</p>
                    </div>
                    <div className="mt-4 md:mt-0">
                        <Link
                            href={route('roles.create')}
                            className="inline-flex items-center px-4 py-2 bg-primary-600 border border-transparent rounded-lg font-semibold text-xs text-white uppercase tracking-widest hover:bg-primary-700 active:bg-primary-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition ease-in-out duration-150 shadow-md"
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            Nuevo Rol
                        </Link>
                    </div>
                </div>

                {/* Roles Grid instead of Table for variety and better info display */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {roles.map((role) => (
                        <div key={role.id} className="bg-white dark:bg-neutral-900 rounded-xl shadow-lg border border-gray-100 dark:border-gray-800 p-6 flex flex-col justify-between">
                            <div>
                                <div className="flex justify-between items-start">
                                    <div className="p-3 bg-primary-100 dark:bg-primary-900/40 rounded-lg">
                                        <Shield className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                                    </div>
                                    <div className="flex gap-2">
                                        <Link href={route('roles.edit', role.id)} className="text-gray-400 hover:text-primary-600 transition-colors">
                                            <Edit2 className="w-4 h-4" />
                                        </Link>
                                        {role.nombre !== 'superadmin' && (
                                            <button onClick={() => handleDelete(role.id)} className="text-gray-400 hover:text-red-600 transition-colors">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        )}
                                    </div>
                                </div>
                                <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-gray-100">{role.nombre.toUpperCase()}</h3>
                                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                                    {role.descripcion || 'Sin descripción'}
                                </p>
                            </div>
                            <div className="mt-6 pt-6 border-t border-gray-100 dark:border-gray-800">
                                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                    {role.permisos ? role.permisos.length : 0} Permisos Activos
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}
