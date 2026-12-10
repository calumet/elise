# Linter y Formato

`@calumet/elise-linter` centraliza la configuración de Oxlint y Oxfmt para proyectos TypeScript.

## Instalación

Instala las herramientas base en tu proyecto:

```bash
pnpm add -D @calumet/elise-linter oxlint oxfmt typescript
```

## Oxlint

El config va en `oxlint.config.ts` y no en `.oxlintrc.json`: el formato JSON no
resuelve imports de paquetes, así que es el único que puede extender una
configuración compartida. Necesita Node 22.18 o 24 en adelante.

### Lo normal: `elise()`

```ts
// oxlint.config.ts
import { elise } from "@calumet/elise-linter/oxlint";
import { defineConfig } from "oxlint";

export default defineConfig(elise({ theme: "src/index.css" }));
```

Trae React, las clases validadas contra el tema y las reglas de uso del
catálogo. `theme` es el CSS con `@import "tailwindcss"`; sin él no se validan
las clases. Con `designSystem: false` se apagan las reglas de uso.

Va entero y no por `extends` porque Oxlint no hereda `settings`. Juntar las
piezas a mano es justo donde se pierden, así que eso lo resuelve el paquete.

Abajo están sueltas, por si hace falta armar otra combinación.

### Opción 1: Base (Node, scripts, librerías sin React)

```ts
// oxlint.config.ts
import { defineConfig } from "oxlint";

import { base } from "@calumet/elise-linter/oxlint";

export default defineConfig({ extends: [base] });
```

### Opción 2: React

```ts
// oxlint.config.ts
import { defineConfig } from "oxlint";

import { react } from "@calumet/elise-linter/oxlint";

export default defineConfig({ extends: [react] });
```

Sobre las reglas de React que Oxlint trae de fábrica, el preset apaga la que
sobra con el runtime automático de React 19 y añade dos:

| Regla                      | Severidad | Qué pide                                 |
| -------------------------- | --------- | ---------------------------------------- |
| `react/react-in-jsx-scope` | `off`     | El runtime automático no pide el import  |
| `react/jsx-pascal-case`    | `error`   | Los componentes se nombran en PascalCase |
| `elise/form-method`        | `error`   | Todo `<form>` lleva `method`             |

