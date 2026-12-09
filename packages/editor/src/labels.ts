import { useElLocales, useElTranslate } from "./i18n";
import { en } from "./messages/en";
import { es, type Label } from "./messages/es";

const CATALOGS: Record<string, Labels> = { es, en };

/* es-CO usa `es` y en-US usa `en`. Un idioma que el editor no trae cae en español. */
const catalogFor = (locale?: string): Labels => CATALOGS[locale?.split("-")[0] ?? ""] ?? es;

export type Labels = Record<Label, string>;

export const typeLabel = (t: Labels, type: string): string =>
  ({
    p: t.paragraph,
    h2: t.heading2,
    h3: t.heading3,
    blockquote: t.quote,
    callout: t.callout,
    hr: t.divider,
    img: t.image,
    media_embed: t.video,
    table: t.table,
    text: t.textBlock,
    columns: t.columns,
    column: t.column,
    spacer: t.spacer,
    button: t.buttonBlock,
    gallery: t.gallery,
    file: t.file,
    list: t.listItem,
    td: t.tableCell,
    th: t.tableHeaderCell,
  })[type] ?? type;

export const fill = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match));

export const useLabels = (): Labels => {
  const { locale } = useElLocales();
  const translate = useElTranslate("editor");
  return Object.fromEntries(
    Object.entries(catalogFor(locale)).map(([key, fallback]) => [key, translate(key, fallback)]),
  ) as Labels;
};
