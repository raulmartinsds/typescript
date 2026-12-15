"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const math_utils_1 = require("./math-utils");
const datos = [10, 12, 11, 13, 12, 11, 10, 95];
console.log("Media con el atípico:", (0, math_utils_1.calcularMedia)(datos));
console.log("Mediana:", (0, math_utils_1.calcularMediana)(datos));
console.log("Sin atípicos (límite 2):", (0, math_utils_1.filtrarAtipicos)(datos));
console.log("Media sin atípicos:", (0, math_utils_1.calcularMedia)((0, math_utils_1.filtrarAtipicos)(datos)));
console.log("Límite 1:", (0, math_utils_1.filtrarAtipicos)([4, 8, 15, 16, 23, 42], 1));
console.log("Límite 2:", (0, math_utils_1.filtrarAtipicos)([4, 8, 15, 16, 23, 42], 2));
console.log("Vacío:", (0, math_utils_1.filtrarAtipicos)([]));
console.log("Todos iguales:", (0, math_utils_1.filtrarAtipicos)([5, 5, 5]));
try {
    (0, math_utils_1.filtrarAtipicos)([1, 2, 3], 0);
}
catch (error) {
    console.log("Límite 0:", error.message);
}
