import {Asignatura} from "./domain/types/asignatura";
import {EstadoMatricula} from "./domain/types/matricula";
import {generarReporte} from "./domain/generar-reporte";

const programa: Asignatura={
    id: 1,
    nombre: "Programación",
    creditos: 6,
    modalidad: "PRESENCIAL",
    obligatoria: true
}

const matricula1: EstadoMatricula = {
    tipo: "ACTIVA",
    asignaturas: [programa]
}
const matricula2: EstadoMatricula = {
    tipo: "SUSPENDIDA",
    motivo: "No ha pagado la matrícula"
}
const matricula3: EstadoMatricula = {
    tipo: "FINALIZADA",
    notaMedia: 8.5
}
console.log(generarReporte(matricula1));
console.log(generarReporte(matricula2));
console.log(generarReporte(matricula3));
