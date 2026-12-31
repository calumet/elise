/**
 * Raíz de la paleta de comandos. Filtra y recorre con el teclado.
 *
 * @module
 */

import { Search } from "@calumet/elise-icons";
import { Command as CommandPrimitive, defaultFilter } from "cmdk";
import * as React from "react";

import { cn } from "@/lib/cn";
import { useElLabel } from "@/lib/i18n";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./dialog";
import { FIELD_BOX_COMPOSITE, FIELD_SIZES, type FieldSize } from "./input";
import { fold } from "./search";

/** Raíz de la paleta de comandos. Filtra y recorre con el teclado. */
/* La puntuación es la de cmdk, sobre los dos lados plegados: «Mexico» encuentra «México». */
const foldedFilter = (value: string, search: string, keywords?: string[]): number =>
  defaultFilter(
    fold(value),
    fold(search),
    keywords?.map((keyword) => fold(keyword)),
  );

function Command({
  className,
  filter = foldedFilter,
  ...props
}: React.ComponentProps<typeof CommandPrimitive>): React.JSX.Element {
  return (
    <CommandPrimitive
      data-slot="command"
      filter={filter}
      className={cn(
        /* Con `rounded-[inherit]` el fondo sigue el radio del contenedor que lo
           envuelve. Sin eso pinta un rectángulo recto que desborda las esquinas
           redondeadas de un Popover o un Dialog. */
        "flex h-full w-full flex-col overflow-hidden rounded-[inherit] bg-popover text-popover-foreground",
        className,
      )}
      {...props}
    />
  );
}

/** La paleta dentro de un modal, que es como se abre con un atajo global. */
function CommandDialog({
  title,
  description,
  children,
  className,
  ...props
}: React.ComponentProps<typeof Dialog> & {
  title?: string;
  description?: string;
  className?: string;
}): React.JSX.Element {
  const defaultTitle = useElLabel("commandTitle");
  const defaultDescription = useElLabel("commandDescription");

  return (
    <Dialog {...props}>
      <DialogContent
        showCloseButton={false}
        className={cn("overflow-hidden border border-border p-0 shadow-none", className)}
      >
        <div className="sr-only">
          <DialogTitle>{title ?? defaultTitle}</DialogTitle>
          <DialogDescription>{description ?? defaultDescription}</DialogDescription>
        </div>
        <Command className="[&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5 **:[[cmdk-group-heading]]:px-3 **:[[cmdk-group-heading]]:font-medium **:[[cmdk-group-heading]]:text-muted-foreground">
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  );
}

/** Props de {@link CommandInput}. */
export type CommandInputProps = Omit<
  React.ComponentProps<typeof CommandPrimitive.Input>,
  "size"
> & {
  /** Clases del envoltorio. `className` va al `input`, no al contenedor. */
  wrapperClassName?: string;

  /** Sustituye el icono de búsqueda. `null` lo quita. */
  icon?: React.ReactNode;

  /** Lo que va al final de la fila, como un botón. */
  end?: React.ReactNode;

  /** `row` es la fila de arriba de un panel; `field` es una caja de campo, para cuando los resultados caen debajo; `bare` no pinta nada y hereda la letra, para una caja que dibuja la app: la app tiene que poner en esa caja los 16px con puntero táctil. */
  variant?: "row" | "field" | "bare";

  /** Alto con `variant="field"`. */
  size?: FieldSize;
};

/** El campo de búsqueda. */
function CommandInput({
  className,
  wrapperClassName,
  icon,
  end,
  variant = "row",
  size = "md",
  ...props
}: CommandInputProps): React.JSX.Element {
  return (
    <div
      data-slot="command-input-wrapper"
      data-variant={variant}
      className={cn(
        {
          row: "flex h-10 shrink-0 items-center gap-2 border-b border-border px-4 pointer-coarse:h-touch",
          field: [FIELD_BOX_COMPOSITE, FIELD_SIZES[size], "py-0 ps-3 pe-1"],
          bare: "flex min-w-0 items-center gap-2",
        }[variant],
        wrapperClassName,
      )}
    >
      {icon === null
        ? null
        : (icon ?? <Search className="size-icon-md shrink-0 text-muted-foreground" />)}
      <CommandPrimitive.Input
        data-slot="command-input"
        className={cn(
          "flex h-full w-0 min-w-0 flex-1 bg-transparent outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
          variant === "row" &&
            "text-base pointer-coarse:text-lg/(--text-base--line-height) pointer-coarse:tracking-(--text-lg--letter-spacing)",
          className,
        )}
        {...props}
      />
      {end}
    </div>
  );
}

