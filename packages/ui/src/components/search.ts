/**
 * Pliega un texto para compararlo en una búsqueda: sin tildes ni mayúsculas,
 * así «Álvarez» y «alvarez» coinciden. Se pliegan los dos lados, el texto y lo
 * buscado. Es la comparación de todas las búsquedas de Elise; quien filtre sus
 * propios datos en memoria la usa para buscar igual.
 *
 * @example
 * ```ts
 * const termino = fold(texto.trim(), locale);
 * const visibles = filas.filter((fila) => fold(fila.nombre, locale).includes(termino));
 * ```
 */
export const fold = (text: string, locale?: string): string =>
  text.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase(locale);
