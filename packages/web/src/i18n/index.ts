import { buildMessages } from "@calumet/elise-i18n";

const modules = import.meta.glob<{ default: unknown }>(["./*.ts", "!./index.ts"], {
  eager: true,
});

export const messages = buildMessages(modules);
