import AppLayout from '@/layouts/app-layout';
import { Head, useForm, Link } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { route } from 'ziggy-js';
import { Tag, FileText } from 'lucide-react';

interface Category {
    id: number;
    nombre: string;
    descripcion?: string;
}

export default function Edit({ category }: { category: Category }) {
    const { data, setData, put, processing, errors } = useForm({
        nombre: category.nombre,
        descripcion: category.descripcion || '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        put(route('categories.update', category.id));
    };

    return (
        <AppLayout breadcrumbs={[
            { title: 'Dashboard', href: '/dashboard' },
            { title: 'Categorías', href: '/categories' },
            { title: 'Editar', href: `/categories/${category.id}/edit` },
        ]}>
            <Head title="Editar Categoría" />

            <div className="p-6 w-full">
                <div className="max-w-4xl mx-auto">
                    <form onSubmit={submit}>
                        <div className="bg-white dark:bg-neutral-900 shadow-xl rounded-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
                            <div className="p-6 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-neutral-800/20">
                                <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                                    <Tag className="w-5 h-5 text-primary-500" />
                                    Editar Categoría: {category.nombre}
                                </h2>
                            </div>

                            <div className="p-6 space-y-6">
                                <div className="grid grid-cols-1 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Nombre</label>
                                        <div className="mt-1 relative rounded-md shadow-sm">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <Tag className="h-5 w-5 text-gray-400" />
                                            </div>
                                            <input
                                                type="text"
                                                value={data.nombre}
                                                onChange={e => setData('nombre', e.target.value)}
                                                className="focus:ring-primary-500 focus:border-primary-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md dark:bg-neutral-800 dark:border-gray-700"
                                                placeholder="Ej. Bebidas Calientes"
                                                required
                                            />
                                        </div>
                                        {errors.nombre && <p className="mt-1 text-sm text-red-600">{errors.nombre}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Descripción</label>
                                        <div className="mt-1 relative rounded-md shadow-sm">
                                            <div className="absolute inset-y-0 left-0 pl-3 pt-2 pointer-events-none">
                                                <FileText className="h-5 w-5 text-gray-400" />
                                            </div>
                                            <textarea
                                                value={data.descripcion}
                                                onChange={e => setData('descripcion', e.target.value)}
                                                rows={3}
                                                className="focus:ring-primary-500 focus:border-primary-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md dark:bg-neutral-800 dark:border-gray-700"
                                            />
                                        </div>
                                        {errors.descripcion && <p className="mt-1 text-sm text-red-600">{errors.descripcion}</p>}
                                    </div>
                                </div>
                            </div>

                            <div className="px-6 py-4 bg-gray-50 dark:bg-neutral-800 text-right flex justify-end items-center gap-3">
                                <Link href={route('categories.index')} className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200">
                                    Cancelar
                                </Link>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="inline-flex justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 transition-colors"
                                >
                                    Actualizar Categoría
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
