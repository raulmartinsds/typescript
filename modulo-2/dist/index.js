"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const generar_reporte_1 = require("./domain/generar-reporte");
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
console.log((0, generar_reporte_1.generarReporte)(matricula1));
console.log((0, generar_reporte_1.generarReporte)(matricula2));
console.log((0, generar_reporte_1.generarReporte)(matricula3));
