/**
 * Primitiva tipográfica. Cada `size` trae su interlineado y su tracking
 * emparejados desde los tokens, así que no hay que combinar `text-*` con
 * `leading-*` y `tracking-*` a mano.
 *
 * `as` y `size` son independientes: un `h2` puede verse pequeño sin dejar de
 * ser un `h2` para el lector de pantalla.
 *
 * @module
 */

import * as React from "react";

import { cn } from "@/lib/cn";

/** Los tamaños de la escala tipográfica. Del `4xl` en adelante son de portada. */
export type TextSize =
  | "2xs"
  | "xs"
  | "sm"
  | "base"
  | "lg"
  | "xl"
  | "2xl"
  | "3xl"
  | "4xl"
  | "5xl"
  | "6xl";

/** Props de {@link Text}. */
export type TextProps = React.ComponentProps<"p"> & {
  /** Etiqueta HTML a renderizar. El tamaño es independiente de la semántica. */
  as?: React.ElementType;

  size?: TextSize;
  /** El tamaño desde `sm`, para un titular que crece con el ancho. */
  smSize?: TextSize;
  /** El tamaño desde `md`. Sobrescribe a `smSize` hacia arriba. */
  mdSize?: TextSize;
  /** El tamaño desde `lg`. Sobrescribe a `mdSize` hacia arriba. */
  lgSize?: TextSize;
  weight?: "normal" | "medium" | "semibold" | "bold";
  tone?: "default" | "muted" | "primary" | "success" | "warning" | "danger" | "info" | "inherit";
  align?: "start" | "center" | "end";

  /**
   * `mono` para un dato de máquina que se lee carácter a carácter: una ruta, un
   * host, un identificador, una expresión cron. Para uno metido dentro de una
   * frase está `Code`, que además lo encierra en una caja.
   */
  family?: "sans" | "mono";

  /** Corta en una línea con elipsis. */
  truncate?: boolean;

  /** Corta a N líneas con elipsis. Tiene prioridad sobre `truncate`. */
  lines?: 2 | 3 | 4;

  /** Evita que la última línea quede huérfana. Útil en títulos. */
  balance?: boolean;

  /** Cifras del mismo ancho, para que horas, importes o conteos se alineen en columna. */
  tabular?: boolean;
};

/* Los mapas son estáticos a propósito. Tailwind escanea el código fuente en
   build y nunca genera una clase construida por interpolación. */
const sizeClasses: Record<TextSize, string> = {
  "2xs": "text-2xs",
  xs: "text-xs",
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
  "3xl": "text-3xl",
  "4xl": "text-4xl",
  "5xl": "text-5xl",
  "6xl": "text-6xl",
};

/** El tamaño desde `sm`. */
const smSizeClasses: Record<TextSize, string> = {
  "2xs": "sm:text-2xs",
  xs: "sm:text-xs",
  sm: "sm:text-sm",
  base: "sm:text-base",
  lg: "sm:text-lg",
  xl: "sm:text-xl",
  "2xl": "sm:text-2xl",
  "3xl": "sm:text-3xl",
  "4xl": "sm:text-4xl",
  "5xl": "sm:text-5xl",
  "6xl": "sm:text-6xl",
};

const mdSizeClasses: Record<TextSize, string> = {
  "2xs": "md:text-2xs",
  xs: "md:text-xs",
  sm: "md:text-sm",
  base: "md:text-base",
  lg: "md:text-lg",
  xl: "md:text-xl",
  "2xl": "md:text-2xl",
  "3xl": "md:text-3xl",
  "4xl": "md:text-4xl",
  "5xl": "md:text-5xl",
  "6xl": "md:text-6xl",
};

/** El tamaño desde `lg`. */
const lgSizeClasses: Record<TextSize, string> = {
  "2xs": "lg:text-2xs",
  xs: "lg:text-xs",
  sm: "lg:text-sm",
  base: "lg:text-base",
  lg: "lg:text-lg",
  xl: "lg:text-xl",
  "2xl": "lg:text-2xl",
  "3xl": "lg:text-3xl",
  "4xl": "lg:text-4xl",
  "5xl": "lg:text-5xl",
  "6xl": "lg:text-6xl",
};

const familyClasses: Record<NonNullable<TextProps["family"]>, string> = {
  sans: "font-sans",
  mono: "font-mono",
};

const weightClasses: Record<NonNullable<TextProps["weight"]>, string> = {
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
};

const toneClasses: Record<NonNullable<TextProps["tone"]>, string> = {
  default: "text-foreground",
  muted: "text-muted-foreground",
  primary: "text-primary-subtle-foreground",
  success: "text-success-subtle-foreground",
  warning: "text-warning-subtle-foreground",
  danger: "text-destructive-subtle-foreground",
  info: "text-info-subtle-foreground",
  inherit: "text-inherit",
};

const alignClasses: Record<NonNullable<TextProps["align"]>, string> = {
  start: "text-start",
  center: "text-center",
  end: "text-end",
};

const lineClasses: Record<NonNullable<TextProps["lines"]>, string> = {
  2: "line-clamp-2",
  3: "line-clamp-3",
  4: "line-clamp-4",
};

/**
 * Primitiva tipográfica. Cada `size` trae su interlineado y su tracking
 * emparejados desde los tokens, así que no hay que combinar `text-*` con
 * `leading-*` y `tracking-*` a mano.
 *
 * `as` y `size` son independientes: un `h2` puede verse pequeño sin dejar de
 * ser un `h2` para el lector de pantalla.
 */
function Text({
  className,
  as: Comp = "p",
  size = "base",
  smSize,
  mdSize,
  lgSize,
  weight = "normal",
  tone = "default",
  family = "sans",
  align,
  truncate,
  lines,
  balance,
  tabular,
  ...props
}: TextProps): React.JSX.Element {
  return (
    <Comp
      data-slot="text"
      className={cn(
        sizeClasses[size],
        smSize && smSizeClasses[smSize],
        mdSize && mdSizeClasses[mdSize],
        lgSize && lgSizeClasses[lgSize],
        weightClasses[weight],
        toneClasses[tone],
        familyClasses[family],
        align && alignClasses[align],
        lines ? lineClasses[lines] : truncate && "truncate",
        balance && "text-balance",
        tabular && "tabular-nums",
        className,
      )}
      {...props}
    />
  );
}

export { Text };
