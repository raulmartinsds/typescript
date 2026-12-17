import {Estudiante} from "../domain/types/estudiante";
import {Asignatura} from "../domain/types/asignatura";
import {RespuestaApi} from "../domain/types/respuesta-api";

const estudiante1: Estudiante = {
    id: 1,
    nombre: "Juan Pérez",
    correo: "juan.perez@gmail.com",
    curso: 2
};
const asignatura1: Asignatura = {
    id: 1,
    nombre: "Programación",
    creditos: 6,
    modalidad: "PRESENCIAL",
    obligatoria: true
};

const baseDeDatos: Record<string, unknown> = {
    "/estudiantes/1": estudiante1,
    "/asignaturas/1": asignatura1
};

function esperar(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export async function obtenerRecurso<T>(endpoint: string): Promise<RespuestaApi<T>> {
    if(!endpoint|| endpoint.trim() === "") {
        return {
            codigoEstado: 400,
            exito: false,   
            datos: null,
            errores: ["El endpoint no puede estar vacío"]
        };
    }

    await esperar(300);

    if(endpoint in baseDeDatos) {
        return {
            codigoEstado: 200,
            exito: true,
            datos: baseDeDatos[endpoint] as T,
        };
    }
    return {
        codigoEstado: 404,
        exito: false,
        datos: null,
        errores: ["Recurso no encontrado"]
    };
}