import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { route } from 'ziggy-js';
import { Plus, Edit2, Trash2, Armchair, Users, MapPin } from 'lucide-react';

interface Mesa {
    id: number;
    numero: number;
    capacidad: number;
    ubicacion?: string;
    estado: number;
}

export default function Index({ mesas }: { mesas: Mesa[] }) {
    const handleDelete = (id: number) => {
        if (confirm('¿Estás seguro de eliminar esta mesa?')) {
            router.delete(route('mesas.destroy', id));
        }
    };

    return (
        <AppLayout breadcrumbs={[
            { title: 'Dashboard', href: '/dashboard' },
            { title: 'Mesas', href: '/mesas' },
        ]}>
            <Head title="Mesas" />

            <div className="p-6 w-full">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-3">
                            <Armchair className="h-8 w-8 text-primary-500" />
                            Gestión de Mesas
                        </h1>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Administra las mesas del restaurante y su disponibilidad.</p>
                    </div>
                    <div className="mt-4 md:mt-0">
                        <Link
                            href={route('mesas.create')}
                            className="inline-flex items-center px-4 py-2 bg-primary-600 border border-transparent rounded-lg font-semibold text-xs text-white uppercase tracking-widest hover:bg-primary-700 active:bg-primary-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition ease-in-out duration-150 shadow-md"
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            Nueva Mesa
                        </Link>
                    </div>
                </div>

                {/* Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {mesas.length > 0 ? mesas.map((mesa) => (
                        <div key={mesa.id} className={`bg-white dark:bg-neutral-900 rounded-xl shadow-lg border-2 p-6 flex flex-col justify-between group transition-all ${mesa.estado
                                ? 'border-secondary-200 dark:border-secondary-900/50 hover:border-secondary-500/50'
                                : 'border-gray-200 dark:border-gray-800 hover:border-gray-400'
                            }`}>
                            <div>
                                <div className="flex justify-between items-start">
                                    <div className={`p-3 rounded-lg ${mesa.estado
                                            ? 'bg-secondary-100 dark:bg-secondary-900/40 text-secondary-600'
                                            : 'bg-gray-100 dark:bg-gray-800 text-gray-600'
                                        }`}>
                                        <Armchair className="w-6 h-6" />
                                    </div>
                                    <div className="flex gap-2">
                                        <Link href={route('mesas.edit', mesa.id)} className="text-gray-400 hover:text-primary-600 transition-colors">
                                            <Edit2 className="w-4 h-4" />
                                        </Link>
                                        <button onClick={() => handleDelete(mesa.id)} className="text-gray-400 hover:text-red-600 transition-colors">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Mesa #{mesa.numero}</h3>
                                    <div className="mt-3 space-y-2">
                                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                            <Users className="w-4 h-4 mr-2" />
                                            {mesa.capacidad} personas
                                        </div>
                                        {mesa.ubicacion && (
                                            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                                <MapPin className="w-4 h-4 mr-2" />
                                                {mesa.ubicacion}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800">
                                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${mesa.estado
                                        ? 'bg-secondary-100 text-secondary-800 dark:bg-secondary-900/50 dark:text-secondary-400'
                                        : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400'
                                    }`}>
                                    {mesa.estado ? 'Disponible' : 'Ocupada'}
                                </span>
                            </div>
                        </div>
                    )) : (
                        <div className="col-span-full py-12 text-center text-gray-500">
                            No hay mesas registradas.
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
