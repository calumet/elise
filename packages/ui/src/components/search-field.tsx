/**
 * Campo de búsqueda.
 *
 * Lupa al principio y aspa al final en cuanto hay algo escrito. El aspa está
 * porque vaciar un buscador es la acción más frecuente que hay sobre él, y
 * seleccionar todo y borrar cuesta dos gestos donde este cuesta uno.
 *
 * El `<input>` es de tipo `search`, así que Escape lo vacía y el navegador puede
 * ofrecer las búsquedas anteriores. Lo que no hereda es el aspa nativa de
 * WebKit, que se quita: aparecía además de esta y en otro sitio.
 *
 * Con `onValueCommit` el campo decide cuándo buscar: tras una pausa al
 * escribir, al instante con Intro o al vaciarlo. Es lo que necesita una tabla
 * que consulta al servidor, donde buscar en cada tecla satura y buscar solo con
 * Intro deja la tabla desfasada del texto en cuanto se borra una parte.
 *
 * @module
 */

import { Search, X } from "@calumet/elise-icons";
import * as React from "react";

import { cn } from "@/lib/cn";
import { useElLabel } from "@/lib/i18n";
import { SEARCH_ROW } from "@/lib/surface";

import { Field } from "./field";
import { FIELD_BOX_COMPOSITE, BARE_FIELD, INVALID_FIELD } from "./input";

/* `fold` vive en `@calumet/elise-ui/search`; se reexporta aquí para quien lo importaba de este módulo. */
export { fold } from "./search";

/** Props de {@link SearchField}. */
export type SearchFieldProps = {
  label: React.ReactNode;

  /**
   * Esconde el rótulo sin quitarlo del árbol de accesibilidad. Hace falta a
   * menudo: un buscador dentro de una barra de herramientas se explica solo con
   * la lupa, pero sin rótulo un lector de pantalla no sabría qué se busca.
   */
  labelHidden?: boolean;

  /** Texto de ayuda bajo el campo. Sigue visible aunque haya error. */
  description?: React.ReactNode;

  /** Mensaje de error. Su presencia marca el campo como inválido. */
  error?: React.ReactNode;

  /** `field` es la caja de un campo; `row`, la fila sin recuadro de arriba de una lista o un panel, a todo su ancho. */
  variant?: "field" | "row";

  required?: boolean;
  readOnly?: boolean;
  disabled?: boolean;
  name?: string;
  id?: string;
  placeholder?: string;
  className?: string;
  maxLength?: number;
  minLength?: number;

  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;

  /**
   * Avisa de la búsqueda que hay que hacer, ya sin espacios en los extremos.
   * Llega `commitDelay` ms después de la última tecla, o al instante con Intro
   * o al vaciar el campo. No repite el texto que ya avisó, así que un espacio
   * de más no lanza otra consulta.
   */
  onValueCommit?: (value: string) => void;

  /** Lo que se espera tras la última tecla antes de avisar a `onValueCommit`. */
  commitDelay?: number;
};

/**
 * Campo de búsqueda.
 *
 * Lupa al principio y aspa al final en cuanto hay algo escrito. El aspa está
 * porque vaciar un buscador es la acción más frecuente que hay sobre él, y
 * seleccionar todo y borrar cuesta dos gestos donde este cuesta uno.
 *
 * El `<input>` es de tipo `search`, así que Escape lo vacía y el navegador puede
 * ofrecer las búsquedas anteriores. Lo que no hereda es el aspa nativa de
 * WebKit, que se quita: aparecía además de esta y en otro sitio.
 *
 * Con `onValueCommit` el campo decide cuándo buscar: tras una pausa al
 * escribir, al instante con Intro o al vaciarlo. Es lo que necesita una tabla
 * que consulta al servidor, donde buscar en cada tecla satura y buscar solo con
 * Intro deja la tabla desfasada del texto en cuanto se borra una parte.
 */
export const SearchField: React.ForwardRefExoticComponent<
  React.PropsWithoutRef<SearchFieldProps> & React.RefAttributes<HTMLInputElement>
> = React.forwardRef<HTMLInputElement, SearchFieldProps>(
  (
    {
      label,
      labelHidden,
      description,
      error,
      variant = "field",
      required,
      readOnly,
      disabled,
      name,
      id,
      placeholder,
      className,
      maxLength,
      minLength,
      value,
      defaultValue = "",
      onValueChange,
      onValueCommit,
      commitDelay = 300,
    },
    ref,
  ) => {
    const clearLabel = useElLabel("clearSearch");

    const [internal, setInternal] = React.useState(defaultValue);
    const controlled = value !== undefined;
    const text = controlled ? value : internal;
    const own = React.useRef<HTMLInputElement | null>(null);

    const committed = React.useRef(text);
    const typed = React.useRef(text);
    const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

    const commit = (next: string) => {
      clearTimeout(timer.current);
      const trimmed = next.trim();
      if (trimmed === committed.current.trim()) return;
      committed.current = trimmed;
      onValueCommit?.(trimmed);
    };

    /* Un valor que llega de fuera, como al quitar los filtros, ya es la búsqueda
       vigente: no se avisa, y lo que se escriba después se compara con él. */
    React.useEffect(() => {
      if (text === typed.current) return;
      typed.current = text;
      clearTimeout(timer.current);
      committed.current = text;
    }, [text]);

    React.useEffect(() => () => clearTimeout(timer.current), []);

    const type = (next: string) => {
      typed.current = next;
      if (!controlled) setInternal(next);
      onValueChange?.(next);
      if (!onValueCommit) return;
      if (next === "" || commitDelay <= 0) {
        commit(next);
      } else {
        clearTimeout(timer.current);
        timer.current = setTimeout(() => commit(next), commitDelay);
      }
    };

    const clear = () => {
      type("");
      /* El foco vuelve al campo: quien vacía casi siempre va a escribir otra
         cosa, y dejarlo en un botón que acaba de desaparecer lo manda al
         principio del documento. */
      own.current?.focus();
    };

    return (
      <Field
        label={label}
        labelHidden={labelHidden}
        description={description}
        error={error}
        required={required}
        id={id}
        className={className}
      >
        {(control) => (
          <div
            data-variant={variant}
            className={cn(
              variant === "row"
                ? [SEARCH_ROW, "focus-within:border-ring has-[input:disabled]:opacity-50"]
                : FIELD_BOX_COMPOSITE,
              INVALID_FIELD,
            )}
            aria-invalid={control["aria-invalid"]}
          >
            <Search className="size-icon-md shrink-0 text-muted-foreground" aria-hidden="true" />

            <input
              {...control}
              ref={(node) => {
                own.current = node;
                if (typeof ref === "function") ref(node);
                else if (ref) ref.current = node;
              }}
              type="search"
              name={name}
              placeholder={placeholder}
              readOnly={readOnly}
              disabled={disabled}
              maxLength={maxLength}
              minLength={minLength}
              value={text}
              onChange={(e) => type(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.nativeEvent.isComposing) commit(e.currentTarget.value);
              }}
              className={cn(
                BARE_FIELD,
                "[&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none",
              )}
            />

            {text && !disabled && !readOnly ? (
              <button
                type="button"
                aria-label={clearLabel}
                onClick={clear}
                className="inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-sm text-muted-foreground transition-[background-color] duration-(--duration-fast) ease-out hover:bg-state-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <X className="size-icon-md" aria-hidden />
              </button>
            ) : null}
          </div>
        )}
      </Field>
    );
  },
);
SearchField.displayName = "SearchField";
