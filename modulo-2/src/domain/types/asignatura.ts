export interface Asignatura {
    readonly id: number;
    nombre: string;
    creditos: number;
    modalidad: "PRESENCIAL" | "ONLINE"| "SEMPRESENCIAL";
    obligatoria: boolean;
}