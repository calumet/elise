/**
 * Plugin de Oxlint con las reglas propias de Elise. Lo cargan `react` y
 * `designSystem()` desde su ruta, así que el proyecto no lo instala aparte.
 *
 * @module
 */

/** El atributo de un elemento JSX que se llama `name`, o `null` si no lo lleva. */
const attribute = (node, name) =>
  node.attributes.find((a) => a.type === "JSXAttribute" && a.name.name === name) ?? null;

const hasSpread = (node) => node.attributes.some((a) => a.type === "JSXSpreadAttribute");

/** Las cadenas literales de una expresión de clases: `"…"`, `` `…` ``, `cn("…", x && "…")`. */
const literals = (node, out = []) => {
  if (!node) return out;
  switch (node.type) {
    case "Literal":
      if (typeof node.value === "string") out.push(node.value);
      break;
    case "TemplateLiteral":
      for (const q of node.quasis) out.push(q.value.cooked ?? "");
      break;
    case "JSXExpressionContainer":
      literals(node.expression, out);
      break;
    case "CallExpression":
      for (const a of node.arguments) literals(a, out);
      break;
    case "ConditionalExpression":
      literals(node.consequent, out);
      literals(node.alternate, out);
      break;
    case "LogicalExpression":
      literals(node.left, out);
      literals(node.right, out);
      break;
    case "ArrayExpression":
      for (const e of node.elements) literals(e, out);
      break;
  }
  return out;
};

/** Las clases del propio elemento: `*:` y `[&...]:` son de los hijos. */
const own = (strings) =>
  strings
    .join(" ")
    .split(/\s+/)
    .filter((c) => c && !/(^|:)(\*|\[&)/.test(c));

/** Las utilidades sin variante: `md:flex` cuenta como `flex`, y `*:flex`, que es de los hijos, no. */
const utilities = (strings) =>
  new Set(
    own(strings).map((c) =>
      c
        .slice(c.lastIndexOf(":") + 1)
        .replace(/^!|!$/g, "")
        .replace(/^(text-[a-z0-9]+)\/\S+$/, "$1"),
    ),
  );

const TEXT_SIZE = /^text-(2xs|xs|sm|base|lg|xl|[2-9]xl)$/;
const FONT_WEIGHT = /^font-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)$/;
const HEADING = /^h[1-6]$/;
/** Los pasos de `SpaceScale` en elise-ui. */
const SCALE = /^(gap(-x|-y)?|space-[xy])-(0|1|2|3|4|5|6|8|10|12|16)$/;
const CHECKED = new Set([
  "div",
  "span",
  "p",
  "ul",
  "ol",
  "li",
  ...["1", "2", "3", "4", "5", "6"].map((n) => `h${n}`),
]);

/** La pila o la rejilla que piden las clases de maquetación, o `null`. */
const layoutFor = (classes, has) => {
  // `inline-flex` e `inline-grid` quedan fuera: las primitivas son de bloque.
  if (has(/^inline-(flex|grid)$/)) return null;
  if (has(/^grid$|^grid-(cols|rows)-/)) return "Grid";
  if (classes.has("flex")) return has(/^flex-col(-reverse)?$/) ? "BlockStack" : "InlineStack";
  if (has(/^space-y-/)) return "BlockStack";
  if (has(/^space-x-/)) return "InlineStack";
  if (has(/^gap(-x|-y)?-/)) return "BlockStack` or `InlineStack";
  return null;
};

/** Qué primitiva reemplaza al elemento, o `null` si sus clases no piden ninguna. */
const primitiveFor = (tag, classes) => {
  const has = (re) => [...classes].some((c) => re.test(c));
  // Va primero: `List` ya trae su columna y su `gap`, y pedir una pila le quitaría los marcadores.
  if ((tag === "ul" || tag === "ol") && has(/^list-(disc|decimal)$/)) return "List";
  const layout = layoutFor(classes, has);
  if (layout) return layout;
  if (has(TEXT_SIZE) || has(FONT_WEIGHT)) return HEADING.test(tag) ? "Heading" : "Text";
  return null;
};

