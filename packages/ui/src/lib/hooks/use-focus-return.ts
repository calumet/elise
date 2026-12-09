/**
 * A dónde vuelve el foco al cerrar un diálogo.
 *
 * Radix lo devuelve al `Dialog.Trigger`, o al elemento que lo tenía al abrirse.
 * Un diálogo que se abre desde un ítem de menú no tiene ninguno de los dos: el
 * ítem se desmontó con el menú, y el foco cae al `<body>`. La guía de WAI-ARIA
 * pide entonces otro elemento que siga el flujo, y Headless UI y Base UI lo
 * resuelven con un historial de foco: el más reciente que siga en la página,
 * que en ese caso es el botón del menú.
 *
 * @module
 */

import * as React from "react";

const HISTORY_SIZE = 10;
const FOCUSABLE = "button, a[href], input, select, textarea, summary, [tabindex]";

const history: HTMLElement[] = [];

const remember = (element: Element | null): void => {
  if (!(element instanceof HTMLElement) || element === document.body) return;
  const index = history.indexOf(element);
  if (index !== -1) history.splice(index, 1);
  history.push(element);
  if (history.length > HISTORY_SIZE) history.shift();
};

/* Se instala al cargar el módulo y no al montar el primer diálogo: el botón del
   menú se pulsa antes de que exista ninguno. Un clic cuenta además del foco,
   porque Safari no enfoca los botones al pulsarlos. */
if (typeof document !== "undefined") {
  document.addEventListener("focusin", (event) => remember(event.target as Element), true);
  document.addEventListener(
    "pointerdown",
    (event) => remember((event.target as Element | null)?.closest?.(FOCUSABLE) ?? null),
    true,
  );
}

const canReceiveFocus = (element: HTMLElement | null, content: Node | null): boolean =>
  element !== null &&
  element.isConnected &&
  element !== document.body &&
  !content?.contains(element) &&
  !element.matches(":disabled");

const latest = (content: Node | null): HTMLElement | undefined => {
  for (let i = history.length - 1; i >= 0; i--) {
    if (canReceiveFocus(history[i], content)) return history[i];
  }
  return undefined;
};

/* El `Dialog.Trigger` de Radix apunta al panel con `aria-controls`. */
const triggerOf = (content: Element | null): HTMLElement | null =>
  content?.id
    ? document.querySelector<HTMLElement>(`[aria-controls="${CSS.escape(content.id)}"]`)
    : null;

type AutoFocusHandler = (event: Event) => void;

/**
 * Los manejadores de apertura y cierre del `Content` de un diálogo. Al cerrar,
 * corre primero el del consumidor, y si ese ya decidió a dónde va el foco
 * (`preventDefault`), no hace nada más. Si nada sigue en la página, deja que
 * Radix haga lo suyo.
 */
export function useFocusReturn(
  onOpenAutoFocus?: AutoFocusHandler,
  onCloseAutoFocus?: AutoFocusHandler,
): { onOpenAutoFocus: AutoFocusHandler; onCloseAutoFocus: AutoFocusHandler } {
  const opener = React.useRef<HTMLElement | null>(null);

  return {
    onOpenAutoFocus: (event) => {
      // Radix avisa antes de mover el foco, así que todavía es el de quien abrió.
      opener.current = document.activeElement as HTMLElement | null;
      onOpenAutoFocus?.(event);
    },
    onCloseAutoFocus: (event) => {
      onCloseAutoFocus?.(event);
      if (event.defaultPrevented) return;

      // El orden de Base UI: el disparador, quien abrió y, si ninguno sigue, el historial.
      const content = event.target as Element | null;
      const target =
        [triggerOf(content), opener.current].find((element) => canReceiveFocus(element, content)) ??
        latest(content);
      if (!target) return;

      event.preventDefault();
      target.focus();
    },
  };
}
