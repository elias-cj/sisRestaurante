export interface Permission {
    id: number;
    nombre: string;
    descripcion?: string;
}

export interface Role {
    id: number;
    nombre: string;
    descripcion?: string;
    permisos?: Permission[];
}
