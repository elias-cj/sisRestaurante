import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { route } from 'ziggy-js';
import { User } from '@/types';
import { Plus, Edit2, Trash2, Search, UserCog, Mail, Phone, Shield } from 'lucide-react';

// Extend User type if needed or assume it matches Global User
interface UserWithRole extends User {
    rol?: {
        id: number;
        nombre: string;
    };
    telefono?: string;
    estado: number;
}

export default function Index({ users }: { users: { data: UserWithRole[] } }) {
    const handleDelete = (id: number) => {
        if (confirm('¿Estás seguro de eliminar este usuario?')) {
            router.delete(route('users.destroy', id));
        }
    };

    return (
        <AppLayout breadcrumbs={[
            { title: 'Dashboard', href: '/dashboard' },
            { title: 'Usuarios', href: '/users' },
        ]}>
            <Head title="Usuarios" />

            <div className="p-6 w-full">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-3">
                            <UserCog className="h-8 w-8 text-primary-500" />
                            Gestión de Usuarios
                        </h1>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Administra el acceso y roles del personal.</p>
                    </div>
                    <div className="mt-4 md:mt-0 flex gap-3">
                        <Link
                            href={route('users.create')}
                            className="inline-flex items-center px-4 py-2 bg-primary-600 border border-transparent rounded-lg font-semibold text-xs text-white uppercase tracking-widest hover:bg-primary-700 active:bg-primary-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition ease-in-out duration-150 shadow-md"
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            Nuevo Usuario
                        </Link>
                    </div>
                </div>

                {/* Table Card */}
                <div className="bg-white dark:bg-neutral-900 overflow-hidden shadow-xl sm:rounded-xl border border-gray-100 dark:border-gray-800">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                            <thead className="bg-gray-50 dark:bg-neutral-800/50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Usuario</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Contacto</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Rol</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Estado</th>
                                    <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Acciones</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white dark:bg-neutral-900 divide-y divide-gray-200 dark:divide-gray-700">
                                {users.data.length > 0 ? users.data.map((user) => (
                                    <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-neutral-800/50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="h-10 w-10 flex-shrink-0">
                                                    <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold uppercase">
                                                        {user.nombre.charAt(0)}
                                                    </div>
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{user.nombre}</div>
                                                    <div className="text-xs text-gray-500">ID: #{user.id}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900 dark:text-gray-100 flex items-center gap-2">
                                                <Mail className="w-3 h-3 text-gray-400" /> {user.email}
                                            </div>
                                            {user.telefono && (
                                                <div className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                                                    <Phone className="w-3 h-3 text-gray-400" /> {user.telefono}
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300">
                                                <Shield className="w-3 h-3 mr-1" />
                                                {user.rol ? user.rol.nombre : 'Sin Rol'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${user.estado
                                                    ? 'bg-secondary-100 text-secondary-800 dark:bg-secondary-900/50 dark:text-secondary-400'
                                                    : 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-400'
                                                }`}>
                                                {user.estado ? 'Activo' : 'Inactivo'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <div className="flex justify-end gap-3">
                                                <Link href={route('users.edit', user.id)} className="text-gray-400 hover:text-primary-600 transition-colors">
                                                    <Edit2 className="w-4 h-4" />
                                                </Link>
                                                <button onClick={() => handleDelete(user.id)} className="text-gray-400 hover:text-red-600 transition-colors">
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                            No hay usuarios registrados.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
