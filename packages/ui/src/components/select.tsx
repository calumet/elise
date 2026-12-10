/**
 * Raíz del selector. Guarda el valor elegido.
 *
 * @module
 */

import { ChevronDown } from "@calumet/elise-icons";
import * as SelectPrimitive from "@radix-ui/react-select";
import * as React from "react";

import { cn } from "@/lib/cn";
import { MENU_ITEM } from "@/lib/surface";

import { FIELD_BOX, INVALID_FIELD, FIELD_SIZES, type FieldSize } from "./input";
import { useThemeScope } from "./theme-scope";

/** Raíz del selector. Guarda el valor elegido. */
export const Select: typeof SelectPrimitive.Root = SelectPrimitive.Root;
/** Agrupa opciones afines, con `SelectLabel` como título. */
export const SelectGroup: typeof SelectPrimitive.Group = SelectPrimitive.Group;
/** Muestra la opción elegida dentro del disparador, o el `placeholder` si no hay ninguna. */
export const SelectValue: typeof SelectPrimitive.Value = SelectPrimitive.Value;

/* El disparador de una barra no es un campo aunque se le parezca: no se rellena
   ni se valida, y con la caja de campo alrededor compite con los controles que
   sí lo son. */
const TRIGGER_VARIANTS = {
  field: "",
  toolbar: "gap-1 border-border-strong bg-transparent px-2",
};

/** Props de {@link SelectTrigger}. */
export type SelectTriggerProps = React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger> & {
  /** Por defecto `md`, 36px de alto. */
  size?: FieldSize;
  /** Por defecto `field`. `toolbar` lo deja transparente y más ceñido, para una cabecera. */
  variant?: keyof typeof TRIGGER_VARIANTS;

  /**
   * Por defecto `full`, el ancho de su contenedor, como todo campo de un
   * formulario. `auto` lo deja al ancho de lo que lleva, para una barra de
   * filtros donde va al lado de otros controles. Un ancho fijo, si hace falta,
   * va en `className`.
   */
  width?: "full" | "auto";
};

/** El control que abre la lista. */
export const SelectTrigger: React.ForwardRefExoticComponent<
  React.PropsWithoutRef<SelectTriggerProps> &
    React.RefAttributes<React.ComponentRef<typeof SelectPrimitive.Trigger>>
> = React.forwardRef<React.ComponentRef<typeof SelectPrimitive.Trigger>, SelectTriggerProps>(
  ({ className, children, size = "md", variant = "field", width = "full", ...props }, ref) => (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      ref={ref}
      /* La caja sale de `CAJA_CAMPO` y no de una copia: cuando era propia, el
       selector y el campo de al lado ya se habían desincronizado en el borde y
       en el foco. */
      className={cn(
        FIELD_BOX,
        FIELD_SIZES[size],
        TRIGGER_VARIANTS[variant],
        // En una barra conserva la letra de los botones de al lado, con los que se
        // alinea; fuera de ella sube con los campos, porque mide lo mismo que uno.
        variant === "toolbar" &&
          (size === "sm"
            ? "pointer-coarse:text-sm pointer-coarse:tracking-(--text-sm--letter-spacing)"
            : "pointer-coarse:text-base pointer-coarse:tracking-(--text-base--letter-spacing)"),
        width === "auto" && "w-auto",
        "items-center justify-between gap-2 text-start data-placeholder:text-muted-foreground [&>span]:min-w-0 [&>span]:truncate",
        INVALID_FIELD,
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDown className="size-icon-md shrink-0 opacity-70" aria-hidden />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  ),
);
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName;

/** El panel con las opciones. */
export const SelectContent: React.ForwardRefExoticComponent<
  React.PropsWithoutRef<React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>> &
    React.RefAttributes<React.ComponentRef<typeof SelectPrimitive.Content>>
> = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, style, children, position = "popper", ...props }, ref) => {
  const theme = useThemeScope();
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        style={{ ...theme.variables, ...style }}
        ref={ref}
        position={position}
        className={cn(
          theme.classes,
          "z-popover max-h-(--radix-select-content-available-height) min-w-32 overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-lg data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:animate-in data-[state=open]:fade-in",
          position === "popper" && "translate-y-1",
          className,
        )}
        {...props}
      >
        {/* Radix esconde la barra del visor, con su propia regla para
          `[data-radix-select-viewport]`, porque da por hecho que en su lugar se
          usan sus botones de subir y bajar. Sin ellos una lista larga se
          desplazaba sin que nada lo indicara. Se devuelve la del sistema, que
          es la misma que la de la página y la de cualquier otra lista.

          Va en `style` y no en una clase porque la regla de Radix no está en
          ninguna capa y las capas pierden contra lo que no lo está: una
          utilidad de Tailwind no la gana. */}
        <SelectPrimitive.Viewport className="p-1" style={{ scrollbarWidth: "thin" }}>
          {children}
        </SelectPrimitive.Viewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
});
SelectContent.displayName = SelectPrimitive.Content.displayName;

/** Título de un grupo. No se puede elegir. */
export const SelectLabel: React.ForwardRefExoticComponent<
  React.PropsWithoutRef<React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>> &
    React.RefAttributes<React.ComponentRef<typeof SelectPrimitive.Label>>
> = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label
    data-slot="select-label"
    ref={ref}
    className={cn("px-2 py-1.5 text-xs font-semibold text-muted-foreground", className)}
    {...props}
  />
));
SelectLabel.displayName = SelectPrimitive.Label.displayName;

/** Una opción. */
export const SelectItem: React.ForwardRefExoticComponent<
  React.PropsWithoutRef<React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>> &
    React.RefAttributes<React.ComponentRef<typeof SelectPrimitive.Item>>
> = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    data-slot="select-item"
    ref={ref}
    /* Lo elegido lo dicen la marca y el peso, como en los menús. Con fondo azul
       se veían dos filas activas a la vez, la elegida y la resaltada. */
    className={cn(MENU_ITEM, "w-full pl-6 data-[state=checked]:font-medium", className)}
    {...props}
  >
    <SelectPrimitive.ItemIndicator className="absolute left-2 flex size-icon-sm items-center justify-center">
      <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false">
        <polyline
          points="3.5 8.5 6.5 11.5 12.5 4.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </SelectPrimitive.ItemIndicator>
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
));
SelectItem.displayName = SelectPrimitive.Item.displayName;

/** La línea que separa dos grupos. */
export const SelectSeparator: React.ForwardRefExoticComponent<
  React.PropsWithoutRef<React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>> &
    React.RefAttributes<React.ComponentRef<typeof SelectPrimitive.Separator>>
> = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator
    data-slot="select-separator"
    ref={ref}
    className={cn("-mx-1 my-1 h-px bg-border", className)}
    {...props}
  />
));
SelectSeparator.displayName = SelectPrimitive.Separator.displayName;
