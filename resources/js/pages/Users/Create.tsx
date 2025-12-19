import AppLayout from '@/layouts/app-layout';
import { Head, useForm, Link } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { route } from 'ziggy-js';
import { Role } from '@/types/role';
import { User, Mail, Lock, Phone, Shield } from 'lucide-react';

export default function Create({ roles }: { roles: Role[] }) {
    const { data, setData, post, processing, errors } = useForm({
        nombre: '',
        email: '',
        password: '',
        telefono: '',
        rol_id: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('users.store'));
    };

    return (
        <AppLayout breadcrumbs={[
            { title: 'Dashboard', href: '/dashboard' },
            { title: 'Usuarios', href: '/users' },
            { title: 'Crear', href: '/users/create' },
        ]}>
            <Head title="Registrar Usuario" />

            <div className="p-6 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    <div className="lg:col-span-1">
                        <div className="px-4 sm:px-0">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">Información del Usuario</h3>
                            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                                Registre un nuevo miembro del equipo. Asigne el rol adecuado para controlar sus permisos de acceso.
                            </p>
                        </div>
                    </div>

                    <div className="lg:col-span-3">
                        <form onSubmit={submit}>
                            <div className="bg-white dark:bg-neutral-900 shadow-xl rounded-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
                                <div className="p-6 space-y-6">

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Nombre */}
                                        <div className="col-span-1">
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Nombre Completo</label>
                                            <div className="mt-1 relative rounded-md shadow-sm">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <User className="h-5 w-5 text-gray-400" />
                                                </div>
                                                <input
                                                    type="text"
                                                    value={data.nombre}
                                                    onChange={e => setData('nombre', e.target.value)}
                                                    className="focus:ring-primary-500 focus:border-primary-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md dark:bg-neutral-800 dark:border-gray-700"
                                                    required
                                                />
                                            </div>
                                            {errors.nombre && <p className="mt-1 text-sm text-red-600">{errors.nombre}</p>}
                                        </div>

                                        {/* Email */}
                                        <div className="col-span-1">
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Correo Electrónico</label>
                                            <div className="mt-1 relative rounded-md shadow-sm">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <Mail className="h-5 w-5 text-gray-400" />
                                                </div>
                                                <input
                                                    type="email"
                                                    value={data.email}
                                                    onChange={e => setData('email', e.target.value)}
                                                    className="focus:ring-primary-500 focus:border-primary-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md dark:bg-neutral-800 dark:border-gray-700"
                                                    required
                                                />
                                            </div>
                                            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                                        </div>

                                        {/* Password */}
                                        <div className="col-span-1">
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Contraseña</label>
                                            <div className="mt-1 relative rounded-md shadow-sm">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <Lock className="h-5 w-5 text-gray-400" />
                                                </div>
                                                <input
                                                    type="password"
                                                    value={data.password}
                                                    onChange={e => setData('password', e.target.value)}
                                                    className="focus:ring-primary-500 focus:border-primary-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md dark:bg-neutral-800 dark:border-gray-700"
                                                    required
                                                />
                                            </div>
                                            {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
                                        </div>

                                        {/* Teléfono */}
                                        <div className="col-span-1">
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Teléfono</label>
                                            <div className="mt-1 relative rounded-md shadow-sm">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <Phone className="h-5 w-5 text-gray-400" />
                                                </div>
                                                <input
                                                    type="text"
                                                    value={data.telefono}
                                                    onChange={e => setData('telefono', e.target.value)}
                                                    className="focus:ring-primary-500 focus:border-primary-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md dark:bg-neutral-800 dark:border-gray-700"
                                                />
                                            </div>
                                            {errors.telefono && <p className="mt-1 text-sm text-red-600">{errors.telefono}</p>}
                                        </div>

                                        {/* Rol */}
                                        <div className="col-span-1 md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Rol Asignado</label>
                                            <div className="mt-1 relative rounded-md shadow-sm">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <Shield className="h-5 w-5 text-gray-400" />
                                                </div>
                                                <select
                                                    value={data.rol_id}
                                                    onChange={e => setData('rol_id', e.target.value)}
                                                    className="focus:ring-primary-500 focus:border-primary-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md dark:bg-neutral-800 dark:border-gray-700"
                                                    required
                                                >
                                                    <option value="">Seleccione un rol...</option>
                                                    {roles.map((rol) => (
                                                        <option key={rol.id} value={rol.id}>{rol.nombre.toUpperCase()}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            {errors.rol_id && <p className="mt-1 text-sm text-red-600">{errors.rol_id}</p>}
                                        </div>
                                    </div>

                                </div>
                                <div className="px-6 py-4 bg-gray-50 dark:bg-neutral-800 text-right flex justify-end items-center gap-3">
                                    <Link href={route('users.index')} className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200">
                                        Cancelar
                                    </Link>
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 transition-colors"
                                    >
                                        Guardar Usuario
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
