"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calcularMedia = calcularMedia;
exports.calcularMediana = calcularMediana;
exports.calcularDesviacionTipica = calcularDesviacionTipica;
exports.filtrarAtipicos = filtrarAtipicos;
function calcularMedia(datos) {
    if (datos.length === 0) {
        return null;
    }
    const suma = datos.reduce((acumulado, valor) => acumulado + valor, 0);
    return suma / datos.length;
}
function calcularMediana(datos) {
    if (datos.length === 0) {
        return null;
    }
    const ordenados = [...datos].sort((a, b) => a - b);
    const mitad = Math.floor(ordenados.length / 2);
    if (ordenados.length % 2 === 0) {
        return (ordenados[mitad - 1] + ordenados[mitad]) / 2;
    }
    return ordenados[mitad];
}
function calcularDesviacionTipica(datos, media) {
    const sumaCuadrados = datos.reduce((acumulado, valor) => acumulado + (valor - media) ** 2, 0);
    return Math.sqrt(sumaCuadrados / datos.length);
}
function filtrarAtipicos(datos, limite = 2) {
    if (limite <= 0) {
        throw new RangeError("El límite debe ser mayor que 0.");
    }
    const media = calcularMedia(datos);
    if (media === null) {
        return [];
    }
    const desviacion = calcularDesviacionTipica(datos, media);
    if (desviacion === 0) {
        return [...datos];
    }
    return datos.filter((valor) => Math.abs(valor - media) / desviacion <= limite);
}
