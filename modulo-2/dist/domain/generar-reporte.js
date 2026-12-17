"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generarReporte = generarReporte;
function generarReporte(estado) {
    switch (estado.tipo) {
        case "ACTIVA":
            return `El estudiante tiene ${estado.asignaturas.length} asignaturas activas.`;
        case "SUSPENDIDA":
            return `El estudiante tiene la matrícula suspendida por el siguiente motivo: ${estado.motivo}.`;
        case "FINALIZADA":
            return `El estudiante ha finalizado la matrícula con una nota media de ${estado.notaMedia}.`;
    }
}
