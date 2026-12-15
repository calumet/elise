// Antes de cada orden de Bash, frena lo que los hooks de git no pueden ver: saltárselos y preparar
// un directorio entero. Salir con 2 detiene la orden y le devuelve el motivo a Claude Code.
import { statSync } from "node:fs";
import { resolve } from "node:path";

let entrada = "";
for await (const parte of process.stdin) entrada += parte;
const { tool_input: { command = "" } = {}, cwd = process.cwd() } = JSON.parse(entrada);

const frenar = (motivo) => {
  process.stderr.write(motivo + "\n");
  process.exit(2);
};

if (/core\.hooksPath\s*=/.test(command))
  frenar("core.hooksPath no se cambia: corrige lo que señalan los hooks de .githooks.");

// Cada orden de una cadena con ;, &&, || o | se revisa por separado.
for (const orden of command.split(/;|&&|\|\||\|/)) {
  const palabras = orden.trim().split(/\s+/);
  const i = palabras.indexOf("git");
  if (i === -1) continue;
  // Las opciones globales de git (-C <ruta>, -c <clave=valor>) van antes de la suborden.
  let j = i + 1;
  while (palabras[j] === "-C" || palabras[j] === "-c") j += 2;
  const [sub, ...args] = palabras.slice(j);

  if (["commit", "push", "merge"].includes(sub)) {
    const corta = sub === "commit" && args.some((a) => /^-[a-zA-Z]*n[a-zA-Z]*$/.test(a));
    if (args.includes("--no-verify") || corta)
      frenar("Los hooks de .githooks no se saltan: corrige lo que señalan.");
  }

  if (sub === "add") {
    if (args.some((a) => ["-A", "--all", "-u", "--update"].includes(a)))
      frenar("git add enumera archivos: nada de -A, --all ni -u.");
    for (const ruta of args.filter((a) => !a.startsWith("-"))) {
      let directorio = false;
      try {
        directorio = statSync(resolve(cwd, ruta.replace(/^["']|["']$/g, ""))).isDirectory();
      } catch {}
      if (directorio) frenar(`git add enumera archivos: ${ruta} es un directorio.`);
    }
  }
}
