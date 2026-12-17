import {Asignatura} from "./domain/types/asignatura";
import {EstadoMatricula} from "./domain/types/matricula";
import {generarReporte} from "./domain/generar-reporte";
import{obtenerRecurso} from "./services/api-client";
import { Estudiante } from "./domain/types/estudiante";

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

async function main() {
    console.log("--- Reportes de matrícula ---");
    console.log(generarReporte(matricula1));
    console.log(generarReporte(matricula2));
    console.log(generarReporte(matricula3));

    console.log("--- Servicio genérico ---");
    const respuesta = await obtenerRecurso<Estudiante>("/estudiantes/1");
    if (respuesta.exito && respuesta.datos) {
        console.log("Estudiante:", respuesta.datos.nombre);
    }
    console.log("Asignatura:", await obtenerRecurso<Asignatura>("/asignaturas/1"));
    console.log("No existe:", await obtenerRecurso<Estudiante>("/estudiantes/99"));
    console.log("Endpoint vacío:", await obtenerRecurso<Estudiante>(""));
}

main();