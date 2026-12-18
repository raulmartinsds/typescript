import {EstadoMatricula} from "./types/matricula";

export function generarReporte(estado: EstadoMatricula): string{
    switch(estado.tipo){
        case "ACTIVA":
            return `El estudiante tiene ${estado.asignaturas.length} asignaturas activas.`;
        case "SUSPENDIDA":
            return `El estudiante tiene la matrícula suspendida por el siguiente motivo: ${estado.motivo}.`;
        case "FINALIZADA":
            return `El estudiante ha finalizado la matrícula con una nota media de ${estado.notaMedia}.`;
        default:
            const estadoNoCompletado: never=estado;
            throw new Error(`El estado introducido no es válido`);    
    }
}