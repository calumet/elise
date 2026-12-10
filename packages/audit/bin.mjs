#!/usr/bin/env node
/**
 * Corre la auditoría visual de Elise sobre una página de otro repositorio.
 *
 *   elise-audit install                                   # descarga el Chromium, una vez
 *   elise-audit --url=http://localhost:3000/profesores    # tres anchos, claro y oscuro
 *   elise-audit --url=… --project='light-*'               # lo demás va a Playwright Test
 */

import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { join } from "node:path";

const cli = createRequire(import.meta.url).resolve("@playwright/test/cli");
const args = process.argv.slice(2);

const run = (argv, env = process.env) =>
  process.exit(spawnSync(process.execPath, [cli, ...argv], { stdio: "inherit", env }).status ?? 1);

if (args[0] === "install") run(["install", "chromium", ...args.slice(1)]);

const url =
  args.find((a) => a.startsWith("--url="))?.slice("--url=".length) ?? process.env.AUDIT_URL;
if (!url) {
  console.error("Falta la página: elise-audit --url=http://localhost:3000/ruta");
  process.exit(2);
}

run(
  [
    "test",
    "-c",
    join(import.meta.dirname, "visual-audit.config.mjs"),
    ...args.filter((a) => !a.startsWith("--url=")),
  ],
  { ...process.env, AUDIT_URL: url },
);