const scrollOnlyWhileFocused = (node: HTMLElement | null | undefined): void => {
  if (!node) return;
  node.scrollIntoView = (options) => {
    if (node.closest("[cmdk-root]")?.contains(document.activeElement)) {
      Element.prototype.scrollIntoView.call(node, options);
    }
  };
};

const assignRef = <T,>(ref: React.Ref<T> | undefined, node: T | null): void => {
  if (typeof ref === "function") ref(node);
  else if (ref) ref.current = node;
};

/** La lista de resultados, que desplaza sola. */
function CommandList({
  className,
  label,
  ref,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.List>): React.JSX.Element {
  const suggestions = useElLabel("commandSuggestions");
  const list = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const element = list.current;
    const sizer = element?.firstElementChild;
    if (!element?.closest("[data-slot=drawer-scroll]") || !(sizer instanceof HTMLElement)) return;
    let tallest = 0;
    const observer = new ResizeObserver(() => {
      const { paddingTop, paddingBottom } = getComputedStyle(element);
      tallest = Math.max(tallest, sizer.offsetHeight);
      element.style.flexBasis = `${tallest + parseFloat(paddingTop) + parseFloat(paddingBottom)}px`;
    });
    observer.observe(sizer);
    return () => observer.disconnect();
  }, []);

  return (
    <CommandPrimitive.List
      ref={(node) => {
        list.current = node;
        assignRef(ref, node);
      }}
      data-slot="command-list"
      label={label ?? suggestions}
      className={cn("max-h-[340px] scroll-py-1 overflow-x-hidden overflow-y-auto p-1", className)}
      {...props}
    />
  );
}

/** Lo que se muestra cuando la búsqueda no encuentra nada. */
function CommandEmpty({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Empty>): React.JSX.Element {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className={cn("py-6 text-center text-base text-muted-foreground", className)}
      {...props}
    />
  );
}

/** Agrupa comandos afines bajo un título. */
function CommandGroup({
  className,
  ref,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Group>): React.JSX.Element {
  return (
    <CommandPrimitive.Group
      ref={(node) => {
        scrollOnlyWhileFocused(node?.querySelector<HTMLElement>("[cmdk-group-heading]"));
        assignRef(ref, node);
      }}
      data-slot="command-group"
      className={cn(
        "overflow-hidden py-1 text-foreground **:[[cmdk-group-heading]]:px-3 **:[[cmdk-group-heading]]:py-1.5 **:[[cmdk-group-heading]]:text-sm **:[[cmdk-group-heading]]:font-medium **:[[cmdk-group-heading]]:text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

/** La línea que separa dos grupos. */
function CommandSeparator({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Separator>): React.JSX.Element {
  return (
    <CommandPrimitive.Separator
      data-slot="command-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  );
}

/** Un comando. */
function CommandItem({
  className,
  ref,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Item>): React.JSX.Element {
  return (
    <CommandPrimitive.Item
      ref={(node) => {
        scrollOnlyWhileFocused(node);
        assignRef(ref, node);
      }}
      data-slot="command-item"
      className={cn(
        "relative flex cursor-default items-center gap-2 rounded-sm px-3! py-1.5 text-base outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-[selected=true]:bg-state-hover data-[selected=true]:text-foreground pointer-coarse:min-h-touch [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-icon-md [&_svg:not([class*='text-'])]:text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

/** El atajo de teclado del comando, alineado a la derecha. */
function CommandShortcut({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element {
  return (
    <span
      data-slot="command-shortcut"
      className={cn("ml-auto text-xs tracking-widest text-muted-foreground", className)}
      {...props}
    />
  );
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
};
