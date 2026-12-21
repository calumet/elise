/** Las clases del velo. Están sueltas para que Sheet y AlertDialog usen exactamente el mismo. */
export const DIALOG_OVERLAY =
  "fixed inset-0 z-overlay bg-black/50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:fade-in";

/** Las clases del panel centrado, con su animación de entrada y de salida. */
export const DIALOG_PANEL =
  "fixed left-1/2 top-1/2 z-modal flex max-h-[min(90vh,40rem)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-xl outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:fade-in data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95";

/* Las tres zonas llevan el mismo relleno de 16 en los cuatro lados. Antes eran
   20 a los costados y 16 arriba y abajo, y esos 4px de más eran los únicos de
   todo el diálogo que no salían de la escala. */
/** Las clases de la cabecera, con el relleno común a las tres zonas. */
export const DIALOG_HEADER =
  "flex shrink-0 flex-col gap-1 border-b border-border bg-muted p-4 text-left";
/** Las clases del cuerpo, que es la única zona que desplaza. */
export const DIALOG_BODY = "min-h-0 flex-1 overflow-y-auto p-4";
/* Sin cuerpo la cabecera y el pie se tocan, y el filete de arriba sobra: ya está el de ella. */
/* Blanco: con el gris de la cabecera también aquí, una confirmación corta
   quedaba gris entera. Solo la cabecera se separa del resto. */
/** Las clases del pie, donde van las acciones. */
export const DIALOG_FOOTER =
  "flex shrink-0 flex-col-reverse gap-2 border-t border-border p-4 sm:flex-row sm:justify-end [[data-slot$=-header]+&]:border-t-0";

/** Las clases del título. */
export const DIALOG_TITLE = "text-lg font-semibold tracking-tight wrap-anywhere";
/** Las clases de la descripción. */
export const DIALOG_DESCRIPTION = "text-base text-muted-foreground leading-relaxed wrap-anywhere";

/** Lo que cambia en el `Drawer`: la cabecera y el cuerpo se desplazan juntos y el pie queda fijo abajo, en una fila. */
export const DRAWER_HEADER = "touch-none border-b-0 bg-transparent pt-1 pb-0";
/** El cuerpo del `Drawer`. */
export const DRAWER_BODY = "flex-none overflow-visible";
/** El pie del `Drawer`. */
export const DRAWER_FOOTER =
  "sticky bottom-0 z-10 flex-row border-t-0 bg-card px-4 py-2 *:min-w-0 *:flex-1";
