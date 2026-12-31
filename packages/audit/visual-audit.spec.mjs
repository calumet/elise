/**
 * Auditoría visual de la vitrina, o de otra página con `AUDIT_URL`.
 *
 * Comprueba sobre el DOM ya renderizado las cosas que un typecheck no ve y una
 * captura no delata a simple vista. Cada chequeo existe porque el defecto que
 * busca se coló de verdad. Lo que mide vive en `visual-probe.js`, que corre
 * dentro de la página; axe-core suma sus reglas de contraste y anidamiento.
 *
 *   pnpm audit:visual                               # dos temas, tres anchos, con paneles
 *   pnpm audit:visual --project=light-360           # una combinación
 *   pnpm audit:visual --grep="sin paneles"          # sin abrir los paneles
 *   pnpm audit:visual --grep=movimiento             # abrir y cerrar sin congelar nada
 *   elise-audit --url=http://…                      # contra otra página, desde otro repositorio
 */

import { join } from "node:path";

import AxeBuilder from "@axe-core/playwright";
import { test } from "@playwright/test";

/* Escalas del sistema. Si cambian en elise.css, cambian aca. Los radios que no
   dependen de `--radius` van fijos; los escalones `--radius-*` y sus derivados
   los calcula la sonda con el `--radius` de cada elemento, porque un tema los
   escala y con la escala fija marcaba como sueltos los de sus propios tokens. */
const RADII = [0, 2, 4, 5, 16];
const ICONS = [12, 14, 16, 20, 24];
const TYPOGRAPHY = [11, 12, 13, 14, 16, 20, 24, 30, 36, 48, 60];

const CHECKS = [
  {
    id: "radii",
    title: "Radios fuera de la escala",
    because: "Un radio suelto delata un valor escrito a mano en vez de un token.",
  },
  {
    id: "icons",
    title: "Iconos fuera de la escala",
    because: "Un icono a 14.08px cae en medio pixel y se ve borroso sin que se entienda por que.",
  },
  {
    id: "typography",
    title: "Tamanos de texto fuera de la escala",
    because: "Un tamano fuera de escala pierde el interlineado y el tracking emparejados.",
  },
  {
    id: "fractional",
    title: "Controles en pixeles fraccionarios",
    because:
      "Con una base de espaciado mal elegida, h-10 mide 35.2px y todo queda fuera de rejilla.",
  },
  {
    id: "nesting",
    title: "Elementos interactivos anidados",
    because: "Un <button> dentro de otro es HTML invalido y rompe el foco por teclado.",
  },
  {
    id: "overlap",
    title: "Controles superpuestos",
    because: "Dos iconos en la misma esquina se pisan y solo se nota mirando de cerca.",
  },
  {
    id: "siblings",
    title: "Hermanos de una fila que se pisan",
    because:
      "Dos piezas de la misma fila ocupando el mismo sitio: una se quedo sin ancho y la otra se le monta encima.",
  },
  {
    id: "overflow",
    title: "Contenido que se sale de su contenedor",
    because:
      "Una caja que se quedo en cero sigue pintando lo de dentro, encima de lo que tenga al lado.",
  },
  {
    id: "clip",
    title: "Fondos que desbordan esquinas redondeadas",
    because: "Un hijo opaco sin recorte pinta un rectangulo sobre la curva del contenedor.",
  },
  {
    id: "alignment",
    title: "Filas desalineadas dentro de una lista",
    because: "Una fila sin indicador se corre el ancho del icono respecto de las demas.",
  },
  {
    id: "contrast",
    title: "Contraste por debajo de WCAG AA",
    because: "El tema declara cumplir 4.5:1; conviene comprobarlo y no confiar.",
  },
  {
    id: "padding",
    title: "Relleno lateral sobre relleno lateral",
    because:
      "Una caja que no pinta borde ni fondo suma su relleno al del contenedor y corre el contenido.",
  },
  {
    id: "tabs",
    title: "Pestañas que sobresalen de su columna",
    because:
      "Con el texto alineado al título, el subrayado y la línea de base cubren el relleno de la pestaña y arrancan antes.",
  },
  {
    id: "jump",
    title: "Saltos al empezar o terminar una animación",
    because:
      "Lo que la animación deja fuera, como la separación del contenedor, aparece o desaparece de golpe.",
  },
  {
    id: "scroll",
    title: "Controles que desplazan la página",
    because: "Abrir o cerrar algo no debe mover el scroll de quien lo usa.",
  },
  {
    id: "growth",
    title: "Campos con asa que alargan la vitrina",
    because: "Alargar el campo de una celda estira su fila y con ella toda la página.",
  },
];

