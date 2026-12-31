/**
 * Panel que sube desde el borde de abajo, para el teléfono. Se cierra
 * arrastrándolo hacia abajo desde la agarradera o la cabecera, tocando fuera o
 * con Escape, y mide lo que mide su contenido.
 *
 * @module
 */

import * as DialogPrimitive from "@radix-ui/react-dialog";
import * as React from "react";

import { cn } from "@/lib/cn";
import {
  DIALOG_BODY,
  DIALOG_DESCRIPTION,
  DIALOG_FOOTER,
  DIALOG_HEADER,
  DIALOG_TITLE,
  DRAWER_BODY,
  DRAWER_FOOTER,
  DRAWER_HEADER,
} from "@/lib/dialog-classes";
import { DrawerLayer, InDrawer } from "@/lib/drawer-layer";
import { useFocusReturn } from "@/lib/hooks/use-focus-return";
import { useElLabel } from "@/lib/i18n";

import { useThemeScope } from "./theme-scope";

const DISMISS_FRACTION = 1 / 3;
const FIELDS = "input:not([type=hidden]), textarea, select, [contenteditable=true]";
const NO_DRAG = "button, a, input, select, textarea, [data-drawer-no-drag]";
const ABOVE_KEYBOARD_CENTER = 0.28;
const DISMISS_VELOCITY = 0.5;
const VELOCITY_WINDOW = 100;

type DragHandlers = Pick<
  React.ComponentProps<"div">,
  "onPointerDown" | "onPointerMove" | "onPointerUp" | "onPointerCancel"
>;

const ChangeOpen = React.createContext<(open: boolean) => void>(() => {});
const IsOpen = React.createContext(false);
const Drag = React.createContext<DragHandlers>({});

