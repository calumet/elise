import { Alert, AlertDescription, AlertTitle } from "@calumet/elise-ui/alert";
import { ErrorSummary, type ErrorSummaryItem } from "@calumet/elise-ui/error-summary";
import * as React from "react";
import type { FieldError, FieldErrors, FieldValues, UseFormReturn } from "react-hook-form";

import { fieldIdsOf } from "./field-ids";
import { useElLabel } from "./i18n";

/** Props de {@link FormErrorSummary}. */
export type FormErrorSummaryProps<
  TFieldValues extends FieldValues = FieldValues,
  TTransformedValues = TFieldValues,
> = {
  form: UseFormReturn<TFieldValues, unknown, TTransformedValues>;
  /**
   * El título del resumen según los cambios que faltan, para nombrar la acción
   * del formulario, como «Para guardar, haga 2 cambios». Por defecto,
   * `forms.errorSummary` y `forms.errorSummaryOne`.
   */
  title?: React.ReactNode | ((count: number) => React.ReactNode);
  /** El título del aviso de un fallo sin campo que señalar, el de `errors.root`. */
  rootTitle?: React.ReactNode;
  /**
   * Los intentos de envío. Por defecto `formState.submitCount`; se suma aquí lo
   * que valida sin pasar por `handleSubmit`, como una consulta previa.
   */
  submitCount?: number;
};

/* `setError` no exige `type`, así que vale con el mensaje. Un campo anidado que
   se llame `type` o `message` trae ahí un objeto, no un texto. */
const isFieldError = (value: object): value is FieldError =>
  typeof (value as FieldError).message === "string" ||
  typeof (value as FieldError).type === "string";

/* Los errores de campo con su nombre, también los de un objeto o una lista
   anidados. El `root` de arriba es el fallo sin campo y va aparte; el de una
   lista, como `items.root`, es el de la lista entera y lleva su nombre. */
const fieldErrors = (errors: FieldErrors, path = ""): [string, FieldError][] =>
  Object.entries(errors).flatMap(([key, value]) => {
    if ((!path && key === "root") || !value || typeof value !== "object") return [];
    const name = !path ? key : key === "root" ? path : `${path}.${key}`;
    return isFieldError(value) ? [[name, value]] : fieldErrors(value as FieldErrors, name);
  });

/* En el orden de la pantalla; lo que no está en ella, al final. */
const byPosition = (a: Element | null, b: Element | null): number => {
  if (!a || !b) return Number(!a) - Number(!b);
  return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
};

/**
 * El resumen de errores de un formulario de `useZodForm`, arriba de los campos.
 * Lee los errores del formulario y enlaza cada uno al control de su `FormField`,
 * en el orden de la pantalla. Un campo con `label` no necesita más que su
 * `name`; uno sin `label` pasa `id={field.id}` a su control. Sale tras
 * un envío que falló en dos campos o más y se enfoca una vez por envío; con uno
 * solo, el foco va a ese campo. El formulario va con
 * `shouldFocusError: false`. Un error sin campo, el de `errors.root`, va en un
 * `Alert` cuando no hay errores de campo.
 *
 * ```tsx
 * <form onSubmit={form.handleSubmit(guardar)}>
 *   <FormErrorSummary form={form} rootTitle="No se guardó" />
 *   <FormField form={form} name="nombre" label="Nombre">
 *     <Input />
 *   </FormField>
 * </form>
 * ```
 */
export function FormErrorSummary<
  TFieldValues extends FieldValues,
  TTransformedValues = TFieldValues,
>({
  form,
  title,
  rootTitle,
  submitCount,
}: FormErrorSummaryProps<TFieldValues, TTransformedValues>): React.JSX.Element {
  const { errors: formErrors, submitCount: submits } = form.formState;
  const attempts = submitCount ?? submits;
  const ids = fieldIdsOf(form.control);
  const linked = fieldErrors(formErrors).flatMap(([name, error]) =>
    error.message ? [{ id: ids.get(name) ?? name, message: error.message }] : [],
  );

  /* Sale solo tras un envío que falló: un valor inválido escrito después de
     guardar no saca el resumen ni le quita el foco a quien escribe.
     `submitCount` vuelve a cero con `reset`, así que el que enfoca el resumen
     cuenta aparte los envíos fallidos. */
  const [seen, setSeen] = React.useState({ attempts: 0, failed: 0, show: false });
  if (attempts !== seen.attempts) {
    const failed = linked.length > 0;
    setSeen({ attempts, failed: seen.failed + Number(failed), show: failed });
  }

  const items: ErrorSummaryItem[] =
    seen.show && typeof document !== "undefined"
      ? linked
          .map((item) => ({ item, element: document.getElementById(item.id) }))
          .sort((a, b) => byPosition(a.element, b.element))
          .map(({ item }) => item)
      : [];
  const defaultTitle = useElLabel(items.length === 1 ? "errorSummaryOne" : "errorSummary", {
    count: items.length,
  });
  const rootMessage = formErrors.root?.message;

  return (
    <>
      <ErrorSummary
        title={typeof title === "function" ? title(items.length) : (title ?? defaultTitle)}
        errors={items}
        submitCount={seen.failed}
      />
      {rootMessage && linked.length === 0 ? (
        <Alert tone="danger">
          {rootTitle ? <AlertTitle>{rootTitle}</AlertTitle> : null}
          <AlertDescription>{rootMessage}</AlertDescription>
        </Alert>
      ) : null}
    </>
  );
}
