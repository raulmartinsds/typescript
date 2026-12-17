# Modelo de datos y arquitectura: módulo 2

Modelado de un sistema de gestión universitaria con TypeScript estricto: entidades, estado de la matrícula y un servicio de acceso a datos genérico.

## 1. Estructura

```
src/
├── index.ts                      # Ejecución de ejemplo
├── domain/
│   ├── generar-reporte.ts        # Informe según el estado de la matrícula
│   └── types/
│       ├── estudiante.ts
│       ├── asignatura.ts
│       ├── matricula.ts          # Unión discriminada EstadoMatricula
│       └── respuesta-api.ts      # Interfaz genérica RespuestaApi<T>
└── services/
    └── api-client.ts             # obtenerRecurso<T>
```

`domain/` contiene el modelo del problema, sin nada de red ni de datos externos. `services/` contiene el acceso a datos, que usa los tipos del dominio. Separarlos permite cambiar uno sin tocar el otro.

## 2. Entidades: `interface`

| Entidad | Propiedad | Tipo | Motivo |
|---|---|---|---|
| `Estudiante` | `id` | `readonly number` | Un identificador no cambia nunca tras crearse |
| | `nombre`, `correo` | `string` | Datos obligatorios |
| | `curso` | `1 \| 2 \| 3 \| 4` | Solo existen cuatro cursos |
| `Asignatura` | `id` | `readonly number` | Igual que el anterior |
| | `nombre` | `string` | Dato obligatorio |
| | `creditos` | `number` | Cantidad |
| | `modalidad` | `"PRESENCIAL" \| "ONLINE" \| "SEMIPRESENCIAL"` | Conjunto cerrado de valores |
| | `obligatoria` | `boolean` | Solo admite sí o no |

Criterios de diseño:

- **`interface` para las entidades**: describe la forma de un objeto, que es exactamente lo que son un estudiante y una asignatura.
- **`readonly` en el `id`**: el compilador impide reasignarlo.
- **Uniones de literales** en `curso` y `modalidad` en lugar de `number` y `string`. Un valor fuera del conjunto es un error al compilar, y no un dato incorrecto que pasa desapercibido. Se escriben en la propia interfaz, sin crear un `type` aparte, porque no se reutilizan en otro sitio.
- **Sin `any`**: cada propiedad tiene el tipo más preciso posible.

## 3. `EstadoMatricula`: unión discriminada

```ts
export type EstadoMatricula = MatriculaActiva | MatriculaSuspendida | MatriculaFinalizada;
```

| Interfaz | `tipo` | Propiedad propia |
|---|---|---|
| `MatriculaActiva` | `"ACTIVA"` | `asignaturas: Asignatura[]` |
| `MatriculaSuspendida` | `"SUSPENDIDA"` | `motivo: string` |
| `MatriculaFinalizada` | `"FINALIZADA"` | `notaMedia: number` |

**Por qué no una sola interfaz con propiedades opcionales.** Una interfaz única con `asignaturas?`, `motivo?` y `notaMedia?` permitiría combinaciones imposibles, como una matrícula suspendida con nota media y sin motivo. Con una interfaz por estado, cada una solo puede tener las propiedades que le corresponden. Representa solo estados válidos.

**El discriminante.** La propiedad `tipo` existe en las tres, con un valor literal distinto. Al hacer `switch (matricula.tipo)` en `generarReporte`, TypeScript sabe, dentro de cada `case`, con cuál de las tres está trabajando: en `"ACTIVA"` permite `matricula.asignaturas`, en `"SUSPENDIDA"` permite `matricula.motivo`, y en `"FINALIZADA"` permite `matricula.notaMedia`. Usar la propiedad de otro estado es un error de compilación.

`generarReporte` no tiene `default`: los tres casos cubren todos los valores posibles de `tipo`, y el compilador sabe que siempre devuelve un `string`. La comprobación exhaustiva con `never` se añadirá en el módulo 3.

## 4. Genéricos

### `RespuestaApi<T>`

```ts
export interface RespuestaApi<T> {
    codigoEstado: number;
    exito: boolean;
    datos: T | null;
    errores?: string[];
}
```

Toda respuesta tiene la misma estructura (código, éxito, errores) y solo cambia el tipo del contenido. `T` es la variable de tipo que ocupa ese hueco.

- `RespuestaApi<Estudiante>`: respuesta cuyos datos son un estudiante.
- `RespuestaApi<Asignatura>`: respuesta cuyos datos son una asignatura.

**Por qué `datos: T | null`.** Una respuesta fallida no tiene datos, y con `datos: T` habría que inventar un valor. Con `T | null` el tipo refleja la realidad, y el compilador obliga a comprobar `null` antes de usar `datos`.

### `obtenerRecurso<T>(endpoint): Promise<RespuestaApi<T>>`

Una sola función sirve para cualquier entidad. Sin genéricos habría dos opciones: una función por cada tipo, con el mismo cuerpo, o devolver `any` y perder la comprobación. Con el genérico, la lógica se escribe una vez y el tipo se indica en cada llamada:

```ts
obtenerRecurso<Estudiante>("/estudiantes/1");   // datos es un Estudiante
obtenerRecurso<Asignatura>("/asignaturas/1");   // datos es una Asignatura
```

`T` aparece solo en el tipo de salida, así que el compilador no puede deducirlo del argumento (un texto). Hay que indicarlo explícitamente, y si no se hace, `T` es `unknown`, y no se puede usar `datos` sin comprobarlo.

## 5 Decisiones del servicio simulado

- **Respuestas en lugar de excepciones.** Los fallos se devuelven con `exito: false`, un código y un mensaje en `errores`. Quien llama siempre recibe el mismo formato, como ocurre con una API HTTP.
- **Códigos:** `400` si el endpoint está vacío, `404` si no existe y `200` si todo va bien.
- **Validación antes de esperar.** Un endpoint vacío se rechaza al instante. La espera simula el viaje a la red y solo tiene sentido en una petición válida.
- **Latencia simulada** con `setTimeout` envuelto en una promesa (`esperar`), de 300 ms. La función es `async` y espera con `await`, sin bloquear el resto del programa.
- **Base de datos:** un `Record<string, unknown>` que asocia cada endpoint con su recurso. Se usa `unknown` y no `any`, porque no se sabe qué hay dentro y obliga a tratar el valor con cuidado.
- **`as T`.** El valor del diccionario es `unknown`, y para devolverlo como `T` hace falta una aserción. Es el único `as` del servicio y se justifica porque los datos son una simulación controlada.

## 6 Cómo ejecutarlo

```
npm install
npx tsx src/index.ts
npx tsc
```