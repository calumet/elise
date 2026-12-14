/**
 * El resumen de errores de un formulario, arriba de los campos.
 *
 * Al enviar con errores el foco viene aquí, así que quien usa lector de pantalla
 * oye cuántos hay y la lista entera, y quien mira ve un solo sitio con todo lo
 * que falta. Va siempre, aunque falle un solo campo, para que el foco caiga
 * siempre en el mismo sitio.
 *
 * El foco va al contenedor y el rol de alerta lo pone el `Alert` de adentro:
 * con el rol en el elemento enfocado, JAWS leía solo el título. GOV.UK separó
 * los dos por eso.
 *
 * El anillo sale solo si el foco llegó con el teclado, como el `Banner` de
 * Polaris: tras pulsar «Enviar» con el ratón sobraría. Los enlaces van en el
 * tono crítico del aviso, no en el azul de enlace sobre el rojo.
 *
 * Cada enlace lleva a su campo, o a su grupo con el `id` del grupo. Sube a la
 * vista el rótulo del campo o del grupo, y después enfoca el control sin
 * desplazar: si el navegador desplaza solo hasta el control, el rótulo queda
 * fuera de la pantalla y NVDA anuncia solo el tipo de campo. Sin JavaScript, el
 * enlace es un ancla normal.
 *
 * @module
 */

import * as React from "react";

import { cn } from "@/lib/cn";

import { Alert, AlertTitle } from "./alert";
import { Link } from "./link";
import { List, ListItem } from "./list";

/** Un error del resumen: el id del control y lo que dice su `InlineError`. */
export type ErrorSummaryItem = { id: string; message: React.ReactNode };

/** Props de {@link ErrorSummary}. */
export type ErrorSummaryProps = Omit<React.ComponentProps<"div">, "title" | "children"> & {
  /** Cuántos errores hay, como «Hay 2 errores». */
  title: React.ReactNode;
  errors: readonly ErrorSummaryItem[];
  /**
   * Cada cambio lleva el foco al resumen. Con react-hook-form es
   * `formState.submitCount`, y el formulario va con `shouldFocusError: false`.
   */
  submitCount: number;
};

/* El primer control al que se llega con Tab: un input oculto con `tabIndex={-1}`
   no cuenta, porque el foco quedaría donde no se ve. Un `RadioGroup` sin opción
   elegida deja todas sus opciones fuera de Tab, y ahí va a la primera. */
const firstControl = (group: HTMLElement) => {
  const controls = [...group.querySelectorAll<HTMLElement>("button,input,select,textarea")].filter(
    (el) => !el.matches(":disabled"),
  );
  return (
    controls.find((el) => el.tabIndex >= 0) ??
    controls.find((el) => el.matches("[role=radio],[role=checkbox]"))
  );
};

const focusField = (id: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
  const target = document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  /* Un grupo de Elise lleva el id en su contenedor y el rótulo por
     `aria-labelledby`; el foco va a la opción marcada o a la primera. */
  const isGroup = target.matches("[role=group],[role=radiogroup]");
  const control = isGroup
    ? (target.querySelector<HTMLElement>("[data-state=checked]") ?? firstControl(target))
    : target;
  const labelledBy = isGroup ? target.getAttribute("aria-labelledby") : null;
  const label =
    (labelledBy ? document.getElementById(labelledBy) : null) ??
    target.closest("fieldset")?.querySelector("legend") ??
    document.querySelector(`label[for="${CSS.escape(id)}"]`) ??
    target;
  label.scrollIntoView({ block: "start" });
  control?.focus({ preventScroll: true });
};

/**
 * El resumen de errores. Va siempre montado: sin errores no dibuja nada, y así
 * recuerda a qué envío ya le dio el foco.
 */
export function ErrorSummary({
  title,
  errors,
  submitCount,
  className,
  ref,
  ...props
}: ErrorSummaryProps): React.JSX.Element | null {
  const inner = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => inner.current as HTMLDivElement);
  const hasErrors = errors.length > 0;

  /* Una vez por envío, también si los errores del servidor llegan después; los
     que aparecen al corregir un campo no le quitan el foco a quien escribe. Corre
     después de pintar, así que gana al foco que `Form` deja en el primer campo. */
  const focusedFor = React.useRef(0);
  React.useEffect(() => {
    if (!hasErrors || submitCount <= focusedFor.current) return;
    focusedFor.current = submitCount;
    inner.current?.focus();
  }, [submitCount, hasErrors]);

  if (!hasErrors) return null;

  return (
    <div
      ref={inner}
      tabIndex={-1}
      data-slot="error-summary"
      className={cn(
        "rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
      {...props}
    >
      <Alert tone="danger">
        {/* Encabezado como el `h2` de GOV.UK: se vuelve a él saltando por encabezados. */}
        <AlertTitle role="heading" aria-level={2}>
          {title}
        </AlertTitle>
        <List>
          {errors.map((error) => (
            <ListItem key={error.id}>
              <Link href={`#${error.id}`} tone="critical" onClick={focusField(error.id)}>
                {error.message}
              </Link>
            </ListItem>
          ))}
        </List>
      </Alert>
    </div>
  );
}
