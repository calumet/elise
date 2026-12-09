/**
 * Raíz del popover. Guarda si está abierto.
 *
 * @module
 */

import * as PopoverPrimitive from "@radix-ui/react-popover";
import * as React from "react";

import { cn } from "@/lib/cn";
import { POPOVER_PANEL } from "@/lib/surface";

import { useThemeScope } from "./theme-scope";

/** El aspecto del panel, para lo que flota con su propio posicionador, como las barras de un editor. */
export { POPOVER_PANEL };

/** Raíz del popover. Guarda si está abierto. */
export const Popover: typeof PopoverPrimitive.Root = PopoverPrimitive.Root;
/** El control que lo abre. */
export const PopoverTrigger: typeof PopoverPrimitive.Trigger = PopoverPrimitive.Trigger;
/* Ancla el panel a un elemento sin que ese elemento controle la apertura. Hace
   falta cuando lo que abre el panel es otra cosa, por ejemplo un campo de
   búsqueda cuyo panel sigue abierto mientras haya texto. Con PopoverTrigger,
   pulsar el campo para seguir escribiendo lo cerraría. */
/** Fija a qué elemento se ancla el panel, cuando no es el disparador. */
export const PopoverAnchor: typeof PopoverPrimitive.Anchor = PopoverPrimitive.Anchor;

/** Props de {@link PopoverContent}. */
export type PopoverContentProps = React.ComponentPropsWithoutRef<
  typeof PopoverPrimitive.Content
> & {
  /**
   * `none` quita el relleno del panel, para lo que ya trae el suyo, como un
   * `Command`: sus filas y su buscador llegan al borde del panel.
   */
  padding?: "base" | "none";
};

/** El panel flotante, que se reubica solo si no entra donde debía. */
export const PopoverContent: React.ForwardRefExoticComponent<
  React.PropsWithoutRef<PopoverContentProps> &
    React.RefAttributes<React.ComponentRef<typeof PopoverPrimitive.Content>>
> = React.forwardRef<React.ComponentRef<typeof PopoverPrimitive.Content>, PopoverContentProps>(
  ({ className, style, align = "center", sideOffset = 8, padding = "base", ...props }, ref) => {
    const theme = useThemeScope();
    return (
      <PopoverPrimitive.Portal>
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
