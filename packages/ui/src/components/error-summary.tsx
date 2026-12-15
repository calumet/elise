/**
 * El resumen de errores de un formulario, arriba de los campos.
 *
 * Sale cuando un envío falla en dos campos o más: el foco viene aquí, quien usa
 * lector de pantalla oye la lista entera y quien mira ve un solo sitio con todo
 * lo que falta. Con un solo error no sale y el foco va al campo, que ya dice qué
 * falta. Si ese campo no está en la pantalla, sale el resumen. Si el foco ya
 * estaba en él, como al pulsar Intro dentro, el error se anuncia en una región
 * viva oculta, siempre montada, porque enfocarlo otra vez no dice nada. Lo que
 * se decide al enviar se mantiene: si quedan dos y se corrige uno, el resumen
 * sigue con el que falta.
 *
 * El foco va al contenedor y el rol de alerta lo pone el `Alert` de adentro:
 * con el rol en el elemento enfocado, JAWS leía solo el título. GOV.UK separó
 * los dos por eso.
 *
 * El anillo va con `focus-visible`, como pide la norma de foco de Elise. Los
 * enlaces van en el tono crítico del aviso, no en el azul de enlace.
 *
 * Cada enlace lleva a su campo, o a su grupo con el `id` del grupo. Sube a la
 * vista el rótulo del campo o del grupo, y después enfoca el control sin
 * desplazar: si el navegador desplaza solo hasta el control, el rótulo queda
 * fuera de la pantalla y NVDA anuncia solo el tipo de campo.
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
  /** Lo que hay que hacer, como «Para continuar, haga 2 cambios». */
  title: React.ReactNode;
  errors: readonly ErrorSummaryItem[];
  /**
   * Cada valor nuevo decide si el resumen sale y adónde va el foco; puede
   * volver a cero, como con `reset`. Cuenta los envíos que fallaron, no todos:
   * un envío bueno seguido de un error al escribir no debe moverlo. Con
   * react-hook-form se usa `FormErrorSummary` de `@calumet/elise-forms`, que
   * lleva esa cuenta.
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

/* Sube a la vista el rótulo y enfoca el control; dice si encontró el campo. */
const focusField = (id: string): boolean => {
  const target = document.getElementById(id);
  if (!target) return false;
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
  return true;
};

const followLink = (id: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
  if (focusField(id)) event.preventDefault();
};

/**
 * El resumen de errores. Va siempre montado: sin resumen deja solo su región
 * viva, y así recuerda a qué envío ya le dio el foco.
 */
export function ErrorSummary({
  title,
  errors,
  submitCount,
  className,
  ref,
  ...props
}: ErrorSummaryProps): React.JSX.Element {
  const inner = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => inner.current as HTMLDivElement);
  const hasErrors = errors.length > 0;

  /* Se decide una vez por envío, con los primeros errores que llegan, también si
     los del servidor llegan después; los que aparecen al corregir un campo no le
     quitan el foco a quien escribe. */
  const [attempt, setAttempt] = React.useState<{
    count: number;
    field: string;
    show: boolean;
    announce: React.ReactNode;
  }>({ count: 0, field: "", show: false, announce: null });
  if (hasErrors && submitCount !== attempt.count && typeof document !== "undefined") {
    const first = errors[0];
    const field = first?.id ?? "";
    const show = errors.length > 1 || document.getElementById(field) === null;
    setAttempt({
      count: submitCount,
      field,
      show,
      announce: !show && document.activeElement?.id === field ? first?.message : null,
    });
  } else if (!hasErrors && submitCount < attempt.count) {
    /* Un `reset` devuelve el contador a cero: el envío siguiente es nuevo. */
    setAttempt({ count: submitCount, field: "", show: false, announce: null });
  }

  /* Corre después de pintar, así que gana al foco que `Form` deja en el primer
     campo. */
  React.useEffect(() => {
    if (attempt.count === 0) return;
    if (attempt.show) inner.current?.focus();
    else focusField(attempt.field);
  }, [attempt]);

  /* Montada desde el principio: una región que nace con el texto puesto no se
     anuncia. Cada envío inserta un nodo nuevo, así que el mismo error se vuelve
     a anunciar al enviar otra vez y no al escribir. */
  const status = (
    <div role="status" className="sr-only" data-slot="error-summary-status">
      {attempt.announce ? <span key={attempt.count}>{attempt.announce}</span> : null}
    </div>
  );

  if (!hasErrors || !attempt.show) return status;

  return (
    <>
      {status}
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
                <Link href={`#${error.id}`} tone="critical" onClick={followLink(error.id)}>
                  {error.message}
                </Link>
              </ListItem>
            ))}
          </List>
        </Alert>
      </div>
    </>
  );
}
