export interface Category {
    id: number;
    nombre: string;
    descripcion?: string;
}

export interface Product {
    id: number;
    nombre: string;
    descripcion?: string;
    precio: string; // Decimal comes as string often
    categoria_id: number;
    estado: number; // Boolean acts as 0/1 often
    categoria?: Category;
    created_at?: string;
    updated_at?: string;
}

export interface PageProps<T = Record<string, unknown>> {
    auth: {
        user: {
            id: number;
            nombre: string;
            email: string;
        };
    };
    [key: string]: unknown;
}