`elise/form-method` sale de [Lo que no se escribe](reglas-ui.md#4-lo-que-no-se-escribe).
Tampoco acepta `method=""`, que sale por GET igual. Calla ante props
esparcidas, ante una expresión en `method` y ante una en `action` que no sea
cadena literal: React envía por POST una acción que es función y rechaza un
`method` a su lado, y desde el código no se distingue de una URL en variable.
Va en el plugin propio del paquete, `plugin.js`, que el preset carga desde su
ruta: no se instala aparte.

`react/prop-types` no hace falta apagarla: Oxlint no la implementa.

Ninguno de los dos presets enciende la categoría `correctness` de Oxlint. Está
apagada para que la migración desde ESLint no cambiara lo que se exige; sobre
este repositorio son 114 hallazgos, y encenderla es un trabajo aparte.

### Tailwind

`tailwind(entryPoint)` valida las clases contra el tema del proyecto. Como el
tema es de cada proyecto, el `entryPoint` se pasa al extender; en un monorepo
acepta un mapeo de rutas a hojas:

```ts
export default defineConfig({
  extends: [react],
  ...tailwind([
    { files: ["packages/site/**"], use: "packages/site/src/index.css" },
    { files: ["**"], use: "packages/ui/src/tailwind/elise.css" },
  ]),
});
```

Va esparcido y no dentro de `extends` porque `extends` no fusiona `settings`.

El orden de las clases no entra ahí: lo arregla `sortTailwindcss` de Oxfmt al
formatear. Encender además `enforce-sort-order` reportaría lo mismo dos veces.

### Uso del design system

`designSystem()` comprueba cómo se usan los componentes de Elise, no cómo están
hechos. Es para quien consume el catálogo, y {@link elise} ya la incluye.

Reconoce lo que llega de `@calumet/elise-*` y dice qué hacer en su lugar:

```
"font-mono" is not allowed on <Button>: <Button> owns its typography.
```

Lo que comprueba sale de [Reglas de interfaz](reglas-ui.md), que es donde está
escrito quién es dueño de cada medida:

De [Quién es dueño de cada medida](reglas-ui.md#2-quién-es-dueño-de-cada-medida):

- el ancho de una pantalla es de `Container`, así que `max-w-*` no va en otro
- `Card`, `Table` y `DataTable` no ponen borde, radio ni sombra: salen de `SURFACE`
- la tipografía es de `Text` y los suyos, entre ellos `Link`, que es texto; en los demás no pasa

De [Lo que el sistema ya resuelve](reglas-ui.md#3-lo-que-el-sistema-ya-resuelve):

- nada de `opacity-*`: la superficie declara su par de texto, así que va `tone="muted"`
- `Button` ya trae `shrink-0` y `whitespace-nowrap`, así que no lleva `flex-none`,
  `shrink-0` ni `whitespace-*`
- `TabsList` reparte la fila con `fill`, así que no lleva `flex`, `grid`, `grid-*`,
  `w-*` ni `*:flex-*`
- `Box`, `Section`, `PopoverContent` y `TabsContent` tienen la propiedad
  `padding`, así que no llevan `p-*`
- `BlockStack` tiene `gap`, `smGap`, `mdGap` y `lgGap`, e `InlineStack` y
  `Grid` además `gapX`, `gapY` y los de un eje por ancho, así que no llevan
  `gap-*` ni relleno

De [Lo que no se escribe](reglas-ui.md#4-lo-que-no-se-escribe):

- clases armadas por interpolación
- una medida cruda que la escala ya tiene: `max-w-[600px]` cuando existe `max-w-150`

Cada uno responde con la regla y dónde leerla, no con un «no se puede»:

```
A frame's outline comes from `SURFACE`. See docs/reglas-ui.md#2-quién-es-dueño-de-cada-medida.
Use a Button `size`: sm, md, lg, xl, icon, icon-sm.
```

Los mensajes van en inglés, como el resto de la salida del linter: salen junto
a los de Oxlint y los del propio plugin, y mezclar idiomas en un mismo flujo
es peor que elegir cualquiera de los dos. La regla que citan sí está en
español, que es donde vive la documentación.

`ThemeScope` es la excepción: es una sección con su propio tema, y su
`className` lleva la caja (borde, radio, fondo y relleno), como dice su propia
documentación.

Los contratos se amplían con `contracts`.

Esto vale para **todos** los componentes del catálogo, no solo para los que
aparecen en la tabla. Lo que no tiene contrato propio solo acepta `layout`, así
que un `<Badge className="bg-purple-600">` o un `<Input className="rounded-none">`
se reportan igual.

El último se apoya en `no-arbitrary-values`, acotada: [Lo que no se escribe](reglas-ui.md#4-lo-que-no-se-escribe) deja `className` para
una medida fuera de escala, así que la regla solo habla cuando **la escala ya
tiene ese valor** y puede decir cuál. Van exentas las familias que no tienen
escala en el tema (`tracking-*`, `leading-*`, `backdrop-blur-*`, `min-h-*`) y
la tipografía fluida (`text-[clamp(…)]`), que es una decisión y no un descuido.
`text-[13px]` sí se reporta, porque el tema tiene escala de texto.

De las seis reglas del plugin enciende cinco. `no-unknown-classes` la da ya
`tailwind()`.

Además enciende `elise/prefer-primitives`, del plugin propio, que mira lo que
las otras no ven: el HTML. Un `div`, `span`, `p`, `ul`, `ol`, `li` o `h1` a `h6`
con clases de maquetación o de texto pide la primitiva de
[Maquetar y escribir texto](reglas-ui.md#17-maquetar-y-escribir-texto):

```
Use `BlockStack` from @calumet/elise-ui instead of a `<div>` with layout or text classes.
```

Lee las cadenas literales de `className`, también dentro de `cn(...)` y de un
ternario, y quita la variante: `md:flex` cuenta como `flex`. Si la dirección
cambia con el ancho, como `flex-col md:flex-row`, elige la pila por la dirección
de base y pide conservar la clase de dirección sobre ella. Un hueco fuera de la
escala, como `gap-0.5`, también pide la primitiva, y el mensaje dice que suba al
paso siguiente, con 16 como tope. Va en aviso
aunque `severity` sea `error`, mientras los proyectos saldan lo que ya tenían;
con `severity: "off"` se apaga.

Dos reglas escritas que esto **no** puede comprobar: el segundo juego de
anchos de [Lo que no se escribe](reglas-ui.md#4-lo-que-no-se-escribe) cuando
va en un `<div>` suelto, porque `no-restyle` solo mira componentes del
catálogo; y el resto de
[Qué componente para qué trabajo](reglas-ui.md#1-qué-componente-para-qué-trabajo),
que es de qué componente elegir y no de qué clases lleva.

`elise/color-roles` comprueba la parte de
[Pintar con color](reglas-ui.md#18-pintar-con-color) que se ve en las clases,
sobre cualquier elemento y solo con los tokens de Elise:

- opacidad sobre un token, como `bg-background/85` o `ring-primary/12`
- `primary` como trazo: `text-`, `border-`, `ring-`, `outline-`, `divide-` o
  `decoration-primary` pide `-primary-subtle-foreground`. Un borde sobre su
  propio relleno (`border-primary bg-primary`) y el texto de `variant="inverted"`
  (`bg-primary-foreground text-primary`) pasan.
- el sólido de un estado como texto: `text-warning` pide
  `text-warning-subtle-foreground`. Como borde pasa, porque llega a 3:1.
- `bg-accent` fuera de lo elegido. Pasa bajo una variante de estado
  (`data-[state=active]:`, `aria-selected:`, `data-selected:`…) o en una rama
  cuya condición nombra la selección (`seleccionada ? "bg-accent" : …`,
  `isActive && "bg-accent"`).

Lee `className` como `prefer-primitives`, y además resuelve una constante del
módulo por su nombre. Un color propio de la aplicación, escrito con sus propias
clases o con sus variables, no lo toca: es donde va la firma visual de la
aplicación, como un vidrio o un arte de fondo. Lo que no se ve en las clases, como si
algo es pieza o superficie, se revisa a mano. Va con `severity`, como las de
`shadcn/`: en error por defecto.

Para saldar lo que ya había, `severity`:

```ts
overrides: [{ files: ["src/legacy/**"], rules: designSystem({ severity: "warn" }).rules }];
```

Va así y no con un `"shadcn/no-restyle": "warn"` suelto, porque bajar el nivel
de esa forma reemplaza la regla entera y se lleva por delante los contratos.

Las reglas conservan el prefijo `shadcn/`, que es el del plugin que las
implementa hoy. El preset no: quien lo use pide que se vigile el uso de Elise,
no un plugin concreto.

Un límite de ese plugin: las sugerencias de variante (`{{variants}}`) solo
salen en componentes declarados como función. En los que van con
`React.forwardRef`, que en Elise son 46 de 88 archivos, el mensaje sale sin la
lista. El resto de la regla funciona igual.

### Accesibilidad

El preset `react` enciende 28 de las 35 reglas de `jsx-a11y`. Las siete que
quedan fuera se revisaron una por una sobre este catálogo, y sus hallazgos aquí
son falsos positivos por tres causas:

| Causa                                                                                                  | Reglas                                                                                                     |
| ------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| **Delegación**: el manejador vive en un contenedor que recoge el clic de un hijo que ya es interactivo | `click-events-have-key-events`, `no-static-element-interactions`, `no-noninteractive-element-interactions` |
| **Props por spread**: el linter no ve el `href` ni los hijos que llegan en `{...props}`                | `anchor-has-content`                                                                                       |
| **Patrones ARIA sin equivalente nativo**: `listbox`, `option`, `application`, `status`                 | `prefer-tag-over-role`, `no-noninteractive-tabindex`, `no-autofocus`                                       |

La más ruidosa es `prefer-tag-over-role`, con 13 de los 24 hallazgos: pide un
`<option>` donde hay `role="option"`, y `<option>` solo existe dentro de un
`<select>`, donde no caben botones con contenido propio.

### Variantes

Lo que en ESLint era concatenar arrays, aquí son tres cosas:

- **Añadir o pisar una regla**: un `rules` junto al `extends`. Gana siempre el
  que extiende sobre lo extendido.
- **Cambiar reglas para unas rutas**: un `overrides`, con su `files`. Es lo que
  hace este repositorio para declarar que `packages/audit/visual-probe.js` corre en el
  navegador.
- **Cambiar reglas para una carpeta**: un `oxlint.config.ts` o un
  `.oxlintrc.json` dentro de ella. Oxlint los carga solo; el flag
  `--disable-nested-config` es para apagarlos.

## Oxfmt

Oxfmt no tiene `extends`, así que la configuración se esparce:

```ts
// oxfmt.config.ts
import { defineConfig } from "oxfmt";

import formato from "@calumet/elise-linter/oxfmt";

export default defineConfig({ ...formato });
```

Formatea lo mismo que Prettier: TypeScript, JSX, JSON, Markdown, CSS y YAML.
Lo que se ignoraba en `.prettierignore` va en `ignorePatterns`.

Dos ajustes que el formato de Elise fija a propósito:

| Opción            | Valor   | Por qué                                                        |
| ----------------- | ------- | -------------------------------------------------------------- |
| `sortImports`     | `true`  | Es lo que reemplaza a `import/order`                           |
| `sortPackageJson` | `false` | Reordenar claves de un `package.json` es contenido, no formato |

`sortImports` mueve líneas de import enteras entre grupos y nunca toca los
nombres dentro de un import, ni borra uno sin usar, ni fusiona dos del mismo
módulo.

## Scripts sugeridos

```json
{
  "scripts": {
    "lint": "oxlint .",
    "lint:fix": "oxlint . --fix",
    "format": "oxfmt .",
    "format:check": "oxfmt --check ."
  }
}
```

## Referencias

- Oxlint: https://oxc.rs/docs/guide/usage/linter.html
- Oxfmt: https://oxc.rs/docs/guide/usage/formatter.html
- shadcn/lint: https://github.com/shadcn-ui/lint
- Tailwind CSS: https://tailwindcss.com/docs

---

Volver a: [Guía de inicio](guia-inicio.md) | [Arquitectura](arquitectura.md) | [Referencias](referencias.md)