/** Raíz del drawer. Guarda si está abierto. */
function Drawer({
  open: openProp,
  defaultOpen,
  onOpenChange,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Root>): React.JSX.Element {
  const [internal, setInternal] = React.useState(defaultOpen ?? false);
  const controlled = openProp !== undefined;
  const change = React.useCallback(
    (next: boolean) => {
      if (!controlled) setInternal(next);
      onOpenChange?.(next);
    },
    [controlled, onOpenChange],
  );
  const open = controlled ? openProp : internal;
  return (
    <ChangeOpen.Provider value={change}>
      <IsOpen.Provider value={open}>
        <DialogPrimitive.Root data-slot="drawer" open={open} onOpenChange={change} {...props} />
      </IsOpen.Provider>
    </ChangeOpen.Provider>
  );
}

/** El control que abre el drawer. */
function DrawerTrigger(
  props: React.ComponentProps<typeof DialogPrimitive.Trigger>,
): React.JSX.Element {
  return <DialogPrimitive.Trigger data-slot="drawer-trigger" {...props} />;
}

/** Cierra el drawer. */
function DrawerClose(props: React.ComponentProps<typeof DialogPrimitive.Close>): React.JSX.Element {
  return <DialogPrimitive.Close data-slot="drawer-close" {...props} />;
}

const focusPanel = (event: Event) => {
  event.preventDefault();
  (event.currentTarget as HTMLElement).focus();
};

const scrolls = (from: Element, panel: Element) => {
  for (let element: Element | null = from; element; element = element.parentElement) {
    const { overflowY } = getComputedStyle(element);
    if (
      element.tagName !== "INPUT" &&
      (overflowY === "auto" || overflowY === "scroll") &&
      element.scrollHeight > element.clientHeight
    ) {
      return true;
    }
    if (element === panel) break;
  }
  return false;
};

const translateY = (element: HTMLElement) => {
  const [, y = "0"] = getComputedStyle(element).translate.split(" ");
  return Number.parseFloat(y) || 0;
};

function useDrag(
  panel: React.RefObject<HTMLDivElement | null>,
  overlay: React.RefObject<HTMLDivElement | null>,
): DragHandlers {
  const changeOpen = React.useContext(ChangeOpen);
  const drag = React.useRef<{
    start: number;
    origin: number;
    samples: { y: number; t: number }[];
  } | null>(null);

  const place = (y: number, dragging: boolean) => {
    const element = panel.current;
    if (!element) return;
    element.style.transition = dragging ? "none" : "";
    element.style.translate = `0 ${y}px`;
    const shade = overlay.current;
    if (shade) {
      shade.style.transition = dragging ? "none" : "";
      shade.style.opacity = String(1 - Math.max(0, y) / element.offsetHeight);
    }
  };

  const release = (event: React.PointerEvent) => {
    const current = drag.current;
    const element = panel.current;
    drag.current = null;
    if (!current || !element) return;
    const y = translateY(element);
    const recent = current.samples.filter((s) => event.timeStamp - s.t <= VELOCITY_WINDOW);
    const first = recent[0] ?? current.samples[current.samples.length - 1];
    const elapsed = event.timeStamp - first.t;
    const velocity = elapsed > 0 ? (event.clientY - first.y) / elapsed : 0;
    const outside =
      event.type === "pointerup" &&
      Math.abs(event.clientY - current.start) < 4 &&
      current.start < element.getBoundingClientRect().top;
    if (outside || y > element.offsetHeight * DISMISS_FRACTION || velocity > DISMISS_VELOCITY) {
      changeOpen(false);
    } else {
      place(0, false);
    }
  };

  return {
    onPointerDown: (event) => {
      const element = panel.current;
      if (!element || event.button !== 0) return;
      if (event.target instanceof Element && event.target.closest(NO_DRAG)) return;
      const y = translateY(element);
      place(y, true);
      event.currentTarget.setPointerCapture(event.pointerId);
      drag.current = {
        start: event.clientY,
        origin: event.clientY - y,
        samples: [{ y: event.clientY, t: event.timeStamp }],
      };
    },
    onPointerMove: (event) => {
      const current = drag.current;
      if (!current) return;
      const raw = event.clientY - current.origin;
      place(raw < 0 ? raw * 0.2 : raw, true);
      current.samples.push({ y: event.clientY, t: event.timeStamp });
      if (current.samples.length > 20) current.samples.shift();
    },
    onPointerUp: release,
    onPointerCancel: release,
  };
}

/** El panel, con su agarradera arriba. */
function DrawerContent({
  ref,
  className,
  style,
  children,
  onOpenAutoFocus,
  onCloseAutoFocus,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content>): React.JSX.Element {
  const theme = useThemeScope();
  const focusReturn = useFocusReturn(onOpenAutoFocus ?? focusPanel, onCloseAutoFocus);
  const panel = React.useRef<HTMLDivElement | null>(null);
  const [element, setElement] = React.useState<HTMLDivElement | null>(null);
  const page = React.useRef(0);
  const setPanel = (node: HTMLDivElement | null) => {
    if (node && !panel.current) page.current = window.scrollY;
    panel.current = node;
    if (node) setElement(node);
    if (typeof ref === "function") ref(node);
    else if (ref) ref.current = node;
  };
  const overlay = React.useRef<HTMLDivElement>(null);
  const drag = useDrag(panel, overlay);
  const layer = React.useContext(DrawerLayer) === "popover" ? "z-popover" : undefined;
  const closeLabel = useElLabel("close");
  const open = React.useContext(IsOpen);

  React.useEffect(() => {
    const field = document.activeElement;
    if (open || !(field instanceof HTMLElement) || !field.matches(FIELDS)) return;
    if (!panel.current?.contains(field)) return;
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => field.blur());
    });
    return () => cancelAnimationFrame(frame);
  }, [open]);

  React.useEffect(() => {
    if (!element) return;
    let start = { x: 0, y: 0 };
    const touch = (event: TouchEvent) => {
      start = { x: event.touches[0].clientX, y: event.touches[0].clientY };
    };
    const hold = (event: TouchEvent) => {
      if (event.touches.length !== 1 || !(event.target instanceof Element)) return;
      const { clientX, clientY } = event.touches[0];
      const vertical = Math.abs(clientY - start.y) > Math.abs(clientX - start.x);
      if (vertical && event.cancelable && !scrolls(event.target, element)) event.preventDefault();
    };
    element.addEventListener("touchstart", touch, { passive: true });
    element.addEventListener("touchmove", hold, { passive: false });
    return () => {
      element.removeEventListener("touchstart", touch);
      element.removeEventListener("touchmove", hold);
    };
  }, [element]);

  React.useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport || !element) return;
    const typing = (element: HTMLElement) => {
      const field = document.activeElement;
      return field instanceof HTMLElement && element.contains(field) && field.matches(FIELDS)
        ? field
        : null;
    };
    const reveal = () => {
      const element = panel.current;
      const field = element && typing(element);
      const scroller = element?.querySelector<HTMLElement>("[data-slot=drawer-scroll]");
      if (!field || !scroller) return;
      const footer = scroller.querySelector("[data-slot=drawer-footer]");
      const top = scroller.getBoundingClientRect().top;
      const bottom = (footer ?? scroller).getBoundingClientRect()[footer ? "top" : "bottom"];
      const fields = [...scroller.querySelectorAll<HTMLElement>(FIELDS)];
      const index = fields.indexOf(field);
      const own = field.getBoundingClientRect();
      const before = fields[index - 1]?.getBoundingClientRect() ?? own;
      const after = fields[index + 1]?.getBoundingClientRect() ?? own;
      const from = Math.min(own.top, (before.top + before.bottom) / 2);
      const to = Math.max(own.bottom, (after.top + after.bottom) / 2);
      if (to - from > bottom - top) {
        if (own.bottom > bottom || own.top < top) scroller.scrollTop += own.top - top - 16;
      } else if (to > bottom) scroller.scrollTop += to - bottom + 16;
      else if (from < top) scroller.scrollTop -= top - from + 16;
    };
    let shifted: number | null = null;
    const follow = () => {
      const element = panel.current;
      if (!element) return;
      const field = typing(element);
      if (field) shifted = window.scrollY;
      else if (shifted !== null) {
        if (window.scrollY === shifted) window.scrollTo({ top: page.current });
        shifted = null;
      }
      if (element.dataset.state === "closed") return;
      const covered = field ? window.innerHeight - viewport.height - viewport.offsetTop : 0;
      element.style.transform = covered > 0 ? `translateY(${-covered}px)` : "";
      element.style.maxHeight = covered > 0 ? `${viewport.height - 8}px` : "";
      element.style.paddingBottom = covered > 0 ? "0px" : "";
    };
    const settle = () => {
      if (panel.current && typing(panel.current)) {
        window.scrollTo({ top: page.current, behavior: "instant" });
      }
      follow();
      reveal();
    };
    /* Safari mide el campo al enfocarlo y desplaza la página para centrarlo sobre el teclado.
       Durante esa medida se le muestra ya centrado; vuelve a su sitio antes de pintarse. */
    const holdPage = (field: Element) => {
      const element = panel.current;
      if (!element || element.style.transform || navigator.maxTouchPoints === 0) return;
      const { top, height } = field.getBoundingClientRect();
      const center = window.innerHeight * ABOVE_KEYBOARD_CENTER;
      element.style.transition = "none";
      element.style.transform = `translateY(${center - top - height / 2}px)`;
      requestAnimationFrame(() => {
        element.style.transform = "";
        void element.offsetHeight;
        element.style.transition = "";
      });
    };
    const enter = (event: FocusEvent) => {
      if (!(event.target instanceof Element) || !event.target.matches(FIELDS)) return;
      settle();
      if (element.contains(event.target)) holdPage(event.target);
    };
    const resized = (event: TransitionEvent) => {
      if (event.target === element && event.propertyName === "max-height") reveal();
    };
    follow();
    element.addEventListener("transitionend", resized);
    viewport.addEventListener("resize", settle);
    viewport.addEventListener("scroll", follow);
    document.addEventListener("focusin", enter);
    return () => {
      element.removeEventListener("transitionend", resized);
      viewport.removeEventListener("resize", settle);
      viewport.removeEventListener("scroll", follow);
      document.removeEventListener("focusin", enter);
    };
  }, [element]);

  const dismiss = (
    <DialogPrimitive.Close data-slot="drawer-dismiss" tabIndex={-1} className="sr-only">
      {closeLabel}
    </DialogPrimitive.Close>
  );

  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay
        ref={overlay}
        data-slot="drawer-overlay"
        style={theme.variables}
        className={cn(
          theme.classes,
          "fixed inset-0 z-overlay bg-black/50 transition-opacity duration-(--duration-slow) ease-out data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:animate-in data-[state=open]:fade-in",
          layer,
        )}
      />
      <DialogPrimitive.Content
        ref={setPanel}
        data-slot="drawer-content"
        style={{ ...theme.variables, ...style }}
        className={cn(
          theme.classes,
          "fixed inset-x-0 bottom-0 z-modal flex max-h-[85dvh] flex-col rounded-t-xl border-t border-border bg-card pb-[env(safe-area-inset-bottom)] text-card-foreground shadow-xl transition-[translate,transform,max-height] duration-(--duration-slow) ease-out outline-none after:absolute after:inset-x-0 after:top-full after:h-[50dvh] after:bg-inherit data-[state=closed]:animate-out data-[state=closed]:duration-(--duration-base) data-[state=closed]:slide-out-to-bottom data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom md:mx-auto md:max-w-[620px] md:border-x md:after:-inset-x-px",
          layer,
          className,
        )}
        {...props}
        {...focusReturn}
      >
        {dismiss}
        <div
          data-slot="drawer-handle"
          aria-hidden="true"
          className="relative flex h-5 shrink-0 cursor-grab touch-none justify-center pt-2 before:absolute before:inset-x-0 before:bottom-0 before:h-touch active:cursor-grabbing"
          {...drag}
        >
          <div className="h-1.5 w-12 rounded-full bg-border-strong" />
        </div>
        <div
          data-slot="drawer-scroll"
          className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain"
        >
          <Drag.Provider value={drag}>
            <InDrawer.Provider value={true}>{children}</InDrawer.Provider>
          </Drag.Provider>
        </div>
        {dismiss}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

