export interface RespuestaApi<T> {
    codigoEstado: number;
    exito: boolean;
    datos: T | null;
    errores?: string[]; 
}