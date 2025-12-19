import { User } from './';
import { Client } from './client';

export interface Order {
    id: number;
    cliente_id: number | null;
    usuario_id: number;
    mesa_id: number | null;
    estado: string; // pendiente, completado, cancelado
    total: string;
    fecha_pedido: string;
    tipo?: string; // para llevar, mesa, etc (if applicable)
    cliente?: Client;
    usuario?: User;
    mesa?: {
        id: number;
        numero: string;
    };
    created_at?: string;
    updated_at?: string;
}
