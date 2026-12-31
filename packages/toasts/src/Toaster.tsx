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
  "bottom-[calc(var(--el-save-bar-franja,0px)+var(--spacing)*4)] max-h-[calc(100dvh-var(--el-save-bar-franja,0px)-var(--spacing)*8)] [overflow-clip-margin:calc(var(--spacing)*4)] [body:has([data-slot=save-bar])_&]:transition-[bottom] [body:has([data-slot=save-bar])_&]:duration-(--duration-base) [body:has([data-slot=save-bar])_&]:ease-out";

const VISIBLE = 3;
const GAP = 8;
const PEEK = 12;
const SHRINK = 0.05;
const FADE = 14;

type Item = ToastEvent & { closed?: boolean };

const viewportPosition = (position: Position) => {
  switch (position) {
    case "top-right":
      return "right-4 top-4";
    case "top-left":
      return "left-4 top-4";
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
 * app; sin él, `toast()` no muestra nada. Los tres más nuevos se ven en una pila,
 * con el último delante, que se despliega al apuntarla, al tocarla o al llevarle
 * el foco. Los anteriores siguen abiertos, ocultos, hasta que se cierran o vuelve
 * a haber sitio.
 */
export const Toaster = ({ position = "bottom-center" }: ToasterProps): React.JSX.Element => {
  const [toasts, setToasts] = React.useState<Item[]>([]);
  const [heights, setHeights] = React.useState<Record<string, number>>({});
  const [expanded, setExpanded] = React.useState(false);
  const viewport = React.useRef<HTMLOListElement>(null);
  const top = position.startsWith("top");

  const open = toasts.filter((item) => !item.closed).reverse();
  const shown = open.slice(0, VISIBLE);
  if (expanded && shown.length === 0) setExpanded(false);
  const spread = expanded && shown.length > 1;
  const front = shown.length > 0 ? (heights[shown[0].id] ?? 0) : 0;
  const total = shown.reduce((sum, item) => sum + (heights[item.id] ?? 0) + GAP, -GAP);

  const measure = React.useCallback((id: string, height: number) => {
    setHeights((current) => (current[id] === height ? current : { ...current, [id]: height }));
  }, []);
  const remove = React.useCallback((id: string) => {
    setToasts((current) => current.filter((item) => item.id !== id));
    setHeights(({ [id]: _, ...rest }) => rest);
  }, []);

  /* Ocultar un toast con el foco adentro lo tiraría a `body`; vuelve al viewport, como al cerrar. */
  React.useLayoutEffect(() => {
    const focused = document.activeElement;
    if (focused?.closest("[data-slot=toast-viewport] li[hidden]")) viewport.current?.focus();
  }, [toasts]);

  React.useEffect(() => {
    const unsubscribeToast = onToast((toast) =>
      setToasts((current) => [...current.filter((item) => item.id !== toast.id), toast]),
    );
    const unsubscribeDismiss = onDismiss((id) =>
      setToasts((current) => {
        const target = id ?? current.find((item) => !item.closed)?.id;
        return current.map((item) => (item.id === target ? { ...item, closed: true } : item));
      }),
    );
    return () => {
      unsubscribeToast();
      unsubscribeDismiss();
    };
  }, []);

  /* En el DOM y no por props: los toasts llegan al viewport por un portal y sus eventos de React no pasan por él. */
  React.useEffect(() => {
    const list = viewport.current;
    if (!list) return;
    const hover = (event: PointerEvent) => {
      if (event.pointerType === "mouse") setExpanded(event.type === "pointerenter");
    };
    const focus = (event: FocusEvent) => {
      if ((event.target as Element).matches(":focus-visible")) setExpanded(true);
      else if (event.target === list) requestAnimationFrame(() => list.blur());
    };
    const blur = (event: FocusEvent) => {
      if (list.contains(event.relatedTarget as Node | null) || list.matches(":hover")) return;
      setExpanded(false);
    };
    const tap = (event: MouseEvent) => {
      if (!(event.target as Element).closest("button, a")) setExpanded(true);
    };
    list.addEventListener("pointerenter", hover);
    list.addEventListener("pointerleave", hover);
    list.addEventListener("focusin", focus);
    list.addEventListener("focusout", blur);
    list.addEventListener("click", tap);
    return () => {
      list.removeEventListener("pointerenter", hover);
      list.removeEventListener("pointerleave", hover);
      list.removeEventListener("focusin", focus);
      list.removeEventListener("focusout", blur);
      list.removeEventListener("click", tap);
    };
  }, []);

  React.useEffect(() => {
    if (!expanded) return;
    const outside = (event: PointerEvent) => {
      if (!viewport.current?.contains(event.target as Node)) setExpanded(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [expanded]);

  return (
    <ToastProvider swipeDirection="right">
      {toasts.map((item, index) => {
        const depth = toasts.slice(index + 1).filter((other) => !other.closed).length;
        const newer = open.slice(0, depth);
        const offset = spread
          ? newer.reduce((sum, other) => sum + (heights[other.id] ?? 0) + GAP, 0)
          : depth * PEEK;
        const scale = spread ? 1 : 1 - depth * SHRINK;
        const height = heights[item.id];
        return (
          <ToastItem
            key={item.id}
            item={item}
            top={top}
            /* Tres a la vista; con textos cortos, más no caben sobre la barra en un móvil.
               Los demás esperan ocultos a que se cierre uno de los nuevos o a su tiempo. */
            hidden={depth >= VISIBLE}
            covered={depth > 0 && !spread}
            onHeight={measure}
            onRemove={remove}
            style={{
              height: depth > 0 && !spread ? front : height,
              transform: `translateY(${top ? offset : -offset}px) scale(${scale})`,
              transformOrigin: top ? "bottom" : "top",
              backgroundColor: spread
                ? undefined
                : `color-mix(in oklch, var(--inverse-foreground) ${depth * FADE}%, var(--inverse))`,
            }}
          />
        );
      })}
      <ToastViewport
        ref={viewport}
        data-expanded={spread ? "" : undefined}
        style={{ height: spread ? total : front }}
        className={`fixed z-toast outline-none ${spread ? "overflow-y-clip" : "pointer-events-none"} ${viewportPosition(position)}`}
      />
    </ToastProvider>
  );
};

function ToastItem({
  item,
  top,
  hidden,
  covered,
  style,
  onHeight,
  onRemove,
}: {
  item: Item;
  top: boolean;
  hidden: boolean;
  covered: boolean;
  style: React.CSSProperties;
  onHeight: (id: string, height: number) => void;
  onRemove: (id: string) => void;
}): React.JSX.Element {
  const closeLabel = useElLabel("close");
  const [content, setContent] = React.useState<HTMLDivElement | null>(null);
  const { id } = item;

  React.useLayoutEffect(() => {
    const box = content?.parentElement;
    if (!content || !box || hidden) return;
    const report = () => {
      const { paddingTop, paddingBottom, borderTopWidth, borderBottomWidth } =
        getComputedStyle(box);
      const frame = [paddingTop, paddingBottom, borderTopWidth, borderBottomWidth];
      onHeight(
        id,
        frame.reduce((sum, side) => sum + parseFloat(side), content.offsetHeight),
      );
    };
    report();
    const observer = new ResizeObserver(report);
    observer.observe(content);
    return () => observer.disconnect();
  }, [content, hidden, id, onHeight]);

  const gone = item.closed && hidden;
  React.useEffect(() => {
    if (gone) onRemove(id);
  }, [gone, id, onRemove]);

  return (
    <Toast
      open={!item.closed}
      hidden={hidden}
      duration={item.duration}
      onOpenChange={(open: boolean) => {
        if (!open) dismiss(id);
      }}
      onAnimationEnd={(event) => {
        if (item.closed && event.target === event.currentTarget) onRemove(id);
      }}
      style={style}
      /* Invertido: el aviso llega encima de una pantalla llena de tarjetas,
         y otra tarjeta blanca más se confunde con ellas.
         Invertirlo lo despega sin recurrir a un color de estado, que aquí
         significaría otra cosa. Radio de 8px y 12 de relleno. */
      className={`${INVERSE_SURFACE} ${top ? "top-0 data-[state=open]:slide-in-from-top-3" : "bottom-0 data-[state=open]:slide-in-from-bottom-3"} group pointer-events-auto absolute inset-x-0 flex w-full max-w-md flex-col gap-2 rounded-md p-3 pr-12 shadow-lg transition-[transform,translate,height,background-color] duration-(--duration-slow) ease-out data-[state=closed]:not-data-[swipe=end]:animate-toast-out data-[state=open]:animate-in data-[state=open]:fade-in data-[swipe=cancel]:translate-x-0 data-[swipe=end]:animate-swipe-out data-[swipe=move]:translate-x-(--radix-toast-swipe-move-x) data-[swipe=move]:duration-0`}
    >
      <div
        ref={setContent}
        className={`flex items-start gap-2 pr-2 transition-opacity duration-(--duration-base) ease-out ${covered ? "opacity-0" : ""}`}
      >
        <ToastIcon variant={item.variant} />
        <div className="flex-1 space-y-1">
          <ToastTitle className="text-sm font-semibold wrap-anywhere">{item.title}</ToastTitle>
          <ToastDescription className="text-sm wrap-anywhere text-muted-foreground">
            {item.description}
          </ToastDescription>
          {item.actionLabel && item.action ? (
            <Link
              asChild
              tone="neutral"
              underline="hover"
              className="inline-flex min-h-8 items-center text-sm font-medium"
            >
              <button type="button" onClick={item.action}>
                {item.actionLabel}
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
  );
}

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
  return <Icon className="mt-px size-icon-lg shrink-0" style={{ color }} aria-hidden />;
}