const formMethod = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Un `<form>` lleva `method`: sin él, un envío anterior a la hidratación sale por GET con los campos en la URL.",
    },
  },
  create(context) {
    // El `Form` de elise-ui pinta un `<form>` y se envía igual.
    const forms = new Set();
    return {
      ImportDeclaration(node) {
        if (!/^@calumet\/elise-ui(\/form)?$/.test(node.source.value)) return;
        for (const s of node.specifiers)
          if (s.type === "ImportSpecifier" && s.imported.name === "Form") forms.add(s.local.name);
      },
      JSXOpeningElement(node) {
        if (node.name.type !== "JSXIdentifier") return;
        if (node.name.name !== "form" && !forms.has(node.name.name)) return;
        if (hasSpread(node)) return;
        // `method=""` también sale por GET.
        const method = attribute(node, "method");
        if (method && !(method.value?.type === "Literal" && method.value.value === "")) return;
        // Una función en `action` la envía React por POST, y rechaza un `method` a su lado. Desde
        // aquí no se distingue de una URL en variable, que sí sale por GET: se deja pasar.
        const action = attribute(node, "action")?.value;
        const literal = action?.type === "JSXExpressionContainer" ? action.expression : action;
        if (action && !method && literal?.type !== "Literal" && literal?.type !== "TemplateLiteral")
          return;
        context.report({
          node,
          message:
            'A form without `method` submits with GET before hydration, putting every field in the URL. Add `method="post"`. See docs/reglas-ui.md#4-lo-que-no-se-escribe.',
        });
      },
    };
  },
};

const preferPrimitives = {
  meta: {
    type: "suggestion",
    docs: {
      description:
        "Un elemento HTML con clases de maquetación o de texto se escribe con la primitiva de Elise.",
    },
  },
  create(context) {
    return {
      JSXOpeningElement(node) {
        if (node.name.type !== "JSXIdentifier" || !CHECKED.has(node.name.name)) return;
        const className = attribute(node, "className");
        if (!className) return;
        const strings = literals(className.value);
        let primitive = primitiveFor(node.name.name, utilities(strings));
        if (!primitive) return;
        const tokens = own(strings);
        // La dirección por ancho no tiene prop: va como clase sobre la pila, que se elige por la
        // base. Solo un `flex` sin variante y sin `flex-col` empieza en fila; lo demás apila.
        const direction = tokens.filter((c) => /:!?flex-(row|col)(-reverse)?!?$/.test(c));
        const stack = direction.length > 0 && primitive.endsWith("Stack");
        if (stack)
          primitive =
            tokens.some((c) => /^!?flex!?$/.test(c)) &&
            !tokens.some((c) => /^!?flex-col(-reverse)?!?$/.test(c))
              ? "InlineStack"
              : "BlockStack";
        // Una base invertida también se conserva: la pila no tiene prop para invertir.
        const reverse = primitive.endsWith("Stack")
          ? tokens.filter((c) => /^!?flex-(row|col)-reverse!?$/.test(c))
          : [];
        const keep =
          stack || reverse.length
            ? `, and keep ${[...reverse, ...direction].map((c) => `\`${c}\``).join(" ")} on it as a class`
            : "";
        // Un hueco fuera de la escala sube al paso siguiente, y por encima del último se queda en él.
        // `List` trae su hueco fijo, y `space-x-reverse` o el `!` final no son un paso.
        const offScale =
          primitive === "List"
            ? []
            : tokens.filter((c) => {
                // Se cita con su variante: `md:gap-1.5` lleva a `mdGap`.
                const base = c.slice(c.lastIndexOf(":") + 1).replace(/^!|!$/g, "");
                return (
                  /^(gap(-x|-y)?|space-[xy])-/.test(base) &&
                  !/-reverse$/.test(base) &&
                  !SCALE.test(base)
                );
              });
        const round = offScale.length
          ? `, rounding ${offScale.map((c) => `\`${c}\``).join(" ")} to the next step of the scale, or to 16 above it`
          : "";
        // Las primitivas aceptan `as`: un `<li>` hecho pila sigue siendo `<li>`.
        const tag = node.name.name;
        const native = { List: ["ul", "ol"], Text: ["p"] }[primitive] ?? ["div"];
        const variant =
          tag === "ol" && primitive === "List"
            ? ' with `variant="numbered"`'
            : primitive === "Heading" && tag !== "h2"
              ? ` with \`level={${tag[1]}}\``
              : "";
        const as = primitive !== "Heading" && !native.includes(tag) ? ` with \`as="${tag}"\`` : "";
        context.report({
          node,
          message: `Use \`${primitive}\`${as}${variant} from @calumet/elise-ui instead of a \`<${node.name.name}>\` with layout or text classes${keep}${round}. See docs/reglas-ui.md#17-maquetar-y-escribir-texto.`,
        });
      },
    };
  },
};

export default {
  meta: { name: "elise" },
  rules: {
    "form-method": formMethod,
    "prefer-primitives": preferPrimitives,
  },
};
