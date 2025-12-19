import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { route } from 'ziggy-js';
import { Product } from '@/types/product';
import { Plus, Edit2, Trash2, Search, Filter, Package } from 'lucide-react';

export default function Index({ products }: { products: { data: Product[] } }) {
    return (
        <AppLayout breadcrumbs={[
            { title: 'Dashboard', href: '/dashboard' },
            { title: 'Productos', href: '/products' },
        ]}>
            <Head title="Productos" />

            <div className="py-8 w-full p-6">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 px-4 sm:px-0">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Menú & Productos</h1>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Gestiona el catálogo de alimentos y bebidas del restaurante.</p>
                    </div>
                    <div className="mt-4 md:mt-0 flex gap-3">
                        <Link
                            href={route('products.create')}
                            className="inline-flex items-center px-4 py-2 bg-primary-600 border border-transparent rounded-lg font-semibold text-xs text-white uppercase tracking-widest hover:bg-primary-700 active:bg-primary-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition ease-in-out duration-150 shadow-md"
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            Nuevo Producto
                        </Link>
                    </div>
                </div>

                {/* Filters & Search (Visual Placeholder for now) */}
                <div className="mb-6 px-4 sm:px-0 flex gap-4">
                    <div className="relative flex-1 max-w-md">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-gray-400" />
                        </div>
                        <input type="text" className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary-500 focus:border-primary-500 sm:text-sm dark:bg-neutral-900 dark:border-gray-700" placeholder="Buscar productos..." />
                    </div>
                </div>

                {/* Table Card */}
                <div className="bg-white dark:bg-neutral-900 overflow-hidden shadow-xl sm:rounded-xl border border-gray-100 dark:border-gray-800">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                            <thead className="bg-gray-50 dark:bg-neutral-800/50">
                                <tr>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Nombre</th>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Precio</th>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Categoría</th>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Estado</th>
                                    <th scope="col" className="px-6 py-4 text-right text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Acciones</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white dark:bg-neutral-900 divide-y divide-gray-200 dark:divide-gray-700">
                                {products.data.length > 0 ? products.data.map((product) => (
                                    <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-neutral-800/50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{product.nombre}</div>
                                            {product.descripcion && <div className="text-xs text-gray-500 truncate max-w-xs">{product.descripcion}</div>}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 font-mono">
                                            ${product.precio}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                                                {product.categoria ? product.categoria.nombre : 'Sin Cat.'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${product.estado
                                                ? 'bg-secondary-100 text-secondary-800 dark:bg-secondary-900/50 dark:text-secondary-400'
                                                : 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-400'
                                                }`}>
                                                {product.estado ? 'Activo' : 'Inactivo'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <div className="flex justify-end gap-3">
                                                <Link href={route('products.edit', product.id)} className="text-gray-400 hover:text-primary-600 transition-colors">
                                                    <Edit2 className="w-4 h-4" />
                                                </Link>
                                                {/* Delete button could go here */}
                                            </div>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                            <div className="flex flex-col items-center justify-center">
                                                <Package className="h-12 w-12 text-gray-300 mb-3" /> // Need to import Package
                                                <p>No se encontraron productos.</p>
                                                <Link href={route('products.create')} className="mt-2 text-primary-600 hover:underline">Crear el primero</Link>
                                            </div>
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
