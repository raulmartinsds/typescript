import { calcularMedia, calcularMediana } from "./math-utils";

const datos = [4, 8, 15, 16, 23, 42];

console.log("Media:", calcularMedia(datos));
console.log("Media de un array vacío:", calcularMedia([]));

console.log("Mediana (par):", calcularMediana([4, 8, 15, 16, 23, 42]));
console.log("Mediana (impar):", calcularMediana([3, 1, 2]));
console.log("Mediana (vacío):", calcularMediana([]));

const original = [3, 1, 2];
calcularMediana(original);
console.log("Original intacto:", original);

console.log("Con 10, 9 y 100:", calcularMediana([10, 9, 100]));