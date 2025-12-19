<?php

namespace App\Http\Controllers;

use App\Models\Pedido;
use App\Models\Producto;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function index()
    {
        // 1. Total Sales (Monthly)
        $totalSales = Pedido::sum('total');
        
        // 2. Total Orders
        $totalOrders = Pedido::count();

        // 3. Recent Transactions (Orders)
        $recentOrders = Pedido::with('cliente')
            ->latest()
            ->take(5)
            ->get()
            ->map(function ($order) {
                return [
                    'id' => $order->id,
                    'name' => $order->cliente ? $order->cliente->nombre : 'Cliente General', // Fallback
                    'time' => $order->created_at->format('h:i A'),
                    'cost' => $order->total,
                    'status' => $order->estado,
                ];
            });

        // 4. Sales Figures (Mocked for Chart for now, but structure prepared)
        // Ideally should be grouped by month
        
        return Inertia::render('dashboard', [
            'stats' => [
                'total_sales' => number_format($totalSales, 2),
                'total_orders' => $totalOrders,
                'total_profit' => number_format($totalSales * 0.3, 2), // Mocking 30% profit
            ],
            'recent_orders' => $recentOrders,
        ]);
    }
}
