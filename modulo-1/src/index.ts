import { calcularMedia, calcularMediana, filtrarAtipicos } from "./math-utils";

const datos = [10, 12, 11, 13, 12, 11, 10, 95];

console.log("Media con el atípico:", calcularMedia(datos));
console.log("Mediana:", calcularMediana(datos));
console.log("Sin atípicos (límite 2):", filtrarAtipicos(datos));
console.log("Media sin atípicos:", calcularMedia(filtrarAtipicos(datos)));

console.log("Límite 1:", filtrarAtipicos([4, 8, 15, 16, 23, 42], 1));
console.log("Límite 2:", filtrarAtipicos([4, 8, 15, 16, 23, 42], 2));
console.log("Vacío:", filtrarAtipicos([]));
console.log("Todos iguales:", filtrarAtipicos([5, 5, 5]));

try {
    filtrarAtipicos([1, 2, 3], 0);
} catch (error) {
    console.log("Límite 0:", (error as Error).message);
}