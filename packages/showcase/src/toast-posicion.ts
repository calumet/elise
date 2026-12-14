import type { ToasterProps } from "@calumet/elise-toasts";
import * as React from "react";

/* La demo del toast elige la posición y el `Toaster` de la raíz la lee. */
export type Posicion = NonNullable<ToasterProps["position"]>;

let actual: Posicion = "bottom-center";
const avisos = new Set<() => void>();

export const ponerPosicionToast = (posicion: Posicion) => {
  actual = posicion;
  avisos.forEach((avisar) => avisar());
};

export const usePosicionToast = (): Posicion =>
  React.useSyncExternalStore(
    (avisar) => {
      avisos.add(avisar);
      return () => avisos.delete(avisar);
    },
    () => actual,
    () => actual,
  );
