"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calcularMedia = calcularMedia;
function calcularMedia(datos) {
    if (datos.length === 0) {
        return null;
    }
    const suma = datos.reduce((acumulado, valor) => acumulado + valor, 0);
    return suma / datos.length;
}
