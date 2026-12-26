import { version } from "@calumet/elise-ui/package.json";

export const VERSION: string = version;
export const REPO_URL = "https://github.com/calumet/elise";
export const CALUMET_URL = "https://calumet.uis.edu.co";
export const DOCS_URL = "https://github.com/calumet/elise/tree/master/docs";
export const INSTALL_COMMAND = "pnpm add @calumet/elise-ui";
export const PACKAGES = [
  "ui",
  "blocks",
  "forms",
  "tables",
  "editor",
  "toasts",
  "alerts",
  "i18n",
  "icons",
  "themes",
] as const;

export const i18nConfig = {
  defaultLocale: "es-CO",
  fallbackLocale: "en-US",
  locales: ["es-CO", "en-US"] as const,
} as const;

export type AppLocale = (typeof i18nConfig.locales)[number];
