// Comprueba las reglas propias de elise-linter y sus contratos contra
// packages/linter/casos/casos.tsx: cada línea con `data-espera` da justo esa regla, y las
// demás no dan nada.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const CASOS = "packages/linter/casos/casos.tsx";
const CONFIG = "packages/linter/casos/config.ts";

let salida;
try {
  salida = execFileSync("pnpm", ["exec", "oxlint", "-c", CONFIG, "-f", "json", CASOS], {
    encoding: "utf8",
    shell: process.platform === "win32",
  });
} catch (error) {
  // Oxlint sale con 1 cuando hay errores, que aquí son los esperados.
  salida = error.stdout;
}

const encontradas = new Map();
for (const d of JSON.parse(salida).diagnostics) {
  const linea = d.labels[0].span.line;
  encontradas.set(linea, [...(encontradas.get(linea) ?? []), d.code]);
}

const fallos = [];
readFileSync(CASOS, "utf8")
  .split("\n")
  .forEach((texto, i) => {
    const linea = i + 1;
    const espera = texto.match(/data-espera="([^"]+)"/)?.[1];
    const hay = encontradas.get(linea) ?? [];
    if (espera && !hay.includes(espera))
      fallos.push(`${linea}: esperaba ${espera} y salió [${hay}]`);
    if (hay.some((c) => c !== espera)) fallos.push(`${linea}: no esperaba [${hay}]`);
  });

if (fallos.length) {
  console.error(`${CASOS}\n${fallos.join("\n")}`);
  process.exit(1);
}
console.log(`elise-linter: ${encontradas.size} casos con hallazgo, todos esperados.`);
