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

/**
 * Las cadenas de una expresión de clases, cada una con la condición que la elige:
 * `"…"`, `` `…` ``, `cn("…", x && "…")`, y una constante del módulo por su nombre.
 */
const pieces = (node, consts = new Map(), test = null, out = []) => {
  if (!node) return out;
  switch (node.type) {
    case "Literal":
      if (typeof node.value === "string") out.push({ text: node.value, test });
      break;
    case "TemplateLiteral":
      for (const q of node.quasis) out.push({ text: q.value.cooked ?? "", test });
      for (const e of node.expressions) pieces(e, consts, test, out);
      break;
    case "Identifier":
      if (consts.has(node.name)) pieces(consts.get(node.name), new Map(), test, out);
      break;
    case "JSXExpressionContainer":
      pieces(node.expression, consts, test, out);
      break;
    case "CallExpression":
      for (const a of node.arguments) pieces(a, consts, test, out);
      break;
    case "ConditionalExpression":
      pieces(node.consequent, consts, node.test, out);
      pieces(node.alternate, consts, node.test, out);
      break;
    case "LogicalExpression":
      pieces(node.left, consts, test, out);
      pieces(node.right, consts, node.operator === "&&" ? node.left : test, out);
      break;
    case "ArrayExpression":
      for (const e of node.elements) pieces(e, consts, test, out);
      break;
  }
  return out;
};

const literals = (node) => pieces(node).map((p) => p.text);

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

const quote = (classes) => classes.map((c) => `\`${c}\``).join(" ");

/**
 * La dirección por ancho no tiene prop: va como clase sobre la pila, que se elige por la base.
 * Solo un `flex` sin variante y sin `flex-col` empieza en fila; lo demás apila. Una base
 * invertida también se conserva, porque la pila no tiene prop para invertir.
 */
const directionFor = (primitive, tokens) => {
  if (!primitive.endsWith("Stack")) return { primitive, keep: "" };
  const byWidth = tokens.filter((c) => /:!?flex-(row|col)(-reverse)?!?$/.test(c));
  const reverse = tokens.filter((c) => /^!?flex-(row|col)-reverse!?$/.test(c));
  const row =
    tokens.some((c) => /^!?flex!?$/.test(c)) &&
    !tokens.some((c) => /^!?flex-col(-reverse)?!?$/.test(c));
  const stack = byWidth.length > 0 ? (row ? "InlineStack" : "BlockStack") : primitive;
  const kept = [...reverse, ...byWidth];
  return {
    primitive: stack,
    keep: kept.length ? `, and keep ${quote(kept)} on it as a class` : "",
  };
};

/**
 * Un hueco fuera de la escala sube al paso siguiente, y por encima del último se queda en él. Se
 * cita con su variante: `md:gap-1.5` lleva a `mdGap`. `List` trae su hueco fijo, y
 * `space-x-reverse` o el `!` final no son un paso.
 */
const roundingFor = (primitive, tokens) => {
  if (primitive === "List") return "";
  const offScale = tokens.filter((c) => {
    const base = c.slice(c.lastIndexOf(":") + 1).replace(/^!|!$/g, "");
    return /^(gap(-x|-y)?|space-[xy])-/.test(base) && !/-reverse$/.test(base) && !SCALE.test(base);
  });
  return offScale.length
    ? `, rounding ${quote(offScale)} to the next step of the scale, or to 16 above it`
    : "";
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
        const direction = directionFor(primitive, tokens);
        primitive = direction.primitive;
        const round = roundingFor(primitive, tokens);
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
          message: `Use \`${primitive}\`${as}${variant} from @calumet/elise-ui instead of a \`<${node.name.name}>\` with layout or text classes${direction.keep}${round}. See docs/reglas-ui.md#17-maquetar-y-escribir-texto.`,
        });
      },
    };
  },
};

const TOKEN =
  "(?:background|foreground|canvas|card|popover|primary|muted|accent|link|destructive|success|warning|info|border|input|ring|track|inverse|sidebar|fill-tertiary|state-hover|state-active)(?:-[a-z-]+)?";
