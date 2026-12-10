/**
 * Apilado en el eje de bloque o en línea, con la escala de espaciado del sistema.
 *
 * @module
 */

import * as React from "react";

import { cn } from "@/lib/cn";
import { type GapAxes, type GapBreakpoints, gapClassesFor } from "@/lib/gap";

import type { SpaceScale } from "./box";

export { gapClasses } from "@/lib/gap";
export type { GapAxes, GapBreakpoints } from "@/lib/gap";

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
  smGapX,
  smGapY,
  mdGapX,
  mdGapY,
  lgGapX,
  lgGapY,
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
        gapClassesFor({
          gap,
          gapX,
          gapY,
          smGap,
          mdGap,
          lgGap,
          smGapX,
          smGapY,
          mdGapX,
          mdGapY,
          lgGapX,
          lgGapY,
        }),
        alignClasses[align],
        justify && justifyClasses[justify],
        className,
      )}
      {...props}
    />
  );
}

export { BlockStack, InlineStack };
