"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const generar_reporte_1 = require("./domain/generar-reporte");
const api_client_1 = require("./services/api-client");
const programa = {
    id: 1,
    nombre: "Programación",
    creditos: 6,
    modalidad: "PRESENCIAL",
    obligatoria: true
};
const matricula1 = {
    tipo: "ACTIVA",
    asignaturas: [programa]
};
const matricula2 = {
    tipo: "SUSPENDIDA",
    motivo: "No ha pagado la matrícula"
};
const matricula3 = {
    tipo: "FINALIZADA",
    notaMedia: 8.5
};
async function main() {
    console.log("--- Reportes de matrícula ---");
    console.log((0, generar_reporte_1.generarReporte)(matricula1));
    console.log((0, generar_reporte_1.generarReporte)(matricula2));
    console.log((0, generar_reporte_1.generarReporte)(matricula3));
    console.log("--- Servicio genérico ---");
    const respuesta = await (0, api_client_1.obtenerRecurso)("/estudiantes/1");
    if (respuesta.exito && respuesta.datos) {
        console.log("Estudiante:", respuesta.datos.nombre);
    }
    console.log("Asignatura:", await (0, api_client_1.obtenerRecurso)("/asignaturas/1"));
    console.log("No existe:", await (0, api_client_1.obtenerRecurso)("/estudiantes/99"));
    console.log("Endpoint vacío:", await (0, api_client_1.obtenerRecurso)(""));
}
main();
