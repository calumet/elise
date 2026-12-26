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

const SETTLE = "var(--duration-slow) var(--ease-out)";
const DISMISS_FRACTION = 1 / 3;
const FIELDS = "input:not([type=hidden]), textarea, select, [contenteditable=true]";
const NO_DRAG = "button, a, input, select, textarea, [data-drawer-no-drag]";
const DISMISS_VELOCITY = 0.5;
const VELOCITY_WINDOW = 100;

type DragHandlers = Pick<
  React.ComponentProps<"div">,
  "onPointerDown" | "onPointerMove" | "onPointerUp" | "onPointerCancel"
>;

const ChangeOpen = React.createContext<(open: boolean) => void>(() => {});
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
  return (
    <ChangeOpen.Provider value={change}>
      <DialogPrimitive.Root
        data-slot="drawer"
        open={controlled ? openProp : internal}
        onOpenChange={change}
        {...props}
      />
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

  const place = (y: number, transition: string) => {
    const element = panel.current;
    if (!element) return;
    element.style.transition = transition === "none" ? "none" : `translate ${transition}`;
    element.style.translate = `0 ${y}px`;
    const shade = overlay.current;
    if (shade) {
      shade.style.transition = transition === "none" ? "none" : `opacity ${transition}`;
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
      place(0, SETTLE);
    }
  };

  return {
    onPointerDown: (event) => {
      const element = panel.current;
      if (!element || event.button !== 0) return;
      if (event.target instanceof Element && event.target.closest(NO_DRAG)) return;
      const y = translateY(element);
      place(y, "none");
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
      place(raw < 0 ? raw * 0.2 : raw, "none");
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
  const focusReturn = useFocusReturn(onOpenAutoFocus, onCloseAutoFocus);
  const panel = React.useRef<HTMLDivElement | null>(null);
  const page = React.useRef(0);
  const setPanel = (node: HTMLDivElement | null) => {
    if (node && !panel.current) page.current = window.scrollY;
    panel.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) ref.current = node;
  };
  const overlay = React.useRef<HTMLDivElement>(null);
  const drag = useDrag(panel, overlay);
  const layer = React.useContext(DrawerLayer) === "popover" ? "z-popover" : undefined;
  const closeLabel = useElLabel("close");

  React.useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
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
    const follow = () => {
      const element = panel.current;
      if (!element || element.dataset.state === "closed") return;
      const field = typing(element);
      if (field && window.scrollY !== page.current) window.scrollTo({ top: page.current });
      const covered = field ? window.innerHeight - viewport.height - viewport.offsetTop : 0;
      element.style.bottom = `${Math.max(0, covered)}px`;
      element.style.maxHeight = covered > 0 ? `${viewport.height - 8}px` : "";
      element.style.paddingBottom = covered > 0 ? "0px" : "";
    };
    const settle = () => {
      follow();
      reveal();
    };
    const enter = (event: FocusEvent) => {
      if (event.target instanceof Element && event.target.matches(FIELDS)) settle();
    };
    follow();
    viewport.addEventListener("resize", settle);
    viewport.addEventListener("scroll", follow);
    document.addEventListener("focusin", enter);
    return () => {
      viewport.removeEventListener("resize", settle);
      viewport.removeEventListener("scroll", follow);
      document.removeEventListener("focusin", enter);
    };
  }, []);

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
          "fixed inset-x-0 bottom-0 z-modal flex max-h-[85dvh] flex-col rounded-t-xl border-t border-border bg-card pb-[env(safe-area-inset-bottom)] text-card-foreground shadow-xl transition-[translate] duration-(--duration-slow) ease-out outline-none after:absolute after:inset-x-0 after:top-full after:h-[50dvh] after:bg-inherit data-[state=closed]:animate-out data-[state=closed]:duration-(--duration-base) data-[state=closed]:slide-out-to-bottom data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom md:mx-auto md:max-w-[620px] md:border-x md:after:-inset-x-px",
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
