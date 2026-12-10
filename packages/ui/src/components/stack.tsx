/**
 * Apilado en el eje de bloque o en línea, con la escala de espaciado del sistema.
 *
 * @module
 */

import * as React from "react";

import { cn } from "@/lib/cn";

import type { SpaceScale } from "./box";

type StackBase = React.ComponentProps<"div"> & {
  as?: React.ElementType;
  gap?: SpaceScale;
  align?: "start" | "center" | "end" | "stretch" | "baseline";
  justify?: "start" | "center" | "end" | "between" | "around" | "evenly";
};

/** Props de {@link BlockStack}. */
export type BlockStackProps = StackBase;

/** Props de {@link InlineStack}. */
export type InlineStackProps = StackBase &
  GapAxes & {
    /** Permite que los hijos bajen de línea cuando no entran. */
    wrap?: boolean;
  };

/**
 * El hueco de un solo eje, para cuando las filas y las columnas se separan
 * distinto. Pisa a `gap` en ese eje, como `paddingX` y `paddingY` a `padding` en `Box`.
 */
export type GapAxes = {
  /** El hueco entre columnas. */
  gapX?: SpaceScale;
  /** El hueco entre filas. */
  gapY?: SpaceScale;
};

/** El hueco entre hijos, por escalón de la escala de espaciado. */
export const gapClasses: Record<SpaceScale, string> = {
  0: "gap-0",
  1: "gap-1",
  2: "gap-2",
  3: "gap-3",
  4: "gap-4",
  5: "gap-5",
  6: "gap-6",
  8: "gap-8",
  10: "gap-10",
  12: "gap-12",
  16: "gap-16",
};

/** El hueco entre columnas, por escalón. */
export const gapXClasses: Record<SpaceScale, string> = {
  0: "gap-x-0",
  1: "gap-x-1",
  2: "gap-x-2",
  3: "gap-x-3",
  4: "gap-x-4",
  5: "gap-x-5",
  6: "gap-x-6",
  8: "gap-x-8",
  10: "gap-x-10",
  12: "gap-x-12",
  16: "gap-x-16",
};

/** El hueco entre filas, por escalón. */
export const gapYClasses: Record<SpaceScale, string> = {
  0: "gap-y-0",
  1: "gap-y-1",
  2: "gap-y-2",
  3: "gap-y-3",
  4: "gap-y-4",
  5: "gap-y-5",
  6: "gap-y-6",
  8: "gap-y-8",
  10: "gap-y-10",
  12: "gap-y-12",
  16: "gap-y-16",
};

const alignClasses: Record<NonNullable<StackBase["align"]>, string> = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
  baseline: "items-baseline",
};

const justifyClasses: Record<NonNullable<StackBase["justify"]>, string> = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
  around: "justify-around",
  evenly: "justify-evenly",
};

/**
 * Apila en el eje de bloque (vertical en escritura horizontal).
 *
 * Se nombra por el eje lógico de CSS y no por "vertical", para que siga siendo
 * correcto en modos de escritura distintos.
 */
function BlockStack({
  className,
  as: Comp = "div",
  gap = 0,
  align,
  justify,
  ...props
}: BlockStackProps): React.JSX.Element {
  return (
    <Comp
      data-slot="block-stack"
      className={cn(
        "flex flex-col",
        gapClasses[gap],
        align && alignClasses[align],
        justify && justifyClasses[justify],
        className,
      )}
      {...props}
    />
  );
}

/** Apila en el eje en línea (horizontal en escritura horizontal). */
function InlineStack({
  className,
  as: Comp = "div",
  gap = 0,
  gapX,
  gapY,
  align = "center",
  justify,
  wrap = true,
  ...props
}: InlineStackProps): React.JSX.Element {
  return (
    <Comp
      data-slot="inline-stack"
      className={cn(
        "flex flex-row",
        wrap ? "flex-wrap" : "flex-nowrap",
        gapClasses[gap],
        gapX !== undefined && gapXClasses[gapX],
        gapY !== undefined && gapYClasses[gapY],
        alignClasses[align],
        justify && justifyClasses[justify],
        className,
      )}
      {...props}
    />
  );
}

export { BlockStack, InlineStack };
