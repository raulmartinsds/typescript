![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![npm](https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)

# 📝 TypeScript: utilidades tipadas y modelado de datos

> Prácticas de TypeScript con tipado estricto: análisis estadístico y arquitectura de acceso a datos.

## Descripción

Repositorio de la Práctica 4 (módulos 1 y 2). El módulo 1 es una pequeña biblioteca de funciones estadísticas escrita con `strict: true`, que cuida los casos límite y no modifica los datos de entrada. El módulo 2, en desarrollo, modela un dominio con interfaces, uniones discriminadas y un servicio genérico.

El módulo 3 (React con TypeScript) está en otro repositorio independiente, `react`.

| Despliegue | URL |
|---|---|
| Repositorio | https://github.com/raulmartinsds/typescript |
| Demo | No aplica (proyecto de consola, sin despliegue) |

## Características

- Funciones estadísticas tipadas: media, mediana, desviación típica y filtrado de valores atípicos
- Casos límite resueltos en el tipo de retorno (`number | null` con un array vacío)
- Funciones sin efectos secundarios: los arrays de entrada nunca se modifican
- Compilación a JavaScript puro en `dist/` con configuración estricta
- Decisiones de diseño documentadas

## Funciones del módulo 1

| Función | Devuelve | Descripción |
|---|---|---|
| `calcularMedia(datos)` | `number \| null` | Media aritmética. `null` si el array está vacío |
| `calcularMediana(datos)` | `number \| null` | Valor central de los datos ordenados, sin modificar el original |
| `calcularDesviacionTipica(datos, media)` | `number` | Desviación típica poblacional |
| `filtrarAtipicos(datos, limite = 2)` | `number[]` | Elimina los valores a más de `limite` desviaciones típicas de la media |

## Tecnologías

| Lenguaje y herramientas | Uso |
|---|---|
| TypeScript | Lenguaje, con `strict: true` |
| `tsc` | Comprobación de tipos y compilación a `dist/` |
| `tsx` | Ejecución directa de archivos `.ts` durante el desarrollo |

| Auxiliares | Uso |
|---|---|
| Node.js y npm | Entorno de ejecución y gestión de dependencias |
| Git y GitHub | Control de versiones, con una rama por módulo y Pull Requests |

## Estructura del proyecto

```
typescript/
├── modulo-1/
│   ├── src/
│   │   ├── math-utils.ts      # Funciones estadísticas tipadas
│   │   └── index.ts           # Datos de prueba y ejecución
│   ├── dist/                  # JavaScript generado por tsc
│   ├── docs/
│   │   └── decisiones.md      # Decisiones de diseño
│   ├── package.json
│   └── tsconfig.json
├── modulo-2/                  # En desarrollo
│   ├── src/
│   └── docs/
├── .gitignore
└── README.md
```

## Descargar y ejecutar

Requisitos: Node.js y npm.

```
git clone https://github.com/raulmartinsds/typescript.git
cd typescript/modulo-1
npm install
```

Ejecutar los datos de prueba:

```
npx tsx src/index.ts
```

Comprobar los tipos y generar el JavaScript en `dist/`:

```
npx tsc
```

## Documentación

- [Decisiones de diseño del módulo 1](modulo-1/docs/decisiones.md)
