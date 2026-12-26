/**
 * Raíz del popover. Guarda si está abierto. En el teléfono se abre en un
 * `Drawer`.
 *
 * @module
 */

import * as PopoverPrimitive from "@radix-ui/react-popover";
import { Slot } from "@radix-ui/react-slot";
import * as React from "react";

import { cn } from "@/lib/cn";
import { DrawerLayer } from "@/lib/drawer-layer";
import { useIsMobile } from "@/lib/hooks/use-mobile";
import { POPOVER_PANEL } from "@/lib/surface";

import { Drawer, DrawerContent, DrawerTrigger } from "./drawer";
import { useThemeScope } from "./theme-scope";

/** El aspecto del panel, para lo que flota con su propio posicionador, como las barras de un editor. */
export { POPOVER_PANEL };

const DrawerMode = React.createContext<string | null>(null);

/** Raíz del popover. Guarda si está abierto, y en el teléfono es un `Drawer`. */
export function Popover({
  modal,
  open: openProp,
  defaultOpen,
  onOpenChange,
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Root>): React.JSX.Element {
  const mobile = useIsMobile();
  const triggerId = React.useId();
  const [internal, setInternal] = React.useState(defaultOpen ?? false);
  const controlled = openProp !== undefined;
  const open = controlled ? openProp : internal;
  const change = (next: boolean) => {
    if (!controlled) setInternal(next);
    onOpenChange?.(next);
  };
  if (!mobile) {
    return <PopoverPrimitive.Root modal={modal} open={open} onOpenChange={change} {...props} />;
  }
  return (
    <DrawerMode.Provider value={triggerId}>
      <DrawerLayer.Provider value="popover">
        <Drawer open={open} onOpenChange={change} {...props} />
      </DrawerLayer.Provider>
    </DrawerMode.Provider>
  );
}

/** El control que lo abre. */
export function PopoverTrigger(
  props: React.ComponentProps<typeof PopoverPrimitive.Trigger>,
): React.JSX.Element {
  const triggerId = React.useContext(DrawerMode);
  if (triggerId) return <DrawerTrigger id={triggerId} {...props} />;
  return <PopoverPrimitive.Trigger {...props} />;
}

/* Ancla el panel a un elemento sin que ese elemento controle la apertura. Hace
   falta cuando lo que abre el panel es otra cosa, por ejemplo un campo de
   búsqueda cuyo panel sigue abierto mientras haya texto. Con PopoverTrigger,
   pulsar el campo para seguir escribiendo lo cerraría. */
/**
 * Fija a qué elemento se ancla el panel, cuando no es el disparador. En el
 * teléfono el `Drawer` no se ancla a nada y es modal, así que el ancla no hace
 * nada y lo que queda detrás no se puede usar mientras esté abierto.
 */
export function PopoverAnchor(
  props: React.ComponentProps<typeof PopoverPrimitive.Anchor>,
): React.JSX.Element {
  if (React.useContext(DrawerMode)) return props.asChild ? <Slot {...props} /> : <div {...props} />;
  return <PopoverPrimitive.Anchor {...props} />;
}

/** Props de {@link PopoverContent}. */
export type PopoverContentProps = React.ComponentPropsWithoutRef<
  typeof PopoverPrimitive.Content
> & {
  /**
   * `none` quita el relleno del panel, para lo que ya trae el suyo, como un
   * `Command`: sus filas y su buscador llegan al borde del panel.
   */
  padding?: "base" | "none";

  /** Dónde se monta el panel. Por defecto `document.body`; en el teléfono no aplica. */
  container?: Element | null;
};

const labelByTrigger = (content: HTMLElement) => {
  const trigger = document.querySelector(`[aria-controls="${CSS.escape(content.id)}"]`);
  if (trigger?.id) content.setAttribute("aria-labelledby", trigger.id);
};

function PopoverDrawer({
  ref,
  padding,
  className,
  children,
  side: _side,
  sideOffset: _sideOffset,
  align: _align,
  alignOffset: _alignOffset,
  avoidCollisions: _avoidCollisions,
  collisionBoundary: _collisionBoundary,
  collisionPadding: _collisionPadding,
  arrowPadding: _arrowPadding,
  sticky: _sticky,
  hideWhenDetached: _hideWhenDetached,
  updatePositionStrategy: _updatePositionStrategy,
  ...props
}: PopoverContentProps & {
  ref?: React.ForwardedRef<HTMLDivElement>;
}): React.JSX.Element {
  return (
    <DrawerContent
      ref={(node) => {
        if (node) labelByTrigger(node);
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      data-slot="popover-content"
      {...props}
    >
      <div
        className={cn(
          "flex min-h-0 flex-1 flex-col overflow-y-auto",
          padding === "base" && "px-4 pb-4",
          className,
          "w-full max-w-none",
        )}
      >
        {children}
      </div>
    </DrawerContent>
  );
}

/** El panel flotante, que se reubica solo si no entra donde debía. En el teléfono es el `Drawer`. */
export const PopoverContent: React.ForwardRefExoticComponent<
  React.PropsWithoutRef<PopoverContentProps> &
    React.RefAttributes<React.ComponentRef<typeof PopoverPrimitive.Content>>
> = React.forwardRef<React.ComponentRef<typeof PopoverPrimitive.Content>, PopoverContentProps>(
  (
    { className, style, align = "center", sideOffset = 8, padding = "base", container, ...props },
    ref,
  ) => {
    const theme = useThemeScope();
    if (React.useContext(DrawerMode)) {
      return (
        <PopoverDrawer ref={ref} padding={padding} className={className} style={style} {...props} />
      );
    }
    return (
      <PopoverPrimitive.Portal container={container}>
        <PopoverPrimitive.Content
          data-slot="popover-content"
          style={{ ...theme.variables, ...style }}
          ref={ref}
          align={align}
          sideOffset={sideOffset}
          className={cn(
            theme.classes,
            POPOVER_PANEL,
            padding === "none" && "p-0",
            "z-popover outline-none data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=closed]:fade-out data-[state=open]:animate-in data-[state=open]:zoom-in-95 data-[state=open]:fade-in",
            className,
          )}
          {...props}
        />
      </PopoverPrimitive.Portal>
    );
  },
);
PopoverContent.displayName = PopoverPrimitive.Content.displayName;