const AXE = {
  id: "axe",
  title: "Reglas de axe-core: contraste y anidamiento",
  because: "Un segundo juez, el de WCAG, sobre los mismos dos defectos que mide la sonda.",
};
const AXE_RULES = ["color-contrast", "nested-interactive"];

/* Un panel abierto, en cualquiera de los paquetes: Radix marca su contenido con
   `data-state="open"`. */
const OPEN_PANEL = '[data-slot$="-content"][data-state="open"]';

/* Lo que flota encima de la página y se cierra con Escape. Lo que se abre en
   línea, como un acordeón o una pestaña, no se cierra con Escape y se deja
   abierto, igual que antes. */
const FLOATING = '[data-radix-popper-content-wrapper], [role="dialog"], [role="alertdialog"]';

/* ------------------------------------------------------------------ *
 * Preparación de la página
 * ------------------------------------------------------------------ */

const twoFrames = (page) =>
  page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));

/* Un color a mitad de transición se lee como un valor que nadie escribió (Chrome
   lo reporta como `oklab(...)`) y produce fallos fantasma. Se congelan las
   transiciones antes de medir, y así cada panel queda abierto en el mismo frame. */
const freezeMotion = (page) =>
  page.addStyleTag({
    content: `*, *::before, *::after {
      transition: none !important;
      animation: none !important;
    }`,
  });

/* El cambio se hace por el control de la app. El ThemeProvider es dueño de ese
   atributo y lo reescribe en su siguiente render, con lo cual forzar la clase en
   <html> deja la página a medio camino entre los dos temas. */
const switchToDarkTheme = async (page) => {
  const toggle = page.getByRole("button", { name: /^oscuro$/i }).first();
  if (await toggle.count()) {
    await toggle.click();
  } else {
    await page.evaluate(() => document.documentElement.classList.add("dark"));
  }
  await page.waitForFunction(
    () =>
      document.documentElement.classList.contains("dark") ||
      document.documentElement.dataset.theme === "dark",
    { timeout: 5000 },
  );
};

/* Las secciones son React.lazy: se recorre la página para montarlas y se espera
   a que no quede ningún respaldo de Suspense. */
const mountSections = async (page) => {
  await page.evaluate(async () => {
    const frame = () => new Promise((r) => requestAnimationFrame(r));
    for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight) {
      window.scrollTo(0, y);
      await frame();
    }
    window.scrollTo(0, 0);
  });
  await page.waitForFunction(
    () => !document.querySelector('[class~="min-h-[220px]"][class~="animate-pulse"]'),
  );
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => document.fonts.ready);
  await twoFrames(page);
};

/* La URL entera y no "/": contra `baseURL`, "/" resuelve a la raíz y tira la ruta de
   `AUDIT_URL`, así que cualquier página se auditaba como la portada. */
const HOME = process.env.AUDIT_URL ?? "/";

const watchErrors = (page) => {
  const pageErrors = [];
  /* El cliente de HMR de Vite rechaza cuando su socket se cierra antes de abrir, al
     navegar o cerrar la pestaña rápido. No es un error de la página. */
  page.on("pageerror", (e) => {
    if (!/\/@vite\/client/.test(e.stack ?? "")) pageErrors.push(String(e));
  });
  return pageErrors;
};

/* Sin `AUDIT_URL` se audita la vitrina, y con ella la página propia de cada
   componente que enlaza: ahí están los estados que una celda no enseña. */
const pagesOf = async (page) => {
  if (process.env.AUDIT_URL) return [HOME];
  await page.goto(HOME, { waitUntil: "networkidle", timeout: 60_000 });
  const own = await page
    .locator('a[href^="/c/"]')
    .evaluateAll((links) => [...new Set(links.map((link) => link.getAttribute("href")))]);
  return [HOME, ...own];
};

const open = async (page, theme, url, { frozen = true } = {}) => {
  const response = await page.goto(url, { waitUntil: "networkidle", timeout: 60_000 });
  /* Una página de error vacía no tiene nada que fallar, y pasaba la auditoría. */
  if (response && !response.ok()) throw new Error(`${url} respondió ${response.status()}`);
  if (frozen) await freezeMotion(page);
  if (theme === "dark") await switchToDarkTheme(page);
  await mountSections(page);
  await page.addScriptTag({ path: join(import.meta.dirname, "visual-probe.js") });
  await page.evaluate(
    ([r, i, t]) => {
      window.__RADII = r;
      window.__ICONS = i;
      window.__TYPOGRAPHY = t;
    },
    [RADII, ICONS, TYPOGRAPHY],
  );
};

