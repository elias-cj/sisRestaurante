<?php

namespace App\Http\Controllers;

use App\Models\Pedido;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function index()
    {
        $pedidos = Pedido::with(['cliente', 'mesa'])->latest()->paginate(10);
        return Inertia::render('Orders/Index', [
            'orders' => $pedidos
        ]);
    }

    public function store(Request $request)
    {
        // Implementation for creating an order
        return redirect()->back();
    }

    public function show(Pedido $order)
    {
        $order->load('detalle.producto');
        return Inertia::render('Orders/Show', [
            'order' => $order
        ]);
    }
}
