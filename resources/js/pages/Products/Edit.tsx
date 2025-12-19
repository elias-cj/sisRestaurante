import AppLayout from '@/layouts/app-layout';
import { Head, useForm, Link } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { Product, Category } from '@/types/product';
import { route } from 'ziggy-js';
import { Package, DollarSign, Tag, FileText } from 'lucide-react';

export default function Edit({ product, categories }: { product: Product, categories: Category[] }) {
    const { data, setData, put, processing, errors } = useForm({
        nombre: product.nombre,
        descripcion: product.descripcion || '',
        precio: product.precio,
        categoria_id: product.categoria_id,
        estado: product.estado,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        put(route('products.update', product.id));
    };

    return (
        <AppLayout breadcrumbs={[
            { title: 'Dashboard', href: '/dashboard' },
            { title: 'Productos', href: '/products' },
            { title: 'Editar', href: `/products/${product.id}/edit` },
        ]}>
            <Head title="Editar Producto" />

            <div className="w-full py-8 p-6">
                <div className="md:grid md:grid-cols-3 md:gap-6">
                    <div className="md:col-span-1">
                        <div className="px-4 sm:px-0">
                            <h3 className="text-lg font-medium leading-6 text-gray-900 dark:text-gray-100">Editar Producto</h3>
                            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                                Modifique los detalles del producto. Los cambios se reflejarán inmediatamente en el menú y pedidos.
                            </p>
                        </div>
                    </div>

                    <div className="mt-5 md:mt-0 md:col-span-2">
                        <form onSubmit={submit}>
                            <div className="shadow-lg overflow-hidden sm:rounded-xl bg-white dark:bg-neutral-900 border border-gray-100 dark:border-gray-800">
                                <div className="px-4 py-5 sm:p-6 space-y-6">

                                    {/* Nombre */}
                                    <div className="grid grid-cols-1 gap-6">
                                        <div className="col-span-6 sm:col-span-4">
                                            <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Nombre del Producto</label>
                                            <div className="mt-1 relative rounded-md shadow-sm">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <Package className="h-5 w-5 text-gray-400" />
                                                </div>
                                                <input
                                                    type="text"
                                                    name="nombre"
                                                    id="nombre"
                                                    value={data.nombre}
                                                    onChange={e => setData('nombre', e.target.value)}
                                                    className="focus:ring-primary-500 focus:border-primary-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md dark:bg-neutral-800 dark:border-gray-700"
                                                    required
                                                />
                                            </div>
                                            {errors.nombre && <p className="mt-2 text-sm text-red-600">{errors.nombre}</p>}
                                        </div>
                                    </div>

                                    {/* Categoría y Precio Grid */}
                                    <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                                        <div>
                                            <label htmlFor="categoria" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Categoría</label>
                                            <div className="mt-1 relative rounded-md shadow-sm">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <Tag className="h-5 w-5 text-gray-400" />
                                                </div>
                                                <select
                                                    id="categoria"
                                                    name="categoria"
                                                    value={data.categoria_id}
                                                    onChange={e => setData('categoria_id', Number(e.target.value))}
                                                    className="focus:ring-primary-500 focus:border-primary-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md dark:bg-neutral-800 dark:border-gray-700"
                                                    required
                                                >
                                                    <option value="">Seleccione...</option>
                                                    {categories.map((cat) => (
                                                        <option key={cat.id} value={cat.id}>{cat.nombre}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            {errors.categoria_id && <p className="mt-2 text-sm text-red-600">{errors.categoria_id}</p>}
                                        </div>

                                        <div>
                                            <label htmlFor="precio" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Precio</label>
                                            <div className="mt-1 relative rounded-md shadow-sm">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <DollarSign className="h-5 w-5 text-gray-400" />
                                                </div>
                                                <input
                                                    type="number"
                                                    name="precio"
                                                    id="precio"
                                                    step="0.01"
                                                    value={data.precio}
                                                    onChange={e => setData('precio', e.target.value)}
                                                    className="focus:ring-primary-500 focus:border-primary-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md dark:bg-neutral-800 dark:border-gray-700"
                                                    required
                                                />
                                            </div>
                                            {errors.precio && <p className="mt-2 text-sm text-red-600">{errors.precio}</p>}
                                        </div>
                                    </div>

                                    {/* Estado */}
                                    <div>
                                        <label htmlFor="estado" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Estado</label>
                                        <select
                                            id="estado"
                                            name="estado"
                                            value={data.estado}
                                            onChange={e => setData('estado', Number(e.target.value))}
                                            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md dark:bg-neutral-800 dark:border-gray-700"
                                        >
                                            <option value={1}>Activo</option>
                                            <option value={0}>Inactivo</option>
                                        </select>
                                    </div>

                                    {/* Descripción */}
                                    <div>
                                        <label htmlFor="descripcion" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Descripción</label>
                                        <div className="mt-1">
                                            <textarea
                                                id="descripcion"
                                                name="descripcion"
                                                rows={3}
                                                value={data.descripcion}
                                                onChange={e => setData('descripcion', e.target.value)}
                                                className="shadow-sm focus:ring-primary-500 focus:border-primary-500 block w-full sm:text-sm border-gray-300 rounded-md dark:bg-neutral-800 dark:border-gray-700"
                                                placeholder="Descripción..."
                                            />
                                        </div>
                                        {errors.descripcion && <p className="mt-2 text-sm text-red-600">{errors.descripcion}</p>}
                                    </div>
                                </div>
                                <div className="px-4 py-3 bg-gray-50 dark:bg-neutral-800 text-right sm:px-6 flex justify-end items-center gap-3">
                                    <Link href={route('products.index')} className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200">
                                        Cancelar
                                    </Link>
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 transition-colors"
                                    >
                                        Actualizar Producto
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
