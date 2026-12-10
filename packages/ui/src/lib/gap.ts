/**
 * El hueco de las pilas y de `Grid`: los mapas de clases por eje y por ancho, y el
 * orden en que se pisan. Vive aparte para que las dos primitivas lo compartan;
 * `stack.tsx` publica `gapClasses` y los tipos, y `gapClassesFor` queda dentro.
 */

import type { SpaceScale } from "@/components/box";
import { cn } from "@/lib/cn";

/**
 * El hueco desde un ancho, en los dos ejes. Sobrescribe hacia arriba a `gap`, y
 * también a `gapX` y `gapY`, como `smColumns` a `columns` en `Grid`.
 */
export type GapBreakpoints = {
  /** El hueco desde `sm`, en los dos ejes. */
  smGap?: SpaceScale;
  /** El hueco desde `md`, en los dos ejes. */
  mdGap?: SpaceScale;
  /** El hueco desde `lg`, en los dos ejes. */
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
  /** El hueco entre columnas desde `sm`. Pisa a `smGap` en ese eje. */
  smGapX?: SpaceScale;
  /** El hueco entre filas desde `sm`. Pisa a `smGap` en ese eje. */
  smGapY?: SpaceScale;
  /** El hueco entre columnas desde `md`. Pisa a `mdGap` en ese eje. */
  mdGapX?: SpaceScale;
  /** El hueco entre filas desde `md`. Pisa a `mdGap` en ese eje. */
  mdGapY?: SpaceScale;
  /** El hueco entre columnas desde `lg`. Pisa a `lgGap` en ese eje. */
  lgGapX?: SpaceScale;
  /** El hueco entre filas desde `lg`. Pisa a `lgGap` en ese eje. */
  lgGapY?: SpaceScale;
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
const smGapClasses: Record<SpaceScale, string> = {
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
const mdGapClasses: Record<SpaceScale, string> = {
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
const lgGapClasses: Record<SpaceScale, string> = {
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

/** El hueco entre columnas desde `sm`, por escalón. */
const smGapXClasses: Record<SpaceScale, string> = {
  0: "sm:gap-x-0",
  1: "sm:gap-x-1",
  2: "sm:gap-x-2",
  3: "sm:gap-x-3",
  4: "sm:gap-x-4",
  5: "sm:gap-x-5",
  6: "sm:gap-x-6",
  8: "sm:gap-x-8",
  10: "sm:gap-x-10",
  12: "sm:gap-x-12",
  16: "sm:gap-x-16",
};

/** El hueco entre filas desde `sm`, por escalón. */
const smGapYClasses: Record<SpaceScale, string> = {
  0: "sm:gap-y-0",
  1: "sm:gap-y-1",
  2: "sm:gap-y-2",
  3: "sm:gap-y-3",
  4: "sm:gap-y-4",
  5: "sm:gap-y-5",
  6: "sm:gap-y-6",
  8: "sm:gap-y-8",
  10: "sm:gap-y-10",
  12: "sm:gap-y-12",
  16: "sm:gap-y-16",
};

/** El hueco entre columnas desde `md`, por escalón. */
const mdGapXClasses: Record<SpaceScale, string> = {
  0: "md:gap-x-0",
  1: "md:gap-x-1",
  2: "md:gap-x-2",
  3: "md:gap-x-3",
  4: "md:gap-x-4",
  5: "md:gap-x-5",
  6: "md:gap-x-6",
  8: "md:gap-x-8",
  10: "md:gap-x-10",
  12: "md:gap-x-12",
  16: "md:gap-x-16",
};

/** El hueco entre filas desde `md`, por escalón. */
const mdGapYClasses: Record<SpaceScale, string> = {
  0: "md:gap-y-0",
  1: "md:gap-y-1",
  2: "md:gap-y-2",
  3: "md:gap-y-3",
  4: "md:gap-y-4",
  5: "md:gap-y-5",
  6: "md:gap-y-6",
  8: "md:gap-y-8",
  10: "md:gap-y-10",
  12: "md:gap-y-12",
  16: "md:gap-y-16",
};

/** El hueco entre columnas desde `lg`, por escalón. */
const lgGapXClasses: Record<SpaceScale, string> = {
  0: "lg:gap-x-0",
  1: "lg:gap-x-1",
  2: "lg:gap-x-2",
  3: "lg:gap-x-3",
  4: "lg:gap-x-4",
  5: "lg:gap-x-5",
  6: "lg:gap-x-6",
  8: "lg:gap-x-8",
  10: "lg:gap-x-10",
  12: "lg:gap-x-12",
  16: "lg:gap-x-16",
};

/** El hueco entre filas desde `lg`, por escalón. */
const lgGapYClasses: Record<SpaceScale, string> = {
  0: "lg:gap-y-0",
  1: "lg:gap-y-1",
  2: "lg:gap-y-2",
  3: "lg:gap-y-3",
  4: "lg:gap-y-4",
  5: "lg:gap-y-5",
  6: "lg:gap-y-6",
  8: "lg:gap-y-8",
  10: "lg:gap-y-10",
  12: "lg:gap-y-12",
  16: "lg:gap-y-16",
};

/** El hueco entre columnas, por escalón. */
const gapXClasses: Record<SpaceScale, string> = {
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
const gapYClasses: Record<SpaceScale, string> = {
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

/* Por ancho y, dentro de cada ancho, el eje después de los dos: así `mdGapX` pisa a `mdGap`,
   y `mdGap` a `gapX`. */
const GAP_ORDER = [
  ["gap", gapClasses],
  ["gapX", gapXClasses],
  ["gapY", gapYClasses],
  ["smGap", smGapClasses],
  ["smGapX", smGapXClasses],
  ["smGapY", smGapYClasses],
  ["mdGap", mdGapClasses],
  ["mdGapX", mdGapXClasses],
  ["mdGapY", mdGapYClasses],
  ["lgGap", lgGapClasses],
  ["lgGapX", lgGapXClasses],
  ["lgGapY", lgGapYClasses],
] as const;

/** Las clases del hueco que piden las props, del ancho más chico al más grande. */
export const gapClassesFor = (props: GapAxes & GapBreakpoints & { gap: SpaceScale }): string =>
  cn(GAP_ORDER.map(([prop, classes]) => props[prop] !== undefined && classes[props[prop]]));
