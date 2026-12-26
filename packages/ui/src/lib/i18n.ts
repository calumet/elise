import * as React from "react";

import { en } from "@/messages/en";
import { es, type Label } from "@/messages/es";

/**
 * Bridge optativo al sistema de i18n de Elise. Lee el React Context que
 * `@calumet/elise-i18n` deposita en `globalThis` vía `Symbol.for`.
 *
 * Si no hay Provider montado (o `elise-i18n` no está instalado), sale el texto
 * del propio paquete en español. Esto permite que el paquete no dependa de
 * `elise-i18n`.
 */

const CONTEXT_KEY = Symbol.for("@calumet/elise.i18n.context");

type I18nCtx = {
  locale?: string;
  translate: (
    namespace: string,
    key: string,
    options?: { fallback?: string } & Record<string, string | number>,
  ) => string;
} | null;

type GlobalScope = {
  [CONTEXT_KEY]?: React.Context<I18nCtx>;
};

const globalScope = globalThis as GlobalScope;

if (!globalScope[CONTEXT_KEY]) {
  globalScope[CONTEXT_KEY] = React.createContext<I18nCtx>(null);
}

const SharedI18nContext = globalScope[CONTEXT_KEY]!;

const NAMESPACE = "ui";
const CATALOGS: Record<string, Record<Label, string>> = { es, en };

/* es-CO usa `es` y en-US usa `en`. Un idioma que Elise no trae cae en español. */
const catalogFor = (locale?: string): Record<Label, string> =>
  CATALOGS[locale?.split("-")[0] ?? ""] ?? es;

const fill = (template: string, vars?: Record<string, string | number>): string =>
  vars
    ? template.replace(/\{(\w+)\}/g, (match, name: string) => String(vars[name] ?? match))
    : template;

export const useElLocale = (): string | undefined => React.useContext(SharedI18nContext)?.locale;

/**
 * El texto de `key` en el idioma activo. Lo que la app defina para la clave en
 * su catálogo manda; si no, sale el del paquete. `vars` rellena los `{nombre}`.
 */
export const useElLabel = (
  key: Label,
  vars?: Record<string, string | number>,
  locale?: string,
): string => {
  const ctx = React.useContext(SharedI18nContext);
  const own = catalogFor(locale ?? ctx?.locale)[key];
  if (ctx) return ctx.translate(NAMESPACE, key, { fallback: own, ...vars });
  return fill(own, vars);
};
