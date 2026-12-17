"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.obtenerRecurso = obtenerRecurso;
const estudiante1 = {
    id: 1,
    nombre: "Juan Pérez",
    correo: "juan.perez@gmail.com",
    curso: 2
};
const asignatura1 = {
    id: 1,
    nombre: "Programación",
    creditos: 6,
    modalidad: "PRESENCIAL",
    obligatoria: true
};
const baseDeDatos = {
    "/estudiantes/1": estudiante1,
    "/asignaturas/1": asignatura1
};
function esperar(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
async function obtenerRecurso(endpoint) {
    if (!endpoint || endpoint.trim() === "") {
        return {
            codigoEstado: 400,
            exito: false,
            datos: null,
            errores: ["El endpoint no puede estar vacío"]
        };
    }
    await esperar(300);
    if (endpoint in baseDeDatos) {
        return {
            codigoEstado: 200,
            exito: true,
            datos: baseDeDatos[endpoint],
        };
    }
    return {
        codigoEstado: 404,
        exito: false,
        datos: null,
        errores: ["Recurso no encontrado"]
    };
}
