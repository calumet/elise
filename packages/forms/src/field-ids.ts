import type { Control, FieldValues } from "react-hook-form";

/* El id del control de cada campo, por formulario y por nombre. Lo anota
   `FormField` y lo lee `FormErrorSummary` para enlazar cada error a su campo;
   react-hook-form no expone el elemento, solo un envoltorio con `focus`. */
const ids = new WeakMap<object, Map<string, string>>();

export const fieldIdsOf = <T extends FieldValues, U>(
  control: Control<T, unknown, U>,
): Map<string, string> => {
  let map = ids.get(control);
  if (!map) {
    map = new Map();
    ids.set(control, map);
  }
  return map;
};
