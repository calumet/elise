import { TriangleAlert, Info, CircleX, X, CircleCheck } from "@calumet/elise-icons";
import { INVERSE_SURFACE } from "@calumet/elise-ui/box";
import { Link } from "@calumet/elise-ui/link";
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@calumet/elise-ui/toast";
import * as React from "react";

import { dismiss, onDismiss, onToast, type ToastEvent } from "./bus";
import { useElLabel } from "./i18n";

type Position = "bottom-center" | "top-left" | "top-right" | "bottom-left" | "bottom-right";

/** Props de {@link Toaster}. */
export type ToasterProps = {
  /** Dónde se apilan los toasts. Por defecto `"bottom-center"`, lejos de la cabecera y sus acciones. */
  position?: Position;
};

/* Tinta y no relleno: el relleno lleva texto blanco encima. */
const iconColor = {
  info: "var(--info-subtle-foreground)",
  alert: "var(--warning-subtle-foreground)",
  error: "var(--destructive-subtle-foreground)",
  success: "var(--success-subtle-foreground)",
};

/* Abajo, el toast sube por encima de la franja que publica una `SaveBar` flotante.
   Solo anima la subida: al irse la barra baja de golpe, y el toast de «guardado»
   que llega con ella no entra deslizándose. Si los toasts no caben encima,
   se recortan los más viejos por arriba y la barra sigue a la vista. */
const ABOVE_SAVE_BAR =
  "bottom-[calc(var(--el-save-bar-franja,0px)+var(--spacing)*4)] max-h-[calc(100dvh-var(--el-save-bar-franja,0px)-var(--spacing)*8)] justify-end overflow-y-clip [overflow-clip-margin:calc(var(--spacing)*4)] [body:has([data-slot=save-bar])_&]:transition-[bottom] [body:has([data-slot=save-bar])_&]:duration-(--duration-base) [body:has([data-slot=save-bar])_&]:ease-out";

const VISIBLE = 3;

const viewportPosition = (position: Position) => {
  switch (position) {
    case "top-right":
      return "right-4 top-4 max-h-screen";
    case "top-left":
      return "left-4 top-4 max-h-screen";
    case "bottom-left":
      return `left-4 right-auto top-auto ${ABOVE_SAVE_BAR}`;
    case "bottom-right":
      return `right-4 top-auto ${ABOVE_SAVE_BAR}`;
    case "bottom-center":
    default:
      return `left-1/2 right-auto top-auto -translate-x-1/2 ${ABOVE_SAVE_BAR}`;
  }
};

/**
 * Escucha el bus y dibuja los toasts. Se monta una sola vez, en la raíz de la
 * app; sin él, `toast()` no muestra nada. Muestra los tres más nuevos; los
 * anteriores siguen abiertos, ocultos, hasta que se cierran o vuelve a haber
 * sitio.
 */
export const Toaster = ({ position = "bottom-center" }: ToasterProps): React.JSX.Element => {
  const [toasts, setToasts] = React.useState<ToastEvent[]>([]);
  const closeLabel = useElLabel("close");
  const viewport = React.useRef<HTMLOListElement>(null);

  /* Ocultar un toast con el foco adentro lo tiraría a `body`; vuelve al viewport, como al cerrar. */
  React.useLayoutEffect(() => {
    const focused = document.activeElement;
    if (focused?.closest("[data-slot=toast-viewport] li[hidden]")) viewport.current?.focus();
  }, [toasts]);

  React.useEffect(() => {
    const unsubscribeToast = onToast((toast) => setToasts((current) => [...current, toast]));
    const unsubscribeDismiss = onDismiss((id) =>
      setToasts((current) => (id ? current.filter((t) => t.id !== id) : current.slice(1))),
    );
    return () => {
      unsubscribeToast();
      unsubscribeDismiss();
    };
  }, []);

  return (
    <ToastProvider swipeDirection="right">
      {toasts.map((toastItem, index) => (
        <Toast
          /* Tres a la vista; con textos cortos, más no caben sobre la barra en un móvil.
             Los demás esperan ocultos a que se cierre uno de los nuevos o a su tiempo. */
          hidden={index < toasts.length - VISIBLE}
          key={toastItem.id}
          duration={toastItem.duration}
          onOpenChange={(open: boolean) => {
            if (!open) dismiss(toastItem.id);
          }}
          /* Invertido: el aviso llega encima de una pantalla llena de tarjetas,
             y otra tarjeta blanca más se confunde con ellas.
             Invertirlo lo despega sin recurrir a un color de estado, que aquí
             significaría otra cosa. Radio de 8px y 12 de relleno. */
          className={`${INVERSE_SURFACE} group pointer-events-auto relative flex w-full max-w-md flex-col gap-2 rounded-md p-3 pr-12 shadow-lg transition data-[state=closed]:animate-out data-[state=open]:animate-in data-[swipe=cancel]:translate-x-0 data-[swipe=cancel]:duration-200 data-[swipe=end]:animate-swipe-out data-[swipe=move]:translate-x-(--radix-toast-swipe-move-x)`}
        >
          <div className="flex items-start gap-2 pr-2">
            <ToastIcon variant={toastItem.variant} />
            <div className="flex-1 space-y-1">
              <ToastTitle className="text-sm font-semibold wrap-anywhere">
                {toastItem.title}
              </ToastTitle>
              <ToastDescription className="text-sm wrap-anywhere text-muted-foreground">
                {toastItem.description}
              </ToastDescription>
              {toastItem.actionLabel && toastItem.action ? (
                <Link
                  asChild
                  tone="neutral"
                  underline="hover"
                  className="inline-flex min-h-8 items-center text-sm font-medium"
                >
                  <button type="button" onClick={toastItem.action}>
                    {toastItem.actionLabel}
                  </button>
                </Link>
              ) : null}
            </div>
            <ToastClose
              className="absolute top-2 right-2 inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition hover:text-foreground focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-1 focus-visible:ring-offset-transparent focus-visible:outline-none"
              aria-label={closeLabel}
            >
              <X className="size-icon-md" aria-hidden />
            </ToastClose>
          </div>
        </Toast>
      ))}
      <ToastViewport
        ref={viewport}
        className={`pointer-events-none fixed z-toast flex flex-col gap-2 outline-none ${viewportPosition(position)}`}
      />
    </ToastProvider>
  );
};

function ToastIcon({ variant }: { variant: ToastEvent["variant"] }) {
  const color = iconColor[variant] ?? iconColor.info;
  const Icon =
    variant === "error"
      ? CircleX
      : variant === "alert"
        ? TriangleAlert
        : variant === "success"
          ? CircleCheck
          : Info;
  return (
    <div
      className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full"
      style={{ backgroundColor: `color-mix(in oklch, ${color} 15%, transparent)` }}
      aria-hidden
    >
      <Icon className="size-icon-lg" style={{ color }} />
    </div>
  );
}
