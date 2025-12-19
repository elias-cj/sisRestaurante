import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { route } from 'ziggy-js';
import { Plus, Edit2, Trash2, Tag, Layers } from 'lucide-react';

interface Category {
    id: number;
    nombre: string;
    descripcion?: string;
    productos_count?: number; // From withCount
}

export default function Index({ categories }: { categories: Category[] }) {
    const handleDelete = (id: number) => {
        if (confirm('¿Estás seguro de eliminar esta categoría?')) {
            router.delete(route('categories.destroy', id));
        }
    };

    return (
        <AppLayout breadcrumbs={[
            { title: 'Dashboard', href: '/dashboard' },
            { title: 'Categorías', href: '/categories' },
        ]}>
            <Head title="Categorías" />

            <div className="p-6 w-full">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-3">
                            <Layers className="h-8 w-8 text-primary-500" />
                            Categorías del Menú
                        </h1>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Organiza los productos en secciones (Entradas, Bebidas, etc.).</p>
                    </div>
                    <div className="mt-4 md:mt-0">
                        <Link
                            href={route('categories.create')}
                            className="inline-flex items-center px-4 py-2 bg-primary-600 border border-transparent rounded-lg font-semibold text-xs text-white uppercase tracking-widest hover:bg-primary-700 active:bg-primary-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition ease-in-out duration-150 shadow-md"
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            Nueva Categoría
                        </Link>
                    </div>
                </div>

                {/* Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {categories.length > 0 ? categories.map((cat) => (
                        <div key={cat.id} className="bg-white dark:bg-neutral-900 rounded-xl shadow-lg border border-gray-100 dark:border-gray-800 p-6 flex flex-col justify-between group hover:border-primary-500/30 transition-all">
                            <div>
                                <div className="flex justify-between items-start">
                                    <div className="p-3 bg-secondary-100 dark:bg-secondary-900/40 rounded-lg text-secondary-600 group-hover:bg-primary-100 group-hover:text-primary-600 transition-colors">
                                        <Tag className="w-6 h-6" />
                                    </div>
                                    <div className="flex gap-2">
                                        <Link href={route('categories.edit', cat.id)} className="text-gray-400 hover:text-primary-600 transition-colors">
                                            <Edit2 className="w-4 h-4" />
                                        </Link>
                                        <button onClick={() => handleDelete(cat.id)} className="text-gray-400 hover:text-red-600 transition-colors">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                                <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-gray-100">{cat.nombre}</h3>
                                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                                    {cat.descripcion || 'Sin descripción'}
                                </p>
                            </div>
                            <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800 flex justify-between items-center">
                                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                    Productos
                                </span>
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200">
                                    {cat.productos_count || 0}
                                </span>
                            </div>
                        </div>
                    )) : (
                        <div className="col-span-full py-12 text-center text-gray-500">
                            No hay categorías registradas.
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
