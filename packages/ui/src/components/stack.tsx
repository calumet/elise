/**
 * Apilado en el eje de bloque o en línea, con la escala de espaciado del sistema.
 *
 * @module
 */

import * as React from "react";

import { cn } from "@/lib/cn";

import type { SpaceScale } from "./box";

type StackBase = React.ComponentProps<"div"> &
  GapBreakpoints & {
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
 * El hueco desde un ancho, en los dos ejes. Sobrescribe hacia arriba a `gap`, y
 * también a `gapX` y `gapY`, como `smColumns` a `columns` en `Grid`.
 */
export type GapBreakpoints = {
  smGap?: SpaceScale;
  mdGap?: SpaceScale;
  lgGap?: SpaceScale;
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

/** El hueco desde `sm`, por escalón. */
export const smGapClasses: Record<SpaceScale, string> = {
  0: "sm:gap-0",
  1: "sm:gap-1",
  2: "sm:gap-2",
  3: "sm:gap-3",
  4: "sm:gap-4",
  5: "sm:gap-5",
  6: "sm:gap-6",
  8: "sm:gap-8",
  10: "sm:gap-10",
  12: "sm:gap-12",
  16: "sm:gap-16",
};

/** El hueco desde `md`, por escalón. */
export const mdGapClasses: Record<SpaceScale, string> = {
  0: "md:gap-0",
  1: "md:gap-1",
  2: "md:gap-2",
  3: "md:gap-3",
  4: "md:gap-4",
  5: "md:gap-5",
  6: "md:gap-6",
  8: "md:gap-8",
  10: "md:gap-10",
  12: "md:gap-12",
  16: "md:gap-16",
};

/** El hueco desde `lg`, por escalón. */
export const lgGapClasses: Record<SpaceScale, string> = {
  0: "lg:gap-0",
  1: "lg:gap-1",
  2: "lg:gap-2",
  3: "lg:gap-3",
  4: "lg:gap-4",
  5: "lg:gap-5",
  6: "lg:gap-6",
  8: "lg:gap-8",
  10: "lg:gap-10",
  12: "lg:gap-12",
  16: "lg:gap-16",
};

/** Las clases del hueco: el de base, el de cada eje y el de cada ancho, en ese orden. */
export const gapClassesFor = ({
  gap,
  gapX,
  gapY,
  smGap,
  mdGap,
  lgGap,
}: GapAxes & GapBreakpoints & { gap: SpaceScale }): string =>
  cn(
    gapClasses[gap],
    gapX !== undefined && gapXClasses[gapX],
    gapY !== undefined && gapYClasses[gapY],
    smGap !== undefined && smGapClasses[smGap],
    mdGap !== undefined && mdGapClasses[mdGap],
    lgGap !== undefined && lgGapClasses[lgGap],
  );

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
  smGap,
  mdGap,
  lgGap,
  align,
  justify,
  ...props
}: BlockStackProps): React.JSX.Element {
  return (
    <Comp
      data-slot="block-stack"
      className={cn(
        "flex flex-col",
        gapClassesFor({ gap, smGap, mdGap, lgGap }),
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
  smGap,
  mdGap,
  lgGap,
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
        gapClassesFor({ gap, gapX, gapY, smGap, mdGap, lgGap }),
        alignClasses[align],
        justify && justifyClasses[justify],
        className,
      )}
      {...props}
    />
  );
}

export { BlockStack, InlineStack };
