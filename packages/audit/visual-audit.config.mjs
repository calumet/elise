/**
 * Configuración de Playwright Test para la auditoría visual.
 *
 * Cada combinación de tema y ancho es un proyecto, y Playwright reparte los
 * proyectos entre sus workers, en paralelo. Lo que se rompe por responsive se
 * rompe donde aprieta, así que los anchos son el estrecho, el borde del
 * breakpoint y el ancho cómodo.
 *
 * Sin `AUDIT_URL`, levanta el showcase ya construido con `vite preview`, o usa
 * el que ya esté corriendo en el puerto 5173. Eso solo existe dentro de Elise;
 * desde otro repositorio, `elise-audit` exige la URL.
 */

import { tmpdir } from "node:os";
import { join } from "node:path";

import { defineConfig } from "@playwright/test";

const URL = process.env.AUDIT_URL;
const THEMES = ["light", "dark"];
const WIDTHS = [360, 768, 1280];

export default defineConfig({
  testDir: ".",
  testMatch: "visual-audit.spec.mjs",
  /* Instalado como dependencia, la carpeta del paquete vive en node_modules. */
  outputDir: join(tmpdir(), "elise-audit"),
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  timeout: 180_000,
  reporter: process.env.CI ? [["github"], ["list"]] : [["list"]],
  use: {
    baseURL: URL ?? "http://localhost:5173",
    /* CHROMIUM_PATH permite usar un navegador ya instalado en el entorno (CI,
       contenedores) en vez del que descarga Playwright. */
    launchOptions: {
      args: ["--no-sandbox"],
      ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}),
    },
  },
  projects: THEMES.flatMap((theme) =>
    WIDTHS.map((width) => ({
      name: `${theme}-${width}`,
      metadata: { theme, width },
      use: { viewport: { width, height: 900 } },
    })),
  ),
  webServer: URL
    ? undefined
    : {
        command: "pnpm --filter showcase preview --port 5173 --strictPort",
        url: "http://localhost:5173",
        reuseExistingServer: true,
        timeout: 60_000,
      },
});
