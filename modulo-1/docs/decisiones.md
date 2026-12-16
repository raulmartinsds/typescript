# Decisiones de diseño: módulo 1

Funciones estadísticas en `src/math-utils.ts`, con TypeScript en modo estricto.

## 1. Casos límite: devolver `null`

`calcularMedia` y `calcularMediana` devuelven `number | null`. La media o la mediana de un array vacío no existe, y la alternativa habría sido hacer `0 / 0`, que da `NaN`: un valor de tipo `number` que se propaga por los cálculos sin avisar. Con `null`, el tipo obliga a quien llama a tratar el caso. El compilador da el error `possibly 'null'` si se usa el resultado sin comprobarlo.

## 2. No modificar los datos de entrada

`calcularMediana` ordena una copia (`[...datos].sort(...)`), porque `sort` modifica el array sobre el que se llama. Una función que calcula un valor no debe tener efectos secundarios sobre sus argumentos. `calcularMedia` solo lee el array, así que no necesita copia, y `filtrarAtipicos` devuelve siempre un array nuevo.

## 3. Qué significa un valor atípico

El enunciado solo da la firma `filtrarAtipicos(array, limite)`. He decidido que un valor es atípico si se aleja de la media **más de `limite` desviaciones típicas**. La función devuelve los datos sin esos valores.

- **Desviación poblacional.** Divido entre `n` y no entre `n - 1`, porque se trata el array como el conjunto completo y no como una muestra.
- **`limite` por defecto: 2.** Es el criterio más habitual.
- **`limite <= 0` lanza `RangeError`.** Es un error de quien llama, y no tiene sentido devolver un resultado inventado.
- **Array vacío:** devuelve `[]`.
- **Desviación 0** (todos los valores iguales): se devuelve una copia, porque ninguno es atípico y se evita dividir entre 0.

Ejemplo con `[10, 12, 11, 13, 12, 11, 10, 95]`:

| Medida | Resultado |
|---|---|
| Media con el atípico | 21,75 |
| Mediana | 11,5 |
| `filtrarAtipicos(datos)` | `[10, 12, 11, 13, 12, 11, 10]` |
| Media sin el atípico | aprox. 11,29 |

El 95 desplaza mucho la media, mientras que la mediana apenas lo nota.

## 4. Reutilización

`filtrarAtipicos` usa `calcularMedia` y `calcularDesviacionTipica` en lugar de repetir las sumas, y cada función hace una sola cosa.

## 5. Limitaciones

- **Pocos datos:** con `[4, 8, 15, 16, 23, 42]` y límite 2 no se elimina nada, porque el 42 está a 1,95 desviaciones. Con muy pocos datos, este método casi nunca detecta atípicos.
- **Pruebas:** se verifica con datos de prueba en `index.ts`.
- En `catch`, `index.ts` usa `(error as Error)`, una aserción que solo se justifica porque TypeScript trata el error como `unknown`.