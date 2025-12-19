export interface Client {
    id: number;
    nombre: string;
    email: string | null;
    telefono: string | null;
    fecha_registro: string;
    created_at?: string;
    updated_at?: string;
}