/** La cabecera, que se desplaza con el contenido. También arrastra el drawer. */
function DrawerHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element {
  const drag = React.useContext(Drag);
  return (
    <div
      data-slot="drawer-header"
      className={cn(DIALOG_HEADER, DRAWER_HEADER, className)}
      {...drag}
      {...props}
    />
  );
}

/** El cuerpo. Se desplaza junto con la cabecera. */
function DrawerBody({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element {
  return (
    <div data-slot="drawer-body" className={cn(DIALOG_BODY, DRAWER_BODY, className)} {...props} />
  );
}

/** El pie fijo abajo, con las acciones en una fila. */
function DrawerFooter({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element {
  return (
    <div
      data-slot="drawer-footer"
      className={cn(DIALOG_FOOTER, DRAWER_FOOTER, className)}
      {...props}
    />
  );
}

/** El título, que anuncia el lector de pantalla al abrirla. */
function DrawerTitle({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>): React.JSX.Element {
  return (
    <DialogPrimitive.Title
      data-slot="drawer-title"
      className={cn(DIALOG_TITLE, "text-foreground", className)}
      {...props}
    />
  );
}

/** La bajada del título. */
function DrawerDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>): React.JSX.Element {
  return (
    <DialogPrimitive.Description
      data-slot="drawer-description"
      className={cn(DIALOG_DESCRIPTION, className)}
      {...props}
    />
  );
}

export {
  Drawer,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerBody,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
};
