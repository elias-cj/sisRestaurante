import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react'; // Link might be used later
import { Order } from '@/types/order';
import { route } from 'ziggy-js';

export default function Index({ orders }: { orders: { data: Order[] } }) {
    return (
        <AppLayout breadcrumbs={[
            { title: 'Dashboard', href: '/dashboard' },
            { title: 'Pedidos', href: '/orders' },
        ]}>
            <Head title="Pedidos" />

            <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold">Pedidos</h1>
                </div>

                <div className="bg-white dark:bg-neutral-900 rounded-lg shadow overflow-hidden border border-gray-200 dark:border-gray-700">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-neutral-800">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">ID</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Mesa</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Cliente</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Estado</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-neutral-900 divide-y divide-gray-200 dark:divide-gray-700">
                            {orders.data.length > 0 ? orders.data.map((order) => (
                                <tr key={order.id}>
                                    <td className="px-6 py-4 whitespace-nowrap">#{order.id}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        {order.mesa ? `Mesa ${order.mesa.numero}` : (order.tipo || 'Para llevar')}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        {order.cliente ? order.cliente.nombre : 'Cliente General'}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                                            {order.estado}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">${order.total}</td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={5} className="px-6 py-4 text-center text-gray-500">
                                        No hay pedidos registrados.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}