/* ------------------------------------------------------------------ *
 * Medición
 * ------------------------------------------------------------------ */

const probe = (page) => page.evaluate(() => window.__visualProbe());

/* Con un panel abierto se mide lo que abrirlo pudo cambiar: los paneles que
   flotan y la sección del disparador, que es donde se abre lo que va en línea. */
const probePanel = async (page, trigger) =>
  page.evaluate(
    ([el, floating]) =>
      window.__visualProbe([
        ...document.querySelectorAll(floating),
        el.closest("section") ?? document.body,
      ]),
    [await trigger.elementHandle(), FLOATING],
  );

/* WCAG 1.4.3 exime del contraste el texto de un control inactivo, y la sonda
   también. axe exime el rótulo de un control deshabilitado pero no su
   descripción, así que se marcan las que apunta su `aria-describedby`. */
const markInactiveText = (page) =>
  page.evaluate(() => {
    for (const el of document.querySelectorAll("[data-audit-inactive]")) {
      el.removeAttribute("data-audit-inactive");
    }
    const controls = document.querySelectorAll(
      ':disabled, [aria-disabled="true"], [data-disabled]',
    );
    for (const control of controls) {
      for (const id of (control.getAttribute("aria-describedby") ?? "").split(/\s+/)) {
        if (id) document.getElementById(id)?.setAttribute("data-audit-inactive", "");
      }
    }
  });

const axe = async (page, include) => {
  await markInactiveText(page);
  let builder = new AxeBuilder({ page }).withRules(AXE_RULES).exclude("[data-audit-inactive]");
  if (include) builder = builder.include(include);
  const { violations } = await builder.analyze();
  return violations.flatMap((v) =>
    v.nodes.map((n) => ({
      check: "axe",
      path: n.target.join(" "),
      detail: `${v.id}: ${n.failureSummary?.split("\n").slice(1).join(" ").trim() ?? v.help}`,
    })),
  );
};

/* Lo que delata que un disparador abrió o cerró su panel. Un disparador sin
   ninguno de los dos atributos se mide tras dos frames, que con el movimiento
   congelado bastan para que React pinte. */
const stateOf = (trigger) =>
  trigger.evaluate((el) => `${el.getAttribute("aria-expanded")}|${el.dataset.state}`);

const settle = async (page, trigger, before) => {
  if (before !== "null|undefined") {
    await page
      .waitForFunction(
        ([el, prev]) => `${el.getAttribute("aria-expanded")}|${el.dataset.state}` !== prev,
        [await trigger.evaluateHandle((el) => el), before],
        { timeout: 1000 },
      )
      .catch(() => {});
  }
  await twoFrames(page);
};

/* Corre dentro de la página. Las animaciones se pausan al nacer y se llevan a mano a
   sus dos extremos, así que el resultado no depende de la velocidad de la máquina. */