const PAINT =
  "(?:bg|text|border(?:-[xytblrse])?|ring|outline|divide(?:-[xy])?|decoration|fill|stroke|from|via|to|shadow|caret|placeholder)";
const TOKEN_OPACITY = new RegExp(`^${PAINT}-${TOKEN}/`);
const PRIMARY_STROKE =
  /^(text|border(-[xytblrse])?|ring|outline|divide(-[xy])?|decoration)-primary$/;
const STATE_TEXT = /^text-(success|warning|destructive|info)$/;
const CHOSEN_VARIANT =
  /(data-\[state=(active|on|checked|selected)\]|aria-(selected|current|checked|pressed)|aria-\[(selected|current|checked|pressed)|data-(selected|active|highlighted|current)|data-\[(selected|active|highlighted|current))/;
const CHOSEN_TEST = /select|activ|current|checked|pressed|chosen|elegid|seleccion|actual|marcad/i;

/** La variante y la utilidad de una clase: `md:hover:bg-x` da `md:hover:` y `bg-x`. */
const split = (c) => {
  const at = c.lastIndexOf(":") + 1;
  return { variant: c.slice(0, at), base: c.slice(at).replace(/^!|!$/g, "") };
};

const colorRoles = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Cada token de color en su papel: sin opacidad, `primary` como relleno, el estado como texto en `-subtle-foreground` y `accent` solo en lo elegido.",
    },
  },
  create(context) {
    const consts = new Map();
    const source = context.sourceCode ?? context.getSourceCode();
    return {
      Program(node) {
        for (const s of node.body) {
          const d = s.type === "ExportNamedDeclaration" ? s.declaration : s;
          if (d?.type !== "VariableDeclaration" || d.kind !== "const") continue;
          for (const v of d.declarations)
            if (v.id.type === "Identifier" && v.init) consts.set(v.id.name, v.init);
        }
      },
      JSXAttribute(node) {
        if (node.name.name !== "className" || !node.value) return;
        const found = pieces(node.value, consts);
        const all = found.flatMap((p) => p.text.split(/\s+/).filter(Boolean)).map(split);
        const has = (variant, base) => all.some((c) => c.variant === variant && c.base === base);
        const report = (message) =>
          context.report({
            node,
            message: `${message} See docs/reglas-ui.md#18-pintar-con-color.`,
          });
        for (const { text, test } of found) {
          for (const c of text.split(/\s+/).filter(Boolean)) {
            const { variant, base } = split(c);
            if (TOKEN_OPACITY.test(base)) {
              report(
                `\`${c}\` puts opacity on a token, which changes with whatever is underneath and has no computed contrast. Use the token as it is, or ask Elise for the tone.`,
              );
            } else if (PRIMARY_STROKE.test(base)) {
              const ownFill = base.startsWith("text-")
                ? has(variant, "bg-primary-foreground")
                : has(variant, "bg-primary");
              if (!ownFill)
                report(
                  `\`${c}\` uses \`primary\` as a stroke, which falls below 3:1 in dark. \`primary\` is a fill: brand text, icons and lines go in \`${base.replace(/primary$/, "primary-subtle-foreground")}\`.`,
                );
            } else if (STATE_TEXT.test(base)) {
              report(
                `\`${c}\` uses a state's fill as text, which falls below 4.5:1. Use \`${base}-subtle-foreground\`.`,
              );
            } else if (base === "bg-accent" && !CHOSEN_VARIANT.test(variant)) {
              if (test && CHOSEN_TEST.test(source.getText(test))) continue;
              report(
                `\`${c}\` paints \`accent\`, which means chosen, on something that is not. For the brand tint use \`bg-primary-subtle\`; for hover, \`bg-state-hover\`. If it is chosen, put it under its state, like \`data-[state=active]:\` or \`aria-selected:\`.`,
              );
            }
          }
        }
      },
    };
  },
};

export default {
  meta: { name: "elise" },
  rules: {
    "color-roles": colorRoles,
    "form-method": formMethod,
    "prefer-primitives": preferPrimitives,
  },
};
