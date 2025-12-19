import AppLayout from '@/layouts/app-layout';
import { Head, useForm, Link } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { route } from 'ziggy-js';
import { Armchair, Hash, Users, MapPin } from 'lucide-react';

interface Mesa {
    id: number;
    numero: number;
    capacidad: number;
    ubicacion?: string;
    estado: number;
}

export default function Edit({ mesa }: { mesa: Mesa }) {
    const { data, setData, put, processing, errors } = useForm({
        numero: mesa.numero,
        capacidad: mesa.capacidad,
        ubicacion: mesa.ubicacion || '',
        estado: mesa.estado,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        put(route('mesas.update', mesa.id));
    };

    return (
        <AppLayout breadcrumbs={[
            { title: 'Dashboard', href: '/dashboard' },
            { title: 'Mesas', href: '/mesas' },
            { title: 'Editar', href: `/mesas/${mesa.id}/edit` },
        ]}>
            <Head title="Editar Mesa" />

            <div className="p-6 w-full">
                <div className="max-w-4xl mx-auto">
                    <form onSubmit={submit}>
                        <div className="bg-white dark:bg-neutral-900 shadow-xl rounded-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
                            <div className="p-6 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-neutral-800/20">
                                <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                                    <Armchair className="w-5 h-5 text-primary-500" />
                                    Editar Mesa #{mesa.numero}
                                </h2>
                            </div>

                            <div className="p-6 space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Número de Mesa</label>
                                        <div className="mt-1 relative rounded-md shadow-sm">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <Hash className="h-5 w-5 text-gray-400" />
                                            </div>
                                            <input
                                                type="number"
                                                value={data.numero}
                                                onChange={e => setData('numero', Number(e.target.value))}
                                                className="focus:ring-primary-500 focus:border-primary-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md dark:bg-neutral-800 dark:border-gray-700"
                                                required
                                            />
                                        </div>
                                        {errors.numero && <p className="mt-1 text-sm text-red-600">{errors.numero}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Capacidad</label>
                                        <div className="mt-1 relative rounded-md shadow-sm">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <Users className="h-5 w-5 text-gray-400" />
                                            </div>
                                            <input
                                                type="number"
                                                value={data.capacidad}
                                                onChange={e => setData('capacidad', Number(e.target.value))}
                                                className="focus:ring-primary-500 focus:border-primary-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md dark:bg-neutral-800 dark:border-gray-700"
                                                required
                                            />
                                        </div>
                                        {errors.capacidad && <p className="mt-1 text-sm text-red-600">{errors.capacidad}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Ubicación</label>
                                        <div className="mt-1 relative rounded-md shadow-sm">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <MapPin className="h-5 w-5 text-gray-400" />
                                            </div>
                                            <input
                                                type="text"
                                                value={data.ubicacion}
                                                onChange={e => setData('ubicacion', e.target.value)}
                                                className="focus:ring-primary-500 focus:border-primary-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md dark:bg-neutral-800 dark:border-gray-700"
                                            />
                                        </div>
                                        {errors.ubicacion && <p className="mt-1 text-sm text-red-600">{errors.ubicacion}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Estado</label>
                                        <select
                                            value={data.estado}
                                            onChange={e => setData('estado', Number(e.target.value))}
                                            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md dark:bg-neutral-800 dark:border-gray-700"
                                        >
                                            <option value={1}>Disponible</option>
                                            <option value={0}>Ocupada</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="px-6 py-4 bg-gray-50 dark:bg-neutral-800 text-right flex justify-end items-center gap-3">
                                <Link href={route('mesas.index')} className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200">
                                    Cancelar
                                </Link>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="inline-flex justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 transition-colors"
                                >
                                    Actualizar Mesa
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