const installMotion = () => {
  const EDGE = 2;
  const frames = async (n) => {
    for (let i = 0; i < n; i++) await new Promise((r) => requestAnimationFrame(r));
  };
  const nameOf = (el) =>
    `${el.tagName.toLowerCase()}${el.dataset.slot ? `[data-slot="${el.dataset.slot}"]` : ""}`;

  let boxes = [];
  let scrolls = [];
  let rest = [];
  let held = new Set();
  let armed = false;

  const hold = (event) => {
    if (!armed) return;
    for (const animation of event.target.getAnimations({ subtree: true })) {
      if (!Number.isFinite(animation.effect.getComputedTiming().endTime)) continue;
      animation.pause();
      held.add(animation);
    }
  };
  document.addEventListener("animationstart", hold, true);
  document.addEventListener("transitionrun", hold, true);

  const read = () =>
    boxes.map((el) => {
      const { top, height } = el.getBoundingClientRect();
      return { top: top + window.scrollY, height };
    });
  const seek = (edge) => {
    for (const animation of held) {
      const end = animation.effect?.getComputedTiming().endTime ?? 0;
      animation.currentTime = edge === "start" ? 0 : Math.max(0, end - 0.1);
    }
  };

  window.__motionArm = (trigger) => {
    boxes = [];
    for (let el = trigger; el && el !== document.documentElement; el = el.parentElement) {
      boxes.push(el);
    }
    scrolls = [...boxes, document.scrollingElement].map((el) => [el, el.scrollTop]);
    held = new Set();
    armed = true;
    rest = read();
  };

  window.__motionCheck = async () => {
    await frames(4);
    armed = false;
    const findings = [];
    if (held.size) {
      seek("start");
      const first = read();
      seek("end");
      const last = read();
      for (const animation of held) animation.finish();
      await frames(4);
      const after = read();
      boxes.some((el, i) =>
        ["top", "height"].some((side) => {
          if (!el.isConnected || Math.abs(last[i][side] - first[i][side]) < EDGE) return false;
          const edges = [
            ["al empezar", first[i][side] - rest[i][side]],
            ["al terminar", after[i][side] - last[i][side]],
          ].filter(([, px]) => Math.abs(px) >= EDGE);
          if (!edges.length) return false;
          findings.push({
            check: "jump",
            path: `${nameOf(boxes[0])} en ${nameOf(el)}`,
            detail: edges
              .map(
                ([when, px]) =>
                  `${side === "top" ? "posición" : "alto"} ${px.toFixed(1)}px ${when}`,
              )
              .join(", "),
          });
          return true;
        }),
      );
    }
    for (const [el, top] of scrolls) {
      const reachable = Math.min(top, el.scrollHeight - el.clientHeight);
      const moved = el.scrollTop - reachable;
      if (el.isConnected && Math.abs(moved) >= EDGE) {
        findings.push({
          check: "scroll",
          path: nameOf(boxes[0]),
          detail: `${nameOf(el)} se desplaza ${moved.toFixed(0)}px`,
        });
      }
    }
    return findings;
  };
};

const measureMotion = async (page, trigger, act) => {
  const before = await stateOf(trigger);
  await trigger.evaluate((el) => window.__motionArm(el));
  await act();
  await settle(page, trigger, before);
  return page.evaluate(() => window.__motionCheck());
};

/* La página puede traer capas abiertas de por sí: se espera a que vuelvan a ser las de antes. */
const layersBack = (page, count) =>
  page.waitForFunction(
    ([floating, n]) => document.querySelectorAll(floating).length <= n,
    [FLOATING, count],
    { timeout: 2000 },
  );

const isOpen = (trigger) =>
  trigger.evaluate(
    (el) => el.getAttribute("aria-expanded") === "true" || el.dataset.state === "open",
  );

const stretch = async (page, field) => {
  await field.evaluate((el) => el.scrollIntoView({ block: "center" }));
  const height = () => page.evaluate(() => document.documentElement.scrollHeight);
  const before = await height();
  const box = await field.boundingBox();
  const x = box.x + box.width - 4;
  const y = box.y + box.height - 4;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, y + 300, { steps: 6 });
  await page.mouse.up();
  const grown = (await height()) - before;
  if (grown < 2) return [];
  const slot = await field.evaluate((el) => el.dataset.slot ?? el.tagName.toLowerCase());
  return [{ check: "growth", path: slot, detail: `la página crece ${grown}px` }];
};

/* ------------------------------------------------------------------ *
 * Informe
 * ------------------------------------------------------------------ */

/* Se queda con la primera vez que aparece cada fallo, sin repetirlo por cada
   panel abierto encima. */
const report = (findings, pageErrors) => {
  const unique = [];
  const seen = new Set();
  for (const f of findings) {
    const key = `${f.check}|${f.path}|${f.detail}`;
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(f);
  }
  const lines = [];
  for (const c of [...CHECKS, AXE]) {
    const own = unique.filter((f) => f.check === c.id);
    if (own.length === 0) continue;
    lines.push(`FALLA ${c.title}  (${own.length})`, `      ${c.because}`);
    for (const f of own.slice(0, 8)) lines.push(`      · ${f.path}: ${f.detail}  [${f.context}]`);
    if (own.length > 8) lines.push(`      · … y ${own.length - 8} más`);
  }
  if (pageErrors.length) {
    lines.push(`FALLA Errores de JavaScript  (${pageErrors.length})`);
    for (const e of pageErrors.slice(0, 5)) lines.push(`      · ${e}`);
  }
  if (lines.length) throw new Error(`\n${lines.join("\n")}\n`);
};

/* ------------------------------------------------------------------ *
 * Pruebas
 * ------------------------------------------------------------------ */

