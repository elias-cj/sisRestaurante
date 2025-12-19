import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { route } from 'ziggy-js';
import { ArrowUpRight, ArrowDownRight, TrendingUp, ShoppingBag, DollarSign, Clock } from 'lucide-react';

interface Props {
    stats: {
        total_sales: string;
        total_orders: number;
        total_profit: string;
    };
    recent_orders: {
        id: number;
        name: string;
        time: string;
        cost: number;
        status: number;
    }[];
}

export default function Dashboard({ stats, recent_orders }: Props) {
    return (
        <AppLayout breadcrumbs={[{ title: 'Dashboard', href: '/dashboard' }]}>
            <Head title="Dashboard" />

            <div className="p-6 w-full space-y-6">

                {/* Top Section: Sales Chart & Total Earnings */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Sales Figures Chart (Visual Placeholder with Real Total context if needed) */}
                    <div className="lg:col-span-2 bg-white dark:bg-neutral-900 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-bold text-lg text-gray-800 dark:text-gray-100">Sales Figures</h3>
                            <select className="text-sm border-gray-200 rounded-md text-gray-500 focus:ring-primary-500">
                                <option>Monthly</option>
                                <option>Weekly</option>
                            </select>
                        </div>
                        {/* Static Chart Visuals for now, but logical place for real chart */}
                        <div className="h-64 w-full relative">
                            {/* ... (Kept the fancy CSS chart for visuals as requested, but data could be injected here later) ... */}
                            <div className="absolute inset-0 flex items-end justify-between px-2">
                                {[200, 250, 200, 300, 350, 300, 400, 480, 400, 320, 500, 380].map((val, i) => (
                                    <div key={i} className="w-1 bg-primary-100 dark:bg-primary-900/20 h-full relative group">
                                        <div
                                            className="absolute bottom-0 w-full bg-primary-200/50 rounded-t"
                                            style={{ height: `${(val / 500) * 100}%` }}
                                        ></div>
                                    </div>
                                ))}
                            </div>
                            <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
                                <path
                                    d="M0 200 C 40 200, 80 150, 120 180 S 200 120, 240 100 S 320 80, 360 40 S 440 80, 480 100 S 560 60, 600 20 S 680 80, 720 100"
                                    fill="none"
                                    stroke="#f97316"
                                    strokeWidth="3"
                                />
                            </svg>
                            <div className="absolute bottom-[-24px] left-0 right-0 flex justify-between text-xs text-gray-400">
                                <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span className="font-bold text-primary-600">Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
                            </div>
                        </div>
                    </div>

                    {/* Total Earning Cards (Dynamic Data) */}
                    <div className="space-y-6">
                        {/* Orange Gradient Card */}
                        <div className="bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 rounded-2xl p-6 text-white shadow-2xl relative overflow-hidden border border-primary-400/20">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <DollarSign size={120} strokeWidth={1.5} />
                            </div>
                            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                            <div className="relative z-10">
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                                        <TrendingUp className="w-4 h-4" />
                                    </div>
                                    <h3 className="text-primary-50 text-sm font-semibold uppercase tracking-wide">Ingresos Totales</h3>
                                </div>
                                <div className="mt-3 text-5xl font-bold tracking-tight">${stats.total_sales || '0.00'}</div>
                                <div className="mt-6 flex items-center justify-between">
                                    <span className="text-primary-100 text-xs">Este mes</span>
                                    <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white text-xs font-semibold px-4 py-2 rounded-lg transition-all hover:scale-105 active:scale-95">
                                        Ver Detalles →
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Total Profit Card */}
                        <div className="bg-white dark:bg-neutral-900 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
                            <div className="flex justify-between items-start">
                                <div>
                                    <div className="text-gray-500 text-sm">Total Profit</div>
                                    <div className="text-2xl font-bold mt-1 text-gray-800 dark:text-gray-100">${stats.total_profit || '0.00'}</div>
                                </div>
                                <div className="h-10 w-24">
                                    <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                                        <path d="M0 35 C 20 35, 40 10, 50 5 S 80 35, 100 35" fill="none" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" />
                                    </svg>
                                </div>
                            </div>
                            <div className="mt-4 flex items-center text-secondary-500 text-sm font-bold bg-secondary-50 w-fit px-2 py-1 rounded">
                                <ArrowUpRight className="w-4 h-4 mr-1" />
                                30% Est.
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mid Section: Categories, Stats, Transactions */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Earning Categories (Visual Mock for now) */}
                    <div className="bg-white dark:bg-neutral-900 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-bold text-lg text-gray-800 dark:text-gray-100">Earning Categories</h3>
                            <select className="text-sm border-gray-200 rounded-md text-gray-500 focus:ring-primary-500">
                                <option>Last Week</option>
                            </select>
                        </div>
                        <div className="flex items-center justify-center h-48 text-gray-400 text-sm">
                            Chart Data Loading...
                        </div>
                    </div>

                    {/* Stats & Totals */}
                    <div className="space-y-6">
                        {/* Total Sales */}
                        <div className="bg-gradient-to-br from-white to-primary-50/50 dark:from-neutral-900 dark:to-primary-950/20 rounded-xl p-6 shadow-lg border-2 border-primary-100 dark:border-primary-900/30 flex flex-col justify-between group hover:shadow-xl transition-all">
                            <div className="flex justify-between items-start">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="p-2 bg-primary-100 dark:bg-primary-900/40 rounded-lg">
                                            <DollarSign className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                                        </div>
                                        <h3 className="text-gray-600 dark:text-gray-400 text-sm font-semibold">Ventas Totales</h3>
                                    </div>
                                    <div className="text-3xl font-bold mt-2 text-primary-600 dark:text-primary-400">${stats.total_sales}</div>
                                </div>
                                <div className="bg-secondary-100 text-secondary-700 dark:bg-secondary-900/50 dark:text-secondary-400 text-xs font-bold px-3 py-1.5 rounded-full flex items-center shadow-sm">
                                    <ArrowUpRight className="w-3 h-3 mr-1" /> +12%
                                </div>
                            </div>
                            <div className="mt-4 h-1 bg-primary-100 dark:bg-primary-900/30 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-primary-500 to-primary-400 w-3/4 rounded-full"></div>
                            </div>
                        </div>

                        {/* Total Orders */}
                        <div className="bg-white dark:bg-neutral-900 rounded-xl p-6 shadow-lg border-2 border-gray-100 dark:border-gray-800 flex flex-col justify-between group hover:shadow-xl hover:border-primary-200 dark:hover:border-primary-900/50 transition-all">
                            <div className="flex justify-between items-start">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg group-hover:bg-primary-100 dark:group-hover:bg-primary-900/40 transition-colors">
                                            <ShoppingBag className="w-4 h-4 text-gray-600 dark:text-gray-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors" />
                                        </div>
                                        <h3 className="text-gray-600 dark:text-gray-400 text-sm font-semibold">Total Pedidos</h3>
                                    </div>
                                    <div className="text-3xl font-bold mt-2 text-gray-800 dark:text-gray-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{stats.total_orders}</div>
                                </div>
                                <div className="bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400 text-xs font-bold px-3 py-1.5 rounded-full flex items-center shadow-sm">
                                    <Clock className="w-3 h-3 mr-1" /> Hoy
                                </div>
                            </div>
                            <div className="mt-4 h-1 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-primary-500 to-primary-400 w-2/3 rounded-full"></div>
                            </div>
                        </div>
                    </div>

                    {/* Recent Transactions (Real Data) */}
                    <div className="bg-white dark:bg-neutral-900 rounded-xl p-6 shadow-lg border-2 border-gray-100 dark:border-gray-800 hover:border-primary-200 dark:hover:border-primary-900/50 transition-all">
                        <div className="flex justify-between items-center mb-6 pb-4 border-b-2 border-primary-100 dark:border-primary-900/30">
                            <div>
                                <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100">Últimas Transacciones</h3>
                                <p className="text-xs text-gray-500 mt-1">Pedidos recientes del día</p>
                            </div>
                            <Link href={route('orders.index')} className="text-sm font-semibold text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 flex items-center gap-1 transition-colors">
                                Ver Todo <ArrowUpRight className="w-3 h-3" />
                            </Link>
                        </div>
                        <div className="space-y-3">
                            {recent_orders.length > 0 ? recent_orders.map((item, i) => (
                                <div key={i} className="flex items-center justify-between p-3 rounded-lg hover:bg-primary-50/50 dark:hover:bg-primary-950/20 transition-all group">
                                    <div className="flex items-center gap-3">
                                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900/40 dark:to-primary-800/30 flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                                            <ShoppingBag className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                                        </div>
                                        <div>
                                            <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">{item.name}</div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                                                <Clock className="w-3 h-3" />
                                                {item.time}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="font-bold text-primary-600 dark:text-primary-400 text-base">${item.cost}</div>
                                </div>
                            )) : (
                                <div className="text-center py-8">
                                    <ShoppingBag className="w-12 h-12 text-gray-300 dark:text-gray-700 mx-auto mb-2" />
                                    <p className="text-sm text-gray-400">No hay transacciones recientes</p>
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </AppLayout>
    );
}
