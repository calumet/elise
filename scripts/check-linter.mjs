// Comprueba las reglas propias de elise-linter y sus contratos contra
// packages/linter/casos/casos.tsx: cada línea con `data-espera` da justo esa regla, y las
// demás no dan nada. Con `data-mensaje`, el mensaje tiene que contener ese texto.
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
const mensajes = new Map();
for (const d of JSON.parse(salida).diagnostics) {
  const linea = d.labels[0].span.line;
  encontradas.set(linea, [...(encontradas.get(linea) ?? []), d.code]);
  mensajes.set(linea, [...(mensajes.get(linea) ?? []), d.message]);
}

// Cada etiqueta de apertura cuenta como un caso, aunque el formateador la parta en varias líneas: un
// hallazgo en cualquiera de ellas es suyo.
const fallos = [];
const lineas = readFileSync(CASOS, "utf8").split("\n");
for (let i = 0; i < lineas.length; i++) {
  const linea = i + 1;
  let fin = i;
  if (/^\s*<[A-Za-z]/.test(lineas[i]))
    while (!/>\s*$/.test(lineas[fin]) && fin < lineas.length - 1) fin++;
  const texto = lineas.slice(i, fin + 1).join(" ");
  const espera = texto.match(/data-espera="([^"]+)"/)?.[1];
  const rango = Array.from({ length: fin - i + 1 }, (_, k) => linea + k);
  const hay = rango.flatMap((l) => encontradas.get(l) ?? []);
  if (espera && !hay.includes(espera)) fallos.push(`${linea}: esperaba ${espera} y salió [${hay}]`);
  if (hay.some((c) => c !== espera)) fallos.push(`${linea}: no esperaba [${hay}]`);
  const mensaje = texto.match(/data-mensaje="([^"]+)"/)?.[1];
  if (mensaje && !rango.flatMap((l) => mensajes.get(l) ?? []).some((m) => m.includes(mensaje)))
    fallos.push(`${linea}: el mensaje no dice «${mensaje}»`);
  i = fin;
}

if (fallos.length) {
  console.error(`${CASOS}\n${fallos.join("\n")}`);
  process.exit(1);
}
console.log(`elise-linter: ${encontradas.size} casos con hallazgo, todos esperados.`);