const contextOf = (info, pages, url) => {
  const { theme, width } = info.project.metadata;
  return pages.length > 1 ? `${theme} @${width}px ${url}` : `${theme} @${width}px`;
};

test("página sin paneles", async ({ page }, info) => {
  const pageErrors = watchErrors(page);
  const findings = [];
  const pages = await pagesOf(page);
  for (const url of pages) {
    await open(page, info.project.metadata.theme, url);
    const context = contextOf(info, pages, url);
    for (const f of [...(await probe(page)), ...(await axe(page))]) {
      findings.push({ ...f, context });
    }
  }
  report(findings, pageErrors);
});

/* Los paneles flotantes solo existen abiertos, y es ahí donde vive la mitad de
   los defectos de alineación y recorte. Con un panel abierto se mide el panel y
   la sección de su disparador, porque abrirlo también mueve lo que tiene
   alrededor. */
test("paneles abiertos", async ({ page }, info) => {
  const pageErrors = watchErrors(page);
  const findings = [];
  const pages = await pagesOf(page);
  for (const url of pages) {
    await open(page, info.project.metadata.theme, url);
    const triggers = await page.locator('[data-slot$="-trigger"]:visible').all();
    for (const [n, trigger] of triggers.entries()) {
      const context = `${contextOf(info, pages, url)}, panel ${n + 1}`;
      try {
        await trigger.scrollIntoViewIfNeeded({ timeout: 2000 });
        const before = await stateOf(trigger);
        const resting = await page.locator(FLOATING).count();
        await trigger.click({ timeout: 2000 });
        await settle(page, trigger, before);
        const panel = (await page.locator(OPEN_PANEL).count()) ? OPEN_PANEL : null;
        for (const f of await probePanel(page, trigger)) findings.push({ ...f, context });
        if (panel) for (const f of await axe(page, panel)) findings.push({ ...f, context });
        await page.keyboard.press("Escape");
        await layersBack(page, resting);
        await twoFrames(page);
      } catch {
        /* un disparador que no abre no es asunto de esta auditoría */
      }
    }
  }
  report(findings, pageErrors);
});

test("movimiento", async ({ page }, info) => {
  const { theme } = info.project.metadata;
  test.skip(theme === "dark", "El movimiento no depende del tema.");
  await page.addInitScript(installMotion);
  const pageErrors = watchErrors(page);
  const findings = [];
  const pages = await pagesOf(page);
  for (const url of pages) {
    await open(page, theme, url, { frozen: false });
    const context = contextOf(info, pages, url);
    const add = (found) => findings.push(...found.map((f) => ({ ...f, context })));
    const triggers = await page
      .locator(
        ':is([data-slot$="-trigger"], [aria-expanded]):visible:not(:disabled, [aria-disabled=true])',
      )
      .all();
    /* Los localizadores van por posición y lo que se abre en línea trae disparadores nuevos. */
    const handles = await Promise.all(triggers.map((trigger) => trigger.elementHandle()));
    const unmeasured = [];
    for (const trigger of handles) {
      try {
        await trigger.evaluate((el) => el.scrollIntoView({ block: "center" }));
        await twoFrames(page);
        const resting = await page.locator(FLOATING).count();
        add(await measureMotion(page, trigger, () => trigger.click({ timeout: 2000 })));
        const floats = (await page.locator(FLOATING).count()) > resting;
        if (!floats && !(await isOpen(trigger))) continue;
        add(
          await measureMotion(page, trigger, () =>
            floats ? page.keyboard.press("Escape") : trigger.click({ timeout: 2000 }),
          ),
        );
        await layersBack(page, resting);
      } catch (error) {
        unmeasured.push(String(error).split("\n")[0]);
      }
    }
    /* Un panel que no se cierra tapa los demás, y la prueba pasaba sin medir nada. */
    if (unmeasured.length > handles.length / 4) {
      throw new Error(
        `${context}: ${unmeasured.length} de ${handles.length} controles sin medir. ${unmeasured[0]}`,
      );
    }
    /* Solo en la vitrina: en un formulario real, que la página crezca es lo normal. */
    if (process.env.AUDIT_URL || url !== HOME) continue;
    for (const field of await page.locator("textarea:visible").all()) {
      const resize = await field.evaluate((el) => getComputedStyle(el).resize);
      if (resize !== "none") add(await stretch(page, field));
    }
  }
  report(findings, pageErrors);
});
