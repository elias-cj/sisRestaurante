import AppLayout from '@/layouts/app-layout';
import { Head, useForm, Link } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { route } from 'ziggy-js';
import { Permission } from '@/types/role';
import { Shield, FileText } from 'lucide-react';

export default function Create({ permissions }: { permissions: Permission[] }) {
    const { data, setData, post, processing, errors } = useForm({
        nombre: '',
        descripcion: '',
        permissions: [] as number[],
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('roles.store'));
    };

    const handlePermissionChange = (id: number) => {
        if (data.permissions.includes(id)) {
            setData('permissions', data.permissions.filter(pid => pid !== id));
        } else {
            setData('permissions', [...data.permissions, id]);
        }
    };

    return (
        <AppLayout breadcrumbs={[
            { title: 'Dashboard', href: '/dashboard' },
            { title: 'Roles', href: '/roles' },
            { title: 'Crear', href: '/roles/create' },
        ]}>
            <Head title="Crear Rol" />

            <div className="p-6 w-full">
                <form onSubmit={submit} className="w-full">
                    <div className="bg-white dark:bg-neutral-900 shadow-xl rounded-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
                        <div className="p-6 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-neutral-800/20">
                            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                                <Shield className="w-5 h-5 text-primary-500" />
                                Detalles del Rol
                            </h2>
                            <p className="mt-1 text-sm text-gray-500">Información básica y permisos asociados.</p>
                        </div>

                        <div className="p-6 space-y-8">
                            {/* Info Básica */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Nombre del Rol</label>
                                    <input
                                        type="text"
                                        value={data.nombre}
                                        onChange={e => setData('nombre', e.target.value)}
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-neutral-800 dark:border-gray-700"
                                        placeholder="ej. Cajero Principal"
                                        required
                                    />
                                    {errors.nombre && <p className="mt-1 text-sm text-red-600">{errors.nombre}</p>}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Descripción</label>
                                    <input
                                        type="text"
                                        value={data.descripcion}
                                        onChange={e => setData('descripcion', e.target.value)}
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-neutral-800 dark:border-gray-700"
                                    />
                                    {errors.descripcion && <p className="mt-1 text-sm text-red-600">{errors.descripcion}</p>}
                                </div>
                            </div>

                            {/* Permisos */}
                            <div>
                                <h3 className="text-md font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
                                    <FileText className="w-4 h-4" /> Asignar Permisos
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                    {permissions.map((permiso) => (
                                        <label key={permiso.id} className="relative flex items-start p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-neutral-800 cursor-pointer transition-colors">
                                            <div className="flex items-center h-5">
                                                <input
                                                    type="checkbox"
                                                    checked={data.permissions.includes(permiso.id)}
                                                    onChange={() => handlePermissionChange(permiso.id)}
                                                    className="focus:ring-primary-500 h-4 w-4 text-primary-600 border-gray-300 rounded"
                                                />
                                            </div>
                                            <div className="ml-3 text-sm">
                                                <span className="font-medium text-gray-900 dark:text-gray-100 block">
                                                    {permiso.nombre.replace(/_/g, ' ').toUpperCase()}
                                                </span>
                                                <span className="text-gray-500 dark:text-gray-400 text-xs">
                                                    {permiso.descripcion}
                                                </span>
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="px-6 py-4 bg-gray-50 dark:bg-neutral-800 text-right flex justify-end items-center gap-3">
                            <Link href={route('roles.index')} className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200">
                                Cancelar
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 transition-colors"
                            >
                                Guardar Rol
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
