/**
 * El disparador de un filtro en una barra: vacío lleva borde discontinuo y el
 * nombre; puesto, «Nombre: valor». Va dentro de `PopoverTrigger asChild`.
 *
 * ```tsx
 * <Popover>
 *   <PopoverTrigger asChild>
 *     <FilterTrigger label="Fecha" value={resumen} />
 *   </PopoverTrigger>
 *   <PopoverContent align="start">…</PopoverContent>
 * </Popover>
 * ```
 *
 * @module
 */

import { ChevronDown } from "@calumet/elise-icons";
import * as React from "react";

import { cn } from "@/lib/cn";

import { Button, type ButtonProps } from "./button";

/** Props de {@link FilterTrigger}. */
export type FilterTriggerProps = Omit<
  ButtonProps,
  "children" | "variant" | "size" | "tone" | "asChild" | "value"
> & {
  /** El nombre de lo que se filtra. */
  label: string;

  /** Lo que el filtro tiene puesto, ya resumido. Sin valor, el filtro está vacío. */
  value?: string;

  ref?: React.Ref<HTMLButtonElement>;
};

/** El disparador de un filtro en una barra. */
export function FilterTrigger({
  label,
  value,
  className,
  ref,
  ...props
}: FilterTriggerProps): React.JSX.Element {
  return (
    <Button
      ref={ref}
      size="sm"
      variant="outline"
      className={cn(
        "max-w-64 gap-1",
        !value && "border-dashed font-normal text-muted-foreground",
        className,
      )}
      {...props}
      data-slot="filter-trigger"
    >
      <span className="truncate">{value ? `${label}: ${value}` : label}</span>
      <ChevronDown aria-hidden="true" className="size-icon-sm shrink-0" />
    </Button>
  );
}
