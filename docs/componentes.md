# Componentes

`@calumet/elise-ui` exporta 95 subrutas de componente, la mayoría construidas sobre [Radix UI Primitives](https://www.radix-ui.com/primitives). Todos son accesibles y se estilizan con Tailwind CSS. Los más antiguos usan `React.forwardRef`; los nuevos son funciones planas al estilo de React 19, donde `ref` llega como prop normal (ver [CONTRIBUTING.md](../CONTRIBUTING.md)).

> Antes de usar los componentes, completa el setup de Tailwind CSS v4 (Vite + `@tailwindcss/vite`) de la [Guía de inicio](guia-inicio.md).

> `@calumet/elise-ui/theme` no es un componente de catálogo sino la raíz que
> reparte el tema (`ThemeProvider`, `useTheme`, `applyTheme`). Está en
> [Temas](temas.md).

> Los cambios que rompen compatibilidad entre versiones están en el
> [CHANGELOG](../CHANGELOG.md).

> Para elegir entre dos componentes parecidos, o para saber quién es dueño de
> una medida, ver [Reglas de interfaz](reglas-ui.md).

## Importación

```tsx
// Por componente (recomendado)
import { Button } from "@calumet/elise-ui/button";

// Barrel import
import { Button, Dialog, Card } from "@calumet/elise-ui";
```

## Catálogo por categoría

### Primitivas

La capa base sobre la que se compone todo lo demás. Sin ella, cada pantalla
resuelve su layout con Tailwind crudo y termina inventando su propia escala de
espaciado y su propia jerarquía tipográfica, que es justo lo que un design
system debería evitar.

| Componente              | Import                        | Propósito                                       |
| ----------------------- | ----------------------------- | ----------------------------------------------- |
| Box                     | `@calumet/elise-ui/box`       | Contenedor: espaciado, superficie, borde, radio |
| BlockStack, InlineStack | `@calumet/elise-ui/stack`     | Apilado en el eje de bloque / en línea          |
| Grid                    | `@calumet/elise-ui/grid`      | Rejilla de columnas, mobile-first               |
| Container               | `@calumet/elise-ui/container` | Ancho máximo + alineación + gutter responsive   |
| Bleed                   | `@calumet/elise-ui/bleed`     | Rompe el padding del contenedor padre           |
| Text                    | `@calumet/elise-ui/text`      | Primitiva tipográfica                           |
| Heading                 | `@calumet/elise-ui/heading`   | El titular de una sección                       |
| Link                    | `@calumet/elise-ui/link`      | Enlace, con `tone` y `rel` automático           |
| Code                    | `@calumet/elise-ui/code`      | Un identificador dentro de la frase             |
| Kbd                     | `@calumet/elise-ui/kbd`       | Una tecla, en relieve                           |

Las de layout aceptan `as` para elegir la etiqueta HTML, y todas admiten
`className` al final para escapar del sistema cuando hace falta.

`Code` y `Kbd` son dos y no uno con variante porque nombrar una tecla y citar un
valor no son lo mismo: la tecla va en relieve y se lee como algo que se pulsa. Un
atajo de varias teclas son varios `Kbd`, ya que meter dos en una sola caja dibuja
una tecla que no existe.

`Link` va subrayado y no solo teñido, porque el color por sí solo no distingue
nada para quien no lo separa del texto de alrededor, y dentro de un párrafo no
hay forma de saber dónde acaba lo pulsable. Con `target="_blank"` se pone su
`rel` solo.

Donde la fila o la lista ya dicen qué es pulsable, `underline="hover"` lo deja
sin subrayar hasta apuntarlo. Va con el tono que toque: `muted` en un pie o una
lista, que pasa al principal al apuntarlo; `neutral` para el nombre de una
fila; el de siempre para un llamado suelto. Ver
[Reglas de interfaz](reglas-ui.md#11-algo-que-se-pulsa). `weight` le da grueso propio,
como el `medium` del nombre de una fila; sin él hereda el de alrededor.

```tsx
<Link href="/escuelas/sistemas" tone="muted" underline="hover">Ingeniería de Sistemas</Link>
<Link href={`/productos/${id}`} tone="neutral" underline="hover" weight="medium">
  {nombre}
</Link>
<Link href="/docs" underline="hover">Ver el catálogo <ArrowRight /></Link>
```

> **Por que los valores son un conjunto cerrado.** Las props no aceptan valores
> arbitrarios (`padding={4}`, no `padding="17px"`). Además de mantener la
> escala, es un requisito técnico de Tailwind, que escanea el código fuente en
> build y nunca genera una clase construida por interpolación (`` `p-${n}` ``).
> Por eso cada valor posible vive en un mapa estático.

#### BlockStack e InlineStack

Se nombran por el eje lógico de CSS y no por "vertical" y "horizontal", porque
así el nombre sigue siendo correcto si el modo de escritura cambia.

```tsx
import { BlockStack, InlineStack } from "@calumet/elise-ui/stack";

<BlockStack gap={4}>
  <Text size="lg" weight="semibold">
    Facturacion
  </Text>
  <InlineStack gap={2} justify="between">
    <Badge tone="success">Al dia</Badge>
    <Button size="sm">Ver detalle</Button>
  </InlineStack>
</BlockStack>;
```

| Prop                        | Tipo                                                                | Default                   |
| --------------------------- | ------------------------------------------------------------------- | ------------------------- |
| `gap`                       | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16`            | `0`                       |
| `gapX` / `gapY`             | escala de espaciado (solo InlineStack)                              | —                         |
| `smGap` / `mdGap` / `lgGap` | escala de espaciado, desde ese ancho                                | —                         |
| `smGapX` … `lgGapY`         | escala de espaciado, un eje desde ese ancho (solo InlineStack)      | —                         |
| `align`                     | `"start" \| "center" \| "end" \| "stretch" \| "baseline"`           | `"center"` en InlineStack |
| `justify`                   | `"start" \| "center" \| "end" \| "between" \| "around" \| "evenly"` | —                         |
| `wrap`                      | `boolean` (solo InlineStack)                                        | `true`                    |

#### Box

```tsx
import { Box } from "@calumet/elise-ui/box";

<Box padding={4} background="card" border radius="xl" shadow="sm">
  contenido
</Box>;
```

| Prop                                | Tipo                                                                                                | Default    |
| ----------------------------------- | --------------------------------------------------------------------------------------------------- | ---------- |
| `padding` / `paddingX` / `paddingY` | escala de espaciado                                                                                 | —          |
| `background`                        | `"none" \| "card" \| "popover" \| "muted" \| "primary-subtle" \| "sidebar" \| "inverse" \| "scrim"` | `"none"`   |
| `scrimSide`                         | `"bottom" \| "top" \| "start" \| "end"`                                                             | `"bottom"` |
| `border`                            | `boolean \| "strong"`                                                                               | —          |
| `borderSide`                        | `"all" \| "top" \| "bottom" \| "start" \| "end"`                                                    | `"all"`    |
| `radius`                            | `"none" \| "sm" \| "md" \| "lg" \| "xl" \| "full"`                                                  | —          |
| `shadow`                            | `"none" \| "xs" \| "sm" \| "md" \| "lg" \| "xl"`                                                    | —          |
| `overflowHidden`                    | `boolean`                                                                                           | —          |

`background` setea también el color de texto que le corresponde (`card` trae
`text-card-foreground`), así que los pares nunca se desemparejan.

`border` elige el color y `borderSide` el lado. Un encabezado que solo se separa
por abajo es `border borderSide="bottom"`, y el color sigue siendo el del
sistema.

Con `shadow`, el cambio de una sombra a otra se anima con el token de movimiento
del tema. Una barra que pasa de `shadow="none"` a `shadow="sm"` al pegarse arriba
no necesita escribir su transición.

`scrim` es para el texto que va encima de una foto: pinta un velo oscuro que se
concentra abajo, donde va el texto, y llega a transparente pasados dos tercios de
la altura, y declara su par de texto claro, así que `tone="muted"` resuelve contra
él. Es igual en los dos temas, porque la foto también lo es. Ver
[Reglas de interfaz](reglas-ui.md#3-lo-que-el-sistema-ya-resuelve).

`scrimSide` lleva el velo al lado donde va el texto, como `borderSide` lleva el
borde. Un banner con el texto abajo en móvil y a la izquierda en escritorio son
dos cajas:

```tsx
<Box background="scrim" className="absolute inset-0 md:hidden">…</Box>
<Box background="scrim" scrimSide="start" className="absolute inset-0 max-md:hidden">…</Box>
```

#### Grid

`columns` aplica desde el ancho más chico y los breakpoints lo sobrescriben
hacia arriba, al estilo mobile-first.

```tsx
<Grid columns={1} smColumns={2} lgColumns={4} gap={4}>
  {items.map((i) => (
    <Card key={i.id} />
  ))}
</Grid>
```

`gap` separa filas y columnas por igual. Cuando se separan distinto, `gapX`
pisa el hueco entre columnas y `gapY` el hueco entre filas, como `paddingX` y
`paddingY` en `Box`. `InlineStack` los admite también, porque con `wrap` forma
filas.

`smGap`, `mdGap` y `lgGap` cambian el hueco desde ese ancho, como `smColumns`
las columnas, y valen también en `BlockStack`. Sobrescriben hacia arriba a
`gap` en los dos ejes, y también a `gapX` y `gapY`. Para un solo eje desde un
ancho están `smGapX`, `mdGapX`, `lgGapX`, `smGapY`, `mdGapY` y `lgGapY`, en
`Grid` e `InlineStack`, que pisan al hueco de ese ancho en su eje. Una lista que
en móvil separa las filas con un filete y en escritorio es una rejilla de
tarjetas:

```tsx
<Grid columns={1} mdColumns={4} gap={0} mdGapX={5} mdGapY={8}>
  {tarjetas}
</Grid>
```

#### Bleed

Rompe el padding del padre con margen negativo, para que algo llegue al borde
sin tener que sacarle el padding al contenedor entero.

```tsx
<Box padding={4} background="card" border radius="xl" overflowHidden>
  <Text weight="semibold">Resumen</Text>
  <Bleed x={4}>
    <Separator />
  </Bleed>
  <Text size="sm" tone="muted">
    El separador llega de borde a borde.
  </Text>
</Box>
```

El valor tiene que coincidir con el padding del padre; si no, el contenido se
desborda.

#### Text

Cada `size` ya trae su interlineado y su tracking desde los tokens, así que no
hay que combinar `text-*` con `leading-*` y `tracking-*` a mano.

```tsx
<Text as="h2" size="xl" weight="bold" balance>Plan Empresa</Text>
<Text size="sm" tone="muted">Renueva el 14 de septiembre</Text>
<Text size="sm" lines={2}>Descripcion larga que se corta a dos lineas…</Text>
<Text size="xs" family="mono">/srv/app/coma_test1</Text>
```

| Prop                           | Tipo                                                                                             | Default     |
| ------------------------------ | ------------------------------------------------------------------------------------------------ | ----------- |
| `as`                           | `React.ElementType`                                                                              | `"p"`       |
| `size`                         | `"2xs"` a `"3xl"`, y `"4xl"`, `"5xl"` y `"6xl"` para portada                                     | `"base"`    |
| `smSize` / `mdSize` / `lgSize` | Los mismos, desde ese breakpoint                                                                 | —           |
| `weight`                       | `"normal" \| "medium" \| "semibold" \| "bold"`                                                   | `"normal"`  |
| `tone`                         | `"default" \| "muted" \| "primary" \| "success" \| "warning" \| "danger" \| "info" \| "inherit"` | `"default"` |
| `family`                       | `"sans" \| "mono"`                                                                               | `"sans"`    |
| `align`                        | `"start" \| "center" \| "end"`                                                                   | —           |
| `truncate`                     | `boolean`                                                                                        | —           |
| `lines`                        | `2 \| 3 \| 4`                                                                                    | —           |
| `balance`                      | `boolean`                                                                                        | —           |
| `tabular`                      | `boolean`                                                                                        | —           |

`tabular` da a todas las cifras el mismo ancho, para que una columna de horas o
de importes quede alineada: `<Text tabular>10:00</Text>`.

`as` y `size` son independientes a propósito, de modo que un `h2` puede verse
pequeño sin dejar de ser un `h2` para el lector de pantalla.

Un titular de portada no cabe con el mismo tamaño en móvil y en escritorio.
`smSize`, `mdSize` y `lgSize` lo cambian desde ese ancho, como `smColumns` en
`Grid`, y cada tamaño trae su espaciado entre letras, que del `4xl` en adelante
se aprieta más:

```tsx
<Heading level={1} size="3xl" mdSize="6xl">
  Escuela de Ingeniería de Sistemas
</Heading>
```

`tone="inherit"` toma el color de lo que lo rodea. Es el que va dentro de un
`Link` con `tone="neutral"`: con el tono por defecto, el texto fija su color y no
sigue al enlace cuando este cambia al apuntarlo.

`family="mono"` es para un dato de máquina que se lee carácter a carácter: una
ruta, un host, un identificador, una expresión cron. Para uno metido dentro de
una frase está `Code`, que además lo encierra en una caja; ver
[Reglas de interfaz](reglas-ui.md#14-un-dato-de-máquina).

#### Heading

El titular de una sección. Es el único componente que sale en la familia de
titular del tema, `--font-display`, que cae en `--font-sans` mientras no se
defina; un proyecto con una sola fuente ve lo mismo que con un `Text` en
negrita.

```tsx
import { Heading } from "@calumet/elise-ui/heading";

<Heading level={1}>Trabajos de grado</Heading>
<Heading level={2}>En desarrollo</Heading>
<Heading level={2} size="lg">Un h2 que se ve chico</Heading>
```

`level` pone la etiqueta y de ahí sale el tamaño, para que un `h2` no tenga que
elegirlo cada pantalla. Los tres últimos niveles se juntan en el cuerpo: por
debajo de `lg` lo que separa a un titular de su párrafo es el peso, no el
tamaño.

| `level` | Etiqueta | `size` |
| ------- | -------- | ------ |
| 1       | `h1`     | `3xl`  |
| 2       | `h2`     | `2xl`  |
| 3       | `h3`     | `xl`   |
| 4       | `h4`     | `lg`   |
| 5       | `h5`     | `base` |
| 6       | `h6`     | `base` |

Acepta lo mismo que `Text` menos `as`, `truncate` y `lines`. `weight` sale en
`semibold` y `balance` viene puesto, que es lo que un titular quiere.

### Layout

| Componente                                                                                           | Import                           | Radix                                                                           |
| ---------------------------------------------------------------------------------------------------- | -------------------------------- | ------------------------------------------------------------------------------- |
| Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter                                | `@calumet/elise-ui/card`         | —                                                                               |
| Separator                                                                                            | `@calumet/elise-ui/separator`    | [Separator](https://www.radix-ui.com/primitives/docs/components/separator)      |
| AspectRatio                                                                                          | `@calumet/elise-ui/aspect-ratio` | [AspectRatio](https://www.radix-ui.com/primitives/docs/components/aspect-ratio) |
| Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator                      | `@calumet/elise-ui/breadcrumb`   | —                                                                               |
| Sidebar, SidebarProvider, SidebarTrigger, SidebarContent, ...                                        | `@calumet/elise-ui/sidebar`      | —                                                                               |
| Sheet, SheetTrigger, SheetContent, SheetHeader, SheetBody, SheetFooter, SheetTitle, SheetDescription | `@calumet/elise-ui/sheet`        | [Dialog](https://www.radix-ui.com/primitives/docs/components/dialog)            |
| ScrollArea, ScrollBar                                                                                | `@calumet/elise-ui/scroll-area`  | [ScrollArea](https://www.radix-ui.com/primitives/docs/components/scroll-area)   |

### Formularios

| Componente                                                    | Import                                | Radix / Externo                                                                 |
| ------------------------------------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------- |
| Field                                                         | `@calumet/elise-ui/field`             | —                                                                               |
| Form, FormField, FormLabel, FormControl, FormMessage, FormRow | `@calumet/elise-ui/form`              | [Form](https://www.radix-ui.com/primitives/docs/components/form)                |
| Input                                                         | `@calumet/elise-ui/input`             | —                                                                               |
| Textarea                                                      | `@calumet/elise-ui/textarea`          | —                                                                               |
| Label                                                         | `@calumet/elise-ui/label`             | [Label](https://www.radix-ui.com/primitives/docs/components/label)              |
| Checkbox                                                      | `@calumet/elise-ui/checkbox`          | [Checkbox](https://www.radix-ui.com/primitives/docs/components/checkbox)        |
| RadioGroup, RadioGroupItem                                    | `@calumet/elise-ui/radio-group`       | [RadioGroup](https://www.radix-ui.com/primitives/docs/components/radio-group)   |
| InlineError                                                   | `@calumet/elise-ui/inline-error`      | —                                                                               |
| DateField                                                     | `@calumet/elise-ui/date-field`        | [react-day-picker](https://daypicker.dev/)                                      |
| TimePicker                                                    | `@calumet/elise-ui/time-picker`       | —                                                                               |
| NumberField                                                   | `@calumet/elise-ui/number-field`      | —                                                                               |
| SearchField                                                   | `@calumet/elise-ui/search-field`      | —                                                                               |
| fold                                                          | `@calumet/elise-ui/search`            | —                                                                               |
| TagInput                                                      | `@calumet/elise-ui/tag-input`         | —                                                                               |
| Rating                                                        | `@calumet/elise-ui/rating`            | —                                                                               |
| SegmentedControl, SegmentedControlItem                        | `@calumet/elise-ui/segmented-control` | [ToggleGroup](https://www.radix-ui.com/primitives/docs/components/toggle-group) |
| ColorPicker                                                   | `@calumet/elise-ui/color-picker`      | —                                                                               |
| Select, SelectTrigger, SelectValue, SelectContent, SelectItem | `@calumet/elise-ui/select`            | [Select](https://www.radix-ui.com/primitives/docs/components/select)            |
| Switch                                                        | `@calumet/elise-ui/switch`            | [Switch](https://www.radix-ui.com/primitives/docs/components/switch)            |
| Slider                                                        | `@calumet/elise-ui/slider`            | [Slider](https://www.radix-ui.com/primitives/docs/components/slider)            |
| OTPField                                                      | `@calumet/elise-ui/otp-field`         | —                                                                               |
| PasswordField                                                 | `@calumet/elise-ui/password-field`    | —                                                                               |
| ValueField                                                    | `@calumet/elise-ui/value-field`       | Dialog                                                                          |
| FileField                                                     | `@calumet/elise-ui/file-field`        | —                                                                               |
| Combobox, ComboboxField, …                                    | `@calumet/elise-ui/combobox`          | Popover + [cmdk](https://cmdk.paco.me/)                                         |
| MultiCombobox, MultiComboboxField                             | `@calumet/elise-ui/combobox`          | Popover + [cmdk](https://cmdk.paco.me/)                                         |
| FileUpload, FileUploadList, FileUploadItem, ImageUpload       | `@calumet/elise-ui/file-upload`       | —                                                                               |
| Stepper, StepperItem, StepperTitle, StepperDescription        | `@calumet/elise-ui/stepper`           | —                                                                               |

`Checkbox`, `RadioGroupItem` y `Switch` son un `button` con su rol ARIA, no un
`input`, así que envolverlos en un `<label>` no los activaría. Por eso los tres
son campos y no controles sueltos: traen su propio rótulo al lado, más ayuda y
error, con el enlace ya resuelto. `label` es obligatorio, y `labelHidden` lo
esconde a la vista sin quitarlo del árbol de accesibilidad, para cuando lo que
rodea al control ya lo explica (una columna de tabla, una barra de herramientas).

```tsx
<Checkbox
  label="Acepto los términos"
  description="Puedes revocarlo cuando quieras"
  error={errores.acepta}
  required
/>
```

`Checkbox` acepta `checked="indeterminate"` para el caso de una casilla maestra
con solo parte de sus hijas marcadas.

En los radios el reparto es distinto y va por niveles: el rótulo, la ayuda y el
error son del **grupo**, porque la pregunta se hace una vez y las opciones son
las respuestas; un error como «elige una forma de envío» no pertenece a ninguna
opción. Cada opción sí lleva su propia ayuda, para lo que cambia de una a otra, y
puede señalarse con `invalid` como la que dispara el error del grupo.

```tsx
<RadioGroup label="Forma de envío" error={errores.envio} required>
  <RadioGroupItem value="estandar" label="Estándar" description="Llega en tres días" />
  <RadioGroupItem value="expres" label="Exprés" description="Llega mañana" />
</RadioGroup>
```

`InlineError` es el mensaje de error suelto, el mismo que usan `Field` y los
tres controles marcables. Suelto lleva `role="alert"`, porque ningún campo lo
lee; dentro de un campo, el componente pasa `announce={false}`. Lleva icono
además de color, ya que el color por sí solo no distingue nada para quien no
separa el rojo del gris, y debajo de un campo hay dos textos pequeños seguidos
(la ayuda y el error) que si no solo se diferenciarían por eso.

#### La escala de los campos

`Input`, `SelectTrigger`, `ComboboxTrigger`, `DatePicker`, `DateRangePicker` y
`Button` comparten cuatro pasos, para que una fila que los mezcle cuadre de alto
sin que nadie ajuste nada por fuera.

| `size` | Alto | Texto | Cuándo                                      |
| ------ | ---- | ----- | ------------------------------------------- |
| `sm`   | 32px | 13px  | Barra de herramientas, filtros de una tabla |
| `md`   | 36px | 14px  | Formularios, que es casi todo. Por defecto  |
| `lg`   | 40px | 14px  | Un campo solo que pide protagonismo         |
| `xl`   | 44px | 14px  | Táctil: es el mínimo de área de toque       |

El alto y el texto son los mismos en los cuatro controles; el relleno a los
costados no, porque la caja de un botón la marca el rótulo y la de un campo el
valor que se escribe dentro. La escala vive en `FIELD_SIZES`, dentro de
`input`, y de ahí la toman los otros.

Con puntero táctil el texto de los campos y de los disparadores sube a 16px,
con un interlineado fijo de 20px y el mismo alto. Safari en iOS amplía la
página al enfocar un campo de menos de 16px. `Button` conserva su texto, porque
un botón no se enfoca para escribir, y por lo mismo `SelectTrigger` en
`variant="toolbar"` conserva el de los botones de su barra.

En una barra, `SelectTrigger` acepta además `variant="toolbar"`: queda
transparente, más ceñido y con el borde marcado, porque ahí no es un campo que
se rellene ni se valide, y con la caja de campo compite con los que sí lo son.

Un campo ocupa el ancho de su contenedor, como pide un formulario. En una barra
de filtros, `SelectTrigger` y `ComboboxTrigger` aceptan `width="auto"` para
quedar al ancho de lo que llevan; un ancho fijo, si hace falta, va en su
`className`, sin envolverlos en otra caja. El panel de `ComboboxContent` mide lo
que su disparador y nunca menos de 224px.

Un filtro que abre algo más que una lista, como un rango de fechas, no va como
campo en la barra: va con `FilterTrigger` dentro de `PopoverTrigger asChild`.
Vacío lleva borde discontinuo y el nombre; puesto, «Nombre: valor». Mide 32px,
el paso `sm`. Es el mismo que usa `DataTable` en su franja.

#### Los seis campos compuestos

`NumberField`, `SearchField`, `TagInput`, `Rating`, `TimePicker` y `DateField`
comparten la misma capa de campo que `Field`: `label`, `labelHidden`,
`description`, `error` y `required`.

- **`NumberField`.** `min`, `max`, `step`, prefijo y sufijo. Las flechas del
  teclado suben y bajan.
- **`SearchField`.** Lupa al principio y aspa al final en cuanto hay algo
  escrito. El `input` es de tipo `search`, así que Escape lo vacía. Con
  `onValueCommit` avisa de la búsqueda que toca hacer, sin espacios en los
  extremos: 300ms después de la última tecla (`commitDelay`), o al instante con
  Intro o al vaciarlo. No repite el texto que ya avisó. Arriba de una lista o un
  panel va con `variant="row"`: sin recuadro, a todo el ancho y con una línea
  debajo.
- **`fold`.** No es un componente: es la comparación de las búsquedas de
  Elise, que ignora mayúsculas y tildes. `Command`, los combobox,
  `DataTable` y `ChecklistPicker` ya la usan por dentro. Quien filtra sus
  propios datos en memoria con un `SearchField` pliega los dos lados con ella
  para buscar igual: `fold(nombre, locale).includes(fold(texto.trim(), locale))`.
  Una búsqueda que la hace el servidor no la necesita.
- **`TagInput`.** Intro o coma cierra una etiqueta; Retroceso con el campo vacío
  quita la última. Cada etiqueta es un `Chip`.
- **`Rating`.** Se puntúa con las flechas. Con `readOnly` sale del tabulador.
- **`TimePicker`.** Campo que se escribe más un panel con las horas y los minutos:
  dos columnas en escritorio y dos ruedas con «Listo» en el teléfono. En 24 horas y
  `HH:MM`, el mismo criterio que `DateField` con las fechas: un formato que se
  ordena solo y no cambia con el idioma del navegador.
- **`DateField`.** Campo de fecha con calendario emergente. El valor viaja como
  `YYYY-MM-DD` y no como `Date`, porque una fecha de calendario no tiene hora ni
  zona, y en cuanto se guarda un `Date` alguien acaba perdiendo un día al cruzar
  la medianoche. Para el calendario a secas está `Calendar`; para un disparador
  sin campo, `DatePicker`.

`SegmentedControl` es para unas pocas opciones que se excluyen, siempre con una
puesta. Se lee como una sola pieza partida y no como botones sueltos, que es lo
que lo separa de un grupo de alternar: aquí las opciones son las caras de una
misma pregunta. Nunca se queda sin valor, así que volver a pulsar la activa no la
apaga.

#### Field

Agrupa rótulo, control, ayuda y error, y resuelve el enlace de accesibilidad
entre las cuatro partes.

El control se pasa como función y no como hijo directo, de modo que aplicar
`aria-describedby` y `aria-invalid` deja de ser opcional. Con un hijo normal es
fácil escribir el mensaje de error sin enlazarlo, y entonces el lector de
pantalla lo anuncia suelto, sin decir a que campo pertenece.

```tsx
import { Field } from "@calumet/elise-ui/field";

<Field label="Correo" description="Te avisamos ahi" error={errores.email} required>
  {(control) => <Input type="email" {...control} {...register("email")} />}
</Field>;
```

| Prop          | Tipo                                              | Default  | Descripción                            |
| ------------- | ------------------------------------------------- | -------- | -------------------------------------- |
| `label`       | `React.ReactNode`                                 | —        | Requerido                              |
| `children`    | `(control: FieldControlProps) => React.ReactNode` | —        | Requerido; recibe el control           |
| `description` | `React.ReactNode`                                 | —        | Ayuda; sigue visible aunque haya error |
| `error`       | `React.ReactNode`                                 | —        | Su presencia marca el campo inválido   |
| `required`    | `boolean`                                         | —        | Asterisco y `aria-required`            |
| `id`          | `string`                                          | generado | Fuerza el `id` del control             |

La función recibe `id`, `aria-describedby`, `aria-invalid` y `aria-required` ya
calculados. Cuando hay ayuda y error a la vez, `aria-describedby` apunta a los
dos, porque la ayuda hace falta sobre todo en el momento en que algo sale mal. El
párrafo de error no es región viva: se lee al llegar al campo, y al enviar lo
anuncia el resumen de errores o, con un solo error, el foco que llega al campo.
Si interrumpiera, un envío con varios errores pisaría al resumen con un anuncio
por campo.

`Field` no conoce react-hook-form ni Radix Form. Recibe `error` ya resuelto, así
que sirve igual con `useZodForm`, con estado propio o sin librería. Con
`useZodForm` lo cómodo es [`FormField`](utilidades.md#formfield) de
`@calumet/elise-forms`, que pinta este mismo `Field` y le pasa el valor y el error
del esquema.

Para formularios que validan con la API nativa del navegador está `Form` y su
familia, montada sobre Radix Form. Las dos no se mezclan en un mismo campo, ya
que cada una quiere ser dueña del estado.

#### ErrorSummary

El resumen de errores que va arriba del formulario, con un enlace por campo.
Recibe `errors` como `{ id, message }`, con el `id` del control. Con cada
valor nuevo de `submitCount` decide: con dos errores o más sale y se enfoca;
con uno no sale y enfoca ese campo, salvo que no esté en la página, y si el
foco ya estaba en él lo anuncia en una región viva oculta. Lo decidido se
mantiene hasta el envío siguiente. Cada enlace sube a la vista el
rótulo del campo o del grupo, y enfoca el control sin desplazar; para un
`CheckboxGroup` o un `RadioGroup` se pasa el `id` del grupo. Va siempre
montado: sin resumen deja solo esa región viva, y así recuerda a qué envío ya
le dio el foco. `submitCount` cuenta los envíos que fallaron: un envío bueno
seguido de un error al escribir no debe mover el foco. Con `useZodForm` va
`FormErrorSummary` de `@calumet/elise-forms`, que arma la lista y lleva la
cuenta sola. Cuándo va y cómo se conecta al formulario está en
[Patrones de pantalla](patrones-pantalla.md#6-los-estados-de-una-pantalla).

```tsx
<ErrorSummary
  title={`Para guardar, haga ${errores.length} ${errores.length === 1 ? "cambio" : "cambios"}`}
  errors={errores.map((e) => ({ id: e.campo, message: e.mensaje }))}
  submitCount={enviosFallidos}
/>
```

#### Combobox

Select con búsqueda. `Popover` posiciona el panel y `Command` (cmdk) aporta el
filtrado, la navegación por teclado y el patrón ARIA de combobox:
`role="combobox"`, `aria-expanded`, `aria-controls` y `aria-activedescendant`.
Ninguno de esos atributos se replica a mano.

Usa `Select` cuando las opciones sean pocas y conocidas; `Combobox` cuando haya
suficientes como para que buscar sea más rápido que recorrer la lista.

Viene en dos niveles, igual que en Polaris (`Combobox` + `Listbox` como
primitivo, `Autocomplete` como envoltorio):

- **`Combobox` y sus partes.** El primitivo componible. Sostiene el valor y la
  apertura, y no pinta nada por su cuenta.
- **`ComboboxField`.** El envoltorio para el caso común, un array de opciones.
  Esta construido sobre las partes, así que no puede hacer nada que el primitivo
  no permita.

##### ComboboxField

```tsx
import { ComboboxField, type ComboboxOption } from "@calumet/elise-ui/combobox";

const paises: ComboboxOption[] = [
  { value: "co", label: "Colombia", description: "Bogota", keywords: ["bogota"] },
  { value: "mx", label: "Mexico", description: "Ciudad de Mexico" },
];

<ComboboxField options={paises} value={pais} onValueChange={setPais} clearable />;
```

| Prop                | Tipo                                | Default | Descripción                                |
| ------------------- | ----------------------------------- | ------- | ------------------------------------------ |
| `options`           | `ComboboxOption[]`                  | —       | Requerido                                  |
| `value`             | `string`                            | —       | Modo controlado                            |
| `defaultValue`      | `string`                            | —       | Modo no controlado                         |
| `onValueChange`     | `(value: string) => void`           | —       | —                                          |
| `placeholder`       | `string`                            | i18n    | Texto del disparador sin selección         |
| `searchPlaceholder` | `string`                            | i18n    | —                                          |
| `emptyMessage`      | `ReactNode \| (query) => ReactNode` | i18n    | Como función recibe lo escrito             |
| `clearable`         | `boolean`                           | `false` | Muestra una X para volver a sin valor      |
| `size`              | `"sm" \| "md" \| "lg"`              | `"md"`  | —                                          |
| `modal`             | `boolean`                           | —       | El panel lleva su propio bloqueo de scroll |
| `name`              | `string`                            | —       | Emite un input oculto para forms nativos   |
| `disabled`          | `boolean`                           | —       | —                                          |

`ComboboxOption` acepta `value`, `label`, `description`, `disabled`, `group`
(agrupa bajo un encabezado), `level` y `keywords`. Con `keywords` se suman
términos extra por los que la opción también se encuentra, útil para que
"bogota" encuentre Colombia.

**`modal` dentro de un diálogo.** El bloqueo de scroll del `Dialog` cancela la
rueda sobre la lista del combobox, que entonces solo se recorre con las flechas
o arrastrando la barra. Con `modal` el panel lleva el suyo y la rueda vuelve a
llegar. Fuera de un diálogo no hace falta.

**`level` para una lista que aplana un árbol.** La raíz es 0 y cada nivel sangra
16px, la misma medida que `Tree`. `group` no cubre este caso, porque agrupa en
un solo escalón y con encabezado, mientras que un árbol tiene profundidad
arbitraria y padres que también se eligen.

```tsx
const menu: ComboboxOption[] = [
  { value: "raiz", label: "Raiz del menu" },
  { value: "academica", label: "Informacion academica", level: 1 },
  { value: "horario", label: "Horario", level: 2 },
];
```

La sangría va en el contenido de la fila y no en la fila, de modo que el
resaltado del teclado sigue midiendo lo mismo a cualquier profundidad.

##### Partes componibles

Para carga asíncrona, secciones a medida o acciones dentro de la lista:

```tsx
<Combobox value={valor} onValueChange={setValor} open={abierto} onOpenChange={setAbierto}>
  <ComboboxTrigger onClear={valor ? () => setValor("") : undefined}>
    <ComboboxValue placeholder="Buscar paquete…">{valor}</ComboboxValue>
  </ComboboxTrigger>

  {/* shouldFilter={false}: la lista ya viene filtrada de afuera */}
  <ComboboxContent shouldFilter={false}>
    <ComboboxInput value={texto} onValueChange={setTexto} />
    <ComboboxList>
      {cargando ? (
        <ComboboxLoading />
      ) : (
        <>
          <ComboboxEmpty>{(query) => `Ningún paquete coincide con «${query}»`}</ComboboxEmpty>
          {resultados.map((p) => (
            <ComboboxItem key={p} value={p}>
              {p}
            </ComboboxItem>
          ))}
          <ComboboxSeparator />
          <ComboboxItem value="__nuevo" onSelect={crear}>
            + Crear paquete nuevo
          </ComboboxItem>
        </>
      )}
    </ComboboxList>
  </ComboboxContent>
</Combobox>
```

| Parte               | Propósito                                                             |
| ------------------- | --------------------------------------------------------------------- |
| `Combobox`          | Raíz: valor, apertura y `Popover`. `closeOnSelect` para múltiple      |
| `ComboboxTrigger`   | Botón disparador. `size`, y `onClear` para la X                       |
| `ComboboxValue`     | Texto del disparador; cae en `placeholder` si no recibe children      |
| `ComboboxContent`   | Panel + `Command`. `shouldFilter={false}` desactiva el filtrado       |
| `ComboboxInput`     | Campo de búsqueda                                                     |
| `ComboboxList`      | Contenedor desplazable                                                |
| `ComboboxEmpty`     | Sin resultados. Por defecto nombra lo escrito; como función lo recibe |
| `ComboboxGroup`     | Sección con encabezado                                                |
| `ComboboxItem`      | Opción. `keywords`, e `icon` para items que son acciones              |
| `ComboboxSeparator` | Divisor                                                               |
| `ComboboxLoading`   | Fila con spinner                                                      |

> `ComboboxValue` no adivina la etiqueta a partir del valor, porque los items
> viven dentro del panel y se desmontan al cerrarlo. Quien compone es dueño de
> su estado y pasa el texto, que en `ComboboxField` sale de sus `options`.

La opción **elegida** se marca con peso semibold y un check al final de la fila;
el fondo gris es el **resaltado del teclado**, que se mueve con las flechas. Son
dos estados distintos y se leen a la vez.

> El check va al final y solo existe cuando el item está elegido, en vez de
> reservarle una columna al inicio. Así todas las filas (opciones, acciones,
> elegidas o no) arrancan en la misma x. Es como lo resuelve Polaris en su
> `TextOption`; con el check al inicio, cualquier fila sin el queda corrida el
> ancho del icono.

Los textos por defecto salen del puente i18n (`ui.comboboxPlaceholder`,
`ui.comboboxSearch`, `ui.comboboxEmpty`, `ui.clear`, `ui.loading`) y cualquiera
se sobrescribe por prop.

##### Selección múltiple

`MultiCombobox` comparte todas las partes con `Combobox`. Lo único que cambia es
que acumula un array y que elegir un item ya elegido lo quita. El panel se queda
abierto por defecto, ya que cerrarlo tras cada elección obliga a reabrir para la
siguiente.

`MultiComboboxField` es el envoltorio equivalente. Muestra lo elegido como chips
removibles dentro del disparador y, a partir de `maxChips`, resume el resto con
«+N» para que el control no crezca sin límite.

```tsx
<MultiComboboxField options={tecnologias} value={stack} onValueChange={setStack} maxChips={2} />
```

> La X de cada chip es un `<span role="button">` y no un `<button>`, dado que
> vive dentro del disparador y un botón dentro de otro es HTML inválido. El
> disparador sigue siendo el único control enfocable con Tab.

#### FileUpload

Área para soltar o elegir archivos.

Reporta **siempre las dos listas** (aceptados y rechazados, con el motivo) en
vez de descartar en silencio lo que no pasa. Un archivo que desaparece sin
explicación es el peor resultado posible de un campo de subida; la idea viene
del `DropZone` de Polaris, que separa `onDropAccepted` de `onDropRejected`.

No guarda los archivos ni los muestra. Esa parte se compone con `FileUploadList`
y `FileUploadItem`, para que la lista pueda vivir donde haga falta.

```tsx
<FileUpload
  multiple
  accept="image/*,.pdf"
  maxSize={1024 * 1024}
  hint="Imagenes o PDF, hasta 1 MB por archivo"
  onFiles={(aceptados, rechazados) => {
    setArchivos((p) => [...p, ...aceptados]);
    setRechazados(rechazados);
  }}
/>

<FileUploadList>
  {archivos.map((f, i) => (
    <FileUploadItem key={i} name={f.name} size={f.size} onRemove={() => quitar(i)} />
  ))}
</FileUploadList>
```

| Prop        | Tipo                                              | Default | Descripción                      |
| ----------- | ------------------------------------------------- | ------- | -------------------------------- |
| `accept`    | `string`                                          | —       | Filtro nativo: `"image/*,.pdf"`  |
| `multiple`  | `boolean`                                         | `false` | —                                |
| `maxSize`   | `number`                                          | —       | Bytes, por archivo               |
| `validator` | `(file: File) => boolean`                         | —       | Regla propia; `false` lo rechaza |
| `onFiles`   | `(aceptados, rechazados: RejectedFile[]) => void` | —       | —                                |
| `invalid`   | `boolean`                                         | —       | Marca el área como inválida      |
| `label`     | `string`                                          | i18n    | Texto principal                  |
| `hint`      | `string`                                          | —       | Formatos y tamaño admitidos      |

`RejectedFile` trae `{ file, reason }`, con `reason` en `"type" | "size" | "custom"`.

`ImageUpload` es la misma área para una sola imagen, que la muestra dentro: la
de un banner, una portada. Sin `value` pinta `FileUpload`; con un `File` o un
`StoredFile` (el de `FileField`), la imagen llena el área en `aspectRatio`, y
soltar otra encima o pulsar «Reemplazar» la cambia. «Quitar» solo aparece con
`onRemove`, así que un campo obligatorio no lo ofrece. Es un componente aparte y
no un `variant` porque tiene valor y `FileUpload` no: con un `variant`, `value`
sobraría en uno y `multiple` en el otro.

```tsx
<ImageUpload
  aspectRatio={2}
  maxSize={2 * 1024 * 1024}
  hint="JPG o PNG, hasta 2 MB"
  value={imagen}
  onFiles={([elegida], rechazados) => {
    if (elegida) setImagen(elegida);
    setRechazados(rechazados);
  }}
/>
```

Para una imagen pequeña entre otros ajustes, como un logo, `FileField` ocupa una
fila y no se lleva la sección.

#### Stepper

Indicador de progreso por pasos. El orden es la información que transmite y un
lector de pantalla debe poder anunciarlo, de ahí que se renderice como un `<ol>`
y no como una fila de divs.

El estado de cada paso lo decide quien lo usa, con `status`. El componente no lo
deduce de un índice, porque un flujo real salta pasos y vuelve atrás.

```tsx
<Stepper>
  {pasos.map((p, i) => (
    <StepperItem
      key={p.titulo}
      status={i < actual ? "complete" : i === actual ? "current" : "upcoming"}
      indicator={i < actual ? undefined : i + 1}
      last={i === pasos.length - 1}
    >
      <StepperTitle>{p.titulo}</StepperTitle>
      <StepperDescription>{p.descripcion}</StepperDescription>
    </StepperItem>
  ))}
</Stepper>
```

| Prop          | Tipo                                    | Default           | Descripción                          |
| ------------- | --------------------------------------- | ----------------- | ------------------------------------ |
| `orientation` | `"horizontal" \| "vertical"`            | `"horizontal"`    | En `Stepper`                         |
| `status`      | `"complete" \| "current" \| "upcoming"` | `"upcoming"`      | En `StepperItem`                     |
| `indicator`   | `React.ReactNode`                       | check si completo | Número o icono del indicador         |
| `last`        | `boolean`                               | —                 | Oculta la línea; ponelo en el último |

El paso actual lleva `aria-current="step"`, y completo y actual anuncian su
estado con texto para lectores de pantalla.

### Navegación

| Componente                                                   | Import                              | Radix                                                                                 |
| ------------------------------------------------------------ | ----------------------------------- | ------------------------------------------------------------------------------------- |
| Tabs, TabsList, TabsTrigger, TabsContent                     | `@calumet/elise-ui/tabs`            | [Tabs](https://www.radix-ui.com/primitives/docs/components/tabs)                      |
| Accordion, AccordionItem, AccordionTrigger, AccordionContent | `@calumet/elise-ui/accordion`       | [Accordion](https://www.radix-ui.com/primitives/docs/components/accordion)            |
| Collapsible, CollapsibleTrigger, CollapsibleContent          | `@calumet/elise-ui/collapsible`     | [Collapsible](https://www.radix-ui.com/primitives/docs/components/collapsible)        |
| NavigationMenu, NavigationMenuList, NavigationMenuItem, ...  | `@calumet/elise-ui/navigation-menu` | [NavigationMenu](https://www.radix-ui.com/primitives/docs/components/navigation-menu) |
| Menubar, MenubarMenu, MenubarTrigger, MenubarContent, ...    | `@calumet/elise-ui/menubar`         | [Menubar](https://www.radix-ui.com/primitives/docs/components/menubar)                |
| DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, ...  | `@calumet/elise-ui/dropdown-menu`   | [DropdownMenu](https://www.radix-ui.com/primitives/docs/components/dropdown-menu)     |
| ContextMenu, ContextMenuTrigger, ContextMenuContent, ...     | `@calumet/elise-ui/context-menu`    | [ContextMenu](https://www.radix-ui.com/primitives/docs/components/context-menu)       |

`TabsList` lleva `variant="underline"` por defecto: la activa se subraya, y
donde no caben la fila se desplaza a lo ancho. Con `variant="capsule"` las
pestañas son cápsulas con el radio de `ToggleGroup` y la activa lleva el gris plano `fill-tertiary`, sin
subrayado ni borde. Es para filtrar una lista por categoría dentro de un diálogo o una
sección, y donde no caben parte en renglones: un filtro tiene que enseñar todas
sus opciones, y con desplazamiento las que quedan fuera no se ven. El teclado,
`aria-selected` y el foco son los mismos en las dos.

```tsx
<Tabs value={facultad} onValueChange={setFacultad}>
  <TabsList variant="capsule" aria-label="Facultad">
    <TabsTrigger value="todas">Todas</TabsTrigger>
    <TabsTrigger value="ingenieria">Ingeniería</TabsTrigger>
    <TabsTrigger value="otras">Facultades y otras</TabsTrigger>
  </TabsList>
</Tabs>
```

La fila arranca en el borde del contenido: el subrayado y la línea de base
quedan bajo el título que va encima de un listado, y el texto entra con el
relleno de la pestaña.

Con `fill`, la fila ocupa todo el ancho y las pestañas se lo reparten por
igual, como los siete días de un horario en un teléfono. `TabsContent` trae
relleno; con `padding="none"` su contenido queda alineado con la fila de
pestañas y el título que lleva encima.

`Accordion` es una tarjeta por defecto. Con `variant="flush"` pierde la tarjeta y
cada sección es una barra a todo el ancho, separada por un filete, como la barra
de sección que en móvil sustituye a la columna lateral. Sus hijos se apilan, así
que el rótulo puede llevar dos líneas:

```tsx
<Accordion type="single" collapsible variant="flush" className="xl:hidden">
  <AccordionItem value="seccion">
    <AccordionTrigger>
      <Text as="span" size="xs" tone="muted">
        Programas
      </Text>
      <Text as="span">Ingeniería de Sistemas</Text>
    </AccordionTrigger>
    <AccordionContent>…</AccordionContent>
  </AccordionItem>
</Accordion>
```

`Collapsible` sigue sin aspecto propio, para cuando el disparador es otra cosa,
como un botón.
| Pagination, PaginationContent, PaginationItem | `@calumet/elise-ui/pagination` | — |

Con `href`, los pasos (`PaginationPrevious`, `PaginationNext`, `PaginationFirst` y
`PaginationLast`) son enlaces, para la paginación en la que cada página tiene su
dirección. Con `disabled` vuelven a ser un botón apagado.
| UserMenu | `@calumet/elise-ui/user-menu` | [DropdownMenu](https://www.radix-ui.com/primitives/docs/components/dropdown-menu) |

#### Lo que no es una sección, en el cajón de móvil

Una cabecera de portal casi siempre lleva algo más que el menú: una franja de
redes, los botones de sesión, un aviso. Eso va en
`NavigationMenuDrawerHeader` y `NavigationMenuDrawerFooter`, que se escriben
dentro de `NavigationMenuList` y salen del reparto de la fila.

```tsx
<NavigationMenuList>
  <NavigationMenuDrawerHeader>
    <Redes />
    <Button variant="outline" size="sm">
      Registrarse
    </Button>
    <Button size="sm">Ingresar</Button>
  </NavigationMenuDrawerHeader>

  <NavigationMenuItem>…</NavigationMenuItem>

  <NavigationMenuDrawerFooter>
    <Text size="xs" tone="muted">
      Universidad Industrial de Santander
    </Text>
  </NavigationMenuDrawerFooter>
</NavigationMenuList>
```

Solo se ven en el cajón. En escritorio no se pintan, porque ahí ese contenido
tiene su sitio en la barra, y tampoco entran en la cuenta de lo que cabe en la
fila: no se les clona el `hidden`, no se les mide el ancho ni se vuelven a
montar dentro del grupo de desbordamiento.

Los dos son `div` y aceptan `className`, así que el contenido y su reparto son
de quien los escribe. La banda trae la sangría de los items del cajón, para que
lo de adentro arranque en la misma vertical que las secciones.

El cajón cae en su propia línea dentro del contenedor de la fila. Ese contenedor
separa solo en horizontal, con `gapX` o `gap-x-*`: una separación vertical no se anima con
el cajón, y la barra salta al abrirlo y al cerrarlo.

#### Lo que no cabe en la fila

Las secciones que no caben pasan a «Más», que las muestra todas a la vista en
hasta cuatro columnas. Hasta cuatro secciones llevan una columna cada una; con
más, las cortas se apilan. El disparador de cada una queda de rótulo y lo de su
panel va debajo, tal como se escribió. Su `className` y sus eventos no se aplican
ahí: describen un botón y un panel que flota.

#### La fila dentro de una caja propia

La fila cuenta lo que cabe contra su padre. Si la app la mete en una caja suya,
como un riel que se ciñe a las secciones, el padre es esa caja y la cuenta sale
mal. `NavigationMenuArea` marca el sitio contra el que se cuenta, y el aspecto
del riel queda en un elemento de la app:

```tsx
<NavigationMenuArea className="grow-4 basis-0 max-md:contents md:flex md:justify-center">
  <div className="max-md:contents md:rounded-full md:bg-card md:p-1 md:ring-1 md:ring-border">
    <NavigationMenuList className="md:mx-0">…</NavigationMenuList>
  </div>
</NavigationMenuArea>
```

El relleno y el borde de lo que haya en medio se descuentan, y sus márgenes no:
uno `auto` vale lo que sobra. Por eso el riel se centra con `flex` en el área.
Con `max-md:contents` en los dos, el cajón de móvil sigue cayendo en su propia
línea.

#### Lo que cambia con el cajón abierto

`drawerOpen` y `onDrawerOpenChange` dan el estado del cajón de móvil a la app,
como el `open` y `onOpenChange` de Radix. Sirve para que la cabecera cambie con
él, por ejemplo dejar de ir clara sobre una portada oscura mientras el cajón la
tapa. Sin ellas, el cajón guarda su estado por dentro.

```tsx
<NavigationMenu drawerOpen={abierto} onDrawerOpenChange={setAbierto}>
  …
</NavigationMenu>
```

### Feedback

| Componente                                                                             | Import                            | Radix                                                                           |
| -------------------------------------------------------------------------------------- | --------------------------------- | ------------------------------------------------------------------------------- |
| Toast, ToastProvider, ToastViewport, ToastTitle, ToastDescription, ToastClose          | `@calumet/elise-ui/toast`         | [Toast](https://www.radix-ui.com/primitives/docs/components/toast)              |
| AlertDialog, AlertDialogTrigger, AlertDialogContent, ...                               | `@calumet/elise-ui/alert-dialog`  | [AlertDialog](https://www.radix-ui.com/primitives/docs/components/alert-dialog) |
| Progress                                                                               | `@calumet/elise-ui/progress`      | [Progress](https://www.radix-ui.com/primitives/docs/components/progress)        |
| Skeleton                                                                               | `@calumet/elise-ui/skeleton`      | —                                                                               |
| Alert, AlertTitle, AlertDescription                                                    | `@calumet/elise-ui/alert`         | —                                                                               |
| SaveBar, SaveBarDiscardDialog, useRetain                                               | `@calumet/elise-ui/save-bar`      | —                                                                               |
| ErrorSummary                                                                           | `@calumet/elise-ui/error-summary` | —                                                                               |
| Badge                                                                                  | `@calumet/elise-ui/badge`         | —                                                                               |
| Chip                                                                                   | `@calumet/elise-ui/chip`          | —                                                                               |
| Spinner                                                                                | `@calumet/elise-ui/spinner`       | —                                                                               |
| EmptyState, EmptyStateMedia, EmptyStateTitle, EmptyStateDescription, EmptyStateActions | `@calumet/elise-ui/empty-state`   | —                                                                               |

#### Badge vs Chip

Se parecen de lejos y no son lo mismo.

|          | `Badge`                         | `Chip`                   |
| -------- | ------------------------------- | ------------------------ |
| qué dice | un estado que el sistema afirma | un dato que alguien puso |
| color    | `tone` semántico                | `color` sin semántica    |
| se quita | no                              | con `onRemove`           |

Un badge dice «este pedido está despachado»; un chip dice «filtraste por
_frontend_». Por eso el chip no lleva tono: teñir de rojo un filtro que el
usuario escribió no significaría nada. Y por eso su tipografía es la del texto y
no la de una etiqueta, ya que lo que va dentro es contenido que se lee, no un
rótulo que se ojea.

No existe un `Tag`. Lo que se suele llamar así es este chip.

#### Alert vs AlertDialog

`Alert` es un mensaje en línea que se renderiza dentro del flujo de la página y
no interrumpe. `AlertDialog` es modal y bloquea hasta que el usuario decide. Si
el mensaje no exige una decisión, es `Alert`.

Los tonos `danger` y `warning` se anuncian con `role="alert"`, que interrumpe al
lector de pantalla; `info` y `success` usan `role="status"`, que espera a que
termine de leer lo que estaba diciendo.

```tsx
import { Alert, AlertTitle, AlertDescription } from "@calumet/elise-ui/alert";

<Alert tone="warning">
  <AlertTitle>Tu plan vence en 5 dias</AlertTitle>
  <AlertDescription>Renueva para no perder los reportes programados.</AlertDescription>
</Alert>;

// Con boton de cierre
<Alert tone="danger" onDismiss={() => setVisible(false)}>
  <AlertTitle>No pudimos procesar el pago</AlertTitle>
</Alert>;
```

| Prop        | Tipo                                           | Default  | Descripción                           |
| ----------- | ---------------------------------------------- | -------- | ------------------------------------- |
| `tone`      | `"info" \| "success" \| "warning" \| "danger"` | `"info"` | Superficie, icono y `role` del bloque |
| `icon`      | `React.ReactNode`                              | —        | Sustituye el icono. `null` lo quita   |
| `onDismiss` | `() => void`                                   | —        | Muestra el botón de cierre            |

#### Badge

```tsx
import { Badge } from "@calumet/elise-ui/badge";

<Badge tone="success">Activo</Badge>
<Badge tone="danger" variant="solid">Fallido</Badge>
<Badge tone="neutral" variant="outline" size="sm">Borrador</Badge>
```

| Prop      | Tipo                                                                   | Default     |
| --------- | ---------------------------------------------------------------------- | ----------- |
| `tone`    | `"neutral" \| "brand" \| "success" \| "warning" \| "danger" \| "info"` | `"neutral"` |
| `variant` | `"subtle" \| "solid" \| "outline"`                                     | `"subtle"`  |
| `size`    | `"sm" \| "md"`                                                         | `"md"`      |
| `asChild` | `boolean`                                                              | `false`     |

#### Spinner

Hereda el color del texto, así que se tiñe con cualquier utilidad `text-*`.
Sigue girando bajo `prefers-reduced-motion` (lleva `data-motion="essential"`),
porque un indicador detenido no comunica que algo sigue en curso.

```tsx
import { Spinner } from "@calumet/elise-ui/spinner";

<Spinner />
<Spinner size="lg" className="text-primary-subtle-foreground" />

<Button disabled>
  <Spinner size="sm" />
  Guardando
</Button>
```

La etiqueta para lectores de pantalla sale del puente i18n
(`ui.loading`, fallback `"Cargando"`) y se puede sobrescribir con `label`.

#### EmptyState

```tsx
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateMedia,
  EmptyStateTitle,
} from "@calumet/elise-ui/empty-state";
import { FolderOpen } from "@calumet/elise-icons";

<EmptyState>
  <EmptyStateMedia>
    <FolderOpen />
  </EmptyStateMedia>
  <EmptyStateTitle>Todavia no hay proyectos</EmptyStateTitle>
  <EmptyStateDescription>
    Crea el primero para empezar a agrupar tableros, tablas y reportes.
  </EmptyStateDescription>
  <EmptyStateActions>
    <Button size="sm">Crear proyecto</Button>
  </EmptyStateActions>
</EmptyState>;
```

Su relleno lateral separa el texto del borde de la tarjeta que lo contiene.
Suelto en una página que ya trae el suyo, va con `gutter={false}`, como
`Container`:

```tsx
<Container size="md">
  <EmptyState size="lg" gutter={false}>
    …
  </EmptyState>
</Container>
```

Para el caso "no hay resultados" de una búsqueda, el título debería nombrar el
término buscado en vez de decir solo "Sin resultados". El título y la
descripción parten en cualquier punto una palabra que no cabe, así que un
término largo sin espacios no ensancha la página.

`size` va en `sm`, `md` y `lg`. `lg` es para cuando la pantalla entera está
vacía: el título sube a `text-xl` y el icono a 24px. `EmptyStateMedia` con
`tone="brand"` se pinta con el tinte de la marca (`primary-subtle`):

```tsx
<EmptyState size="lg">
  <EmptyStateMedia tone="brand">
    <BellOff />
  </EmptyStateMedia>
  <EmptyStateTitle>No tienes notificaciones</EmptyStateTitle>
</EmptyState>
```

### Overlay

| Componente                                                                                                                | Import                         | Radix                                                                       |
| ------------------------------------------------------------------------------------------------------------------------- | ------------------------------ | --------------------------------------------------------------------------- |
| Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription                                        | `@calumet/elise-ui/dialog`     | [Dialog](https://www.radix-ui.com/primitives/docs/components/dialog)        |
| Popover, PopoverTrigger, PopoverContent                                                                                   | `@calumet/elise-ui/popover`    | [Popover](https://www.radix-ui.com/primitives/docs/components/popover)      |
| Drawer, DrawerTrigger, DrawerContent, DrawerHeader, DrawerBody, DrawerFooter, DrawerTitle, DrawerDescription, DrawerClose | `@calumet/elise-ui/drawer`     | [Dialog](https://www.radix-ui.com/primitives/docs/components/dialog)        |
| HoverCard, HoverCardTrigger, HoverCardContent                                                                             | `@calumet/elise-ui/hover-card` | [HoverCard](https://www.radix-ui.com/primitives/docs/components/hover-card) |
| Tooltip, TooltipProvider, TooltipTrigger, TooltipContent                                                                  | `@calumet/elise-ui/tooltip`    | [Tooltip](https://www.radix-ui.com/primitives/docs/components/tooltip)      |
| useIsMobile                                                                                                               | `@calumet/elise-ui/use-mobile` | —                                                                           |

`PopoverContent` trae relleno. Con `padding="none"` lo quita, para lo que ya
trae el suyo, como un `Command`, cuyas filas y buscador llegan así al borde del
panel. `ComboboxContent`, `DatePicker` y `DateField` lo usan por dentro.

Por debajo de 768px, `Popover` se abre como un `Drawer`, y lo heredan los
combobox, `DateField`, `DatePicker`, `TimePicker` y el filtro de columna de
`DataTable`. Ahí el `className` de `PopoverContent` va al contenido del `Drawer`
y su ancho no rige, porque el `Drawer` ocupa el de la pantalla. `align`, `side`,
`sideOffset` y el resto de la colocación tampoco aplican, y `PopoverAnchor` no
ancla nada. El nombre accesible del `Drawer` es el rótulo de su `PopoverTrigger`.
Abre con el foco en el `Drawer`: el teclado sale al tocar el buscador, no antes.
Qué se abre así y qué se queda flotante lo fija
[Reglas de interfaz](reglas-ui.md#19-abrir-algo-encima-de-la-pantalla).
`Dialog` hace lo mismo por debajo de ese corte, y lo heredan `CommandDialog`,
`ValueField`, `ChecklistDialog` y los diálogos del editor. Ahí `DialogContent`
no lleva aspa y `size` y `align` no aplican; su `className` va al contenido del
`Drawer` y sus partes toman la forma de las de `Drawer`. Abre con el foco en el
`Drawer` y no en el primer campo, porque iOS no activa las flechas del teclado
cuando el foco llega sin que se toque el campo. En escritorio abre en su primer
campo, y el aspa va la última al tabular. Un campo de `Dialog` no lleva
`autoFocus`, porque ganaría también en el teléfono.
`AlertDialog` se queda centrado.

Un `Drawer` montado a mano en escritorio no ocupa la ventana: desde 768px mide
como mucho 620px, el ancho de `Dialog`, y queda centrado.

`PopoverContent` y `TooltipContent` aceptan `container`, el elemento donde se
monta el panel en vez de `document.body`. Es para un panel que se queda abierto
dentro de una caja que se desplaza: si la caja, o un ancestro suyo, lleva
`contain: layout` o un `transform`, el panel se desplaza con ella sin
recolocarse por script. Esa caja no puede recortar con `overflow`, o recorta
también el panel. En el teléfono `Popover` es un `Drawer` y `container` no
aplica. `HoverCardContent` no lo necesita, porque se monta junto a su
disparador.

`useIsMobile` dice si la ventana está por debajo de ese corte, para quien arma
una capa propia que deba hacer lo mismo, como el formulario de enlace del
editor.

#### Drawer

El panel que sube desde el borde de abajo en el teléfono. Mide lo que su
contenido hasta el 85% del alto visible, y lo que pase de ahí se desplaza: la
cabecera junto con `DrawerBody`, sin filete, mientras `DrawerFooter` queda fijo
abajo con sus botones en una fila, a partes iguales. Con el teclado abierto se
apoya encima de él y llega hasta casi todo el alto que queda, y al enfocar un
campo deja a la vista el anterior y el siguiente, para que las flechas del
teclado de iOS salten entre ellos. Arriba lleva una agarradera y no tiene aspa.
Se cierra arrastrándolo hacia abajo desde la agarradera o desde `DrawerHeader`,
tocando fuera o con Escape, y un lector de pantalla encuentra un botón de cerrar
al principio y al final. Al soltarlo se cierra si bajó más de un tercio de su
alto o si se soltó con velocidad, y si no, vuelve a su sitio. Un botón, un
enlace o un campo dentro de la cabecera no arrastran, y `data-drawer-no-drag`
hace lo mismo con cualquier otro elemento.

`Sheet` con `side="bottom"` no se arrastra ni mide su contenido, así que no
sustituye a `Drawer`.

```tsx
<Drawer open={open} onOpenChange={setOpen}>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Enlace</DrawerTitle>
    </DrawerHeader>
    <DrawerBody>…</DrawerBody>
  </DrawerContent>
</Drawer>
```

#### A dónde vuelve el foco

Al cerrarse, `Dialog`, `AlertDialog`, `Sheet` y `Drawer` devuelven el foco a su
disparador o al elemento que lo tenía al abrirse. Si ya no está en la página,
como el ítem de un menú que se cerró al abrir una confirmación, va al último
elemento que tuvo el foco y sigue en la página, que en ese caso es el botón del
menú. Es lo que hacen Headless UI y Base UI, y lo que pide la guía de WAI-ARIA
para el diálogo modal. Una confirmación abierta desde un menú no necesita ref ni
`onCloseAutoFocus`; si se pasa uno con `preventDefault`, manda el suyo.

#### Las tres zonas

`Dialog`, `AlertDialog`, `Sheet` y `Drawer` reparten su contenido igual:
cabecera y pie fijos con su filete, y entre ellos el cuerpo, que es lo único que
se desplaza. Solo la cabecera va sobre banda tenue; el cuerpo y el pie van en
blanco, como en el admin de Shopify. Con un formulario largo, el título y las
acciones no hay que ir a buscarlos al final. `Drawer`, y con él `Dialog` en el
teléfono, es la excepción: su cabecera no lleva banda ni filete y se desplaza
con el cuerpo, y solo el pie queda fijo.

En `AlertDialog` la cabecera lleva solo el título, y la pregunta va en
`AlertDialogBody`. Dentro de la cabecera, una confirmación corta queda gris
entera y el mensaje se lee como un subtítulo.

```tsx
<AlertDialogContent>
  <AlertDialogHeader>
    <AlertDialogTitle>¿Eliminar «Informe final»?</AlertDialogTitle>
  </AlertDialogHeader>
  <AlertDialogBody>
    <AlertDialogDescription>Se borra el archivo. No se puede deshacer.</AlertDialogDescription>
  </AlertDialogBody>
  <AlertDialogFooter>
    <AlertDialogCancel>Cancelar</AlertDialogCancel>
    <AlertDialogAction tone="danger">Eliminar</AlertDialogAction>
  </AlertDialogFooter>
</AlertDialogContent>
```

```tsx
<SheetContent>
  <SheetHeader>
    <SheetTitle>Filtros</SheetTitle>
  </SheetHeader>
  <SheetBody>…</SheetBody>
  <SheetFooter>
    <Button>Aplicar</Button>
  </SheetFooter>
</SheetContent>
```

#### Contenido que crece

`DialogContent` va centrado. Si su contenido cambia de alto mientras está
abierto (filas que se agregan o se quitan), `align="top"` lo deja a una
distancia fija del borde de arriba y crece solo hacia abajo.

```tsx
<DialogContent align="top">…</DialogContent>
```

Las clases salen de `DIALOG_HEADER`, `DIALOG_BODY` y `DIALOG_FOOTER`, que
`dialog` exporta sueltas para que las cuatro superficies usen exactamente las
mismas. Un panel o un diálogo sin su zona de cuerpo pierde el desplazamiento y
las tres zonas se leen como contenido que se quedó arriba y abajo.

Sin cuerpo, la cabecera y el pie quedan pegados y el filete es uno solo: el pie
no repite el de la cabecera.

#### Los botones del pie de `AlertDialog`

`AlertDialogAction` y `AlertDialogCancel` traen el aspecto de `Button` puesto,
sólido el que confirma y `outline` el que descarta, y aceptan `variant`, `size`
y `tone`. No hay que componerlos con un `Button`.

```tsx
<AlertDialogFooter>
  <AlertDialogCancel>Cancelar</AlertDialogCancel>
  <AlertDialogAction tone="danger">Eliminar</AlertDialogAction>
</AlertDialogFooter>
```

`asChild` sigue disponible para poner otro control en su lugar, y ahí el aspecto
lo pone el hijo entero.

### Media

| Componente                                                              | Import                           | Radix / Externo                                                      |
| ----------------------------------------------------------------------- | -------------------------------- | -------------------------------------------------------------------- |
| Avatar, AvatarImage, AvatarFallback, initialsOf                         | `@calumet/elise-ui/avatar`       | [Avatar](https://www.radix-ui.com/primitives/docs/components/avatar) |
| AvatarGroup                                                             | `@calumet/elise-ui/avatar-group` | —                                                                    |
| Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext | `@calumet/elise-ui/carousel`     | [Embla Carousel](https://www.embla-carousel.com/)                    |
| Calendar                                                                | `@calumet/elise-ui/calendar`     | [react-day-picker](https://daypicker.dev/)                           |
| DatePicker, DateRangePicker                                             | `@calumet/elise-ui/date-picker`  | [react-day-picker](https://daypicker.dev/)                           |

`CarouselPrevious` y `CarouselNext` aceptan las props de `Button` y van juntos
abajo a la derecha, nunca por fuera de la caja, donde desbordarían el carrusel
que ocupa todo el ancho. Sobre una foto van con `variant="overlay"`, encima de la
diapositiva; con cualquier otra variante el `Carousel` les reserva una fila de
44px debajo de la pista, y `pb-0!` en el `Carousel` la quita. En un banner, abajo
a la derecha es donde el velo es más oscuro. El texto va en un
`Box background="scrim"`, y una diapositiva sin texto no lo lleva, así que la
foto se ve limpia:

```tsx
<Carousel>
  <CarouselContent>
    <CarouselItem>
      <Box background="scrim" padding={8} className="absolute inset-0 flex flex-col justify-end">
        <Heading level={2}>Admisiones 2027</Heading>
      </Box>
    </CarouselItem>
  </CarouselContent>
  <CarouselPrevious variant="overlay" />
  <CarouselNext variant="overlay" />
</Carousel>
```

Un carrusel de tarjetas o de logos sobre fondo liso deja los controles en
`outline`, en su fila debajo de la pista, para que no tapen la última tarjeta.

### Acciones

| Componente                                                                                    | Import                           | Radix / Externo                                                                  |
| --------------------------------------------------------------------------------------------- | -------------------------------- | -------------------------------------------------------------------------------- |
| Button                                                                                        | `@calumet/elise-ui/button`       | — (usa [Slot](https://www.radix-ui.com/primitives/docs/utilities/slot) de Radix) |
| Toggle                                                                                        | `@calumet/elise-ui/toggle`       | [Toggle](https://www.radix-ui.com/primitives/docs/components/toggle)             |
| ToggleGroup, ToggleGroupItem                                                                  | `@calumet/elise-ui/toggle-group` | [ToggleGroup](https://www.radix-ui.com/primitives/docs/components/toggle-group)  |
| Toolbar, ToolbarButton, ToolbarSeparator, ToolbarToggleGroup, ToolbarToggleItem, ToolbarLink  | `@calumet/elise-ui/toolbar`      | [Toolbar](https://www.radix-ui.com/primitives/docs/components/toolbar)           |
| Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem, CommandSeparator | `@calumet/elise-ui/command`      | [cmdk](https://cmdk.paco.me/)                                                    |

`Command` filtra con la puntuación de cmdk sobre el texto plegado con `fold`,
así que «Mexico» encuentra «México». `filter` la reemplaza, y
`shouldFilter={false}` la apaga cuando los resultados llegan ya filtrados.

`CommandInput` es por defecto la fila de arriba de un panel, con su raya debajo.
Cuando el campo está fuera del panel y los resultados caen debajo, como el
buscador grande de una portada, `variant="field"` lo convierte en una caja de
campo, con `size` de la misma escala que `Input`. Con `variant="bare"` no pinta
caja, relleno ni tamaño de letra: la caja es de la app, como el buscador de una
portada con su propio diseño, y el campo hereda su letra. La app tiene que poner
en esa caja los 16px con puntero táctil, para que iOS no amplíe la página. `end`
pone algo al final de la fila o de la caja, como un botón de cancelar o de
buscar.

```tsx
<Command shouldFilter={false}>
  <CommandInput
    variant="field"
    size="xl"
    value={consulta}
    onValueChange={setConsulta}
    end={<Button>Buscar</Button>}
  />
</Command>
```

`Toggle` sirve suelto, con `pressed` y `onPressedChange`, y también dentro de un
`ToggleGroup`, donde el valor lo lleva el grupo y la opción se identifica con
`value`. `ToggleGroupItem` es el nombre explícito para ese segundo caso.

### Datos

| Componente                                                                | Import                                | Radix |
| ------------------------------------------------------------------------- | ------------------------------------- | ----- |
| Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableEmpty | `@calumet/elise-ui/table`             | —     |
| Stat, StatLabel, StatValue, StatChange                                    | `@calumet/elise-ui/stat`              | —     |
| DescriptionList, DescriptionListTerm, DescriptionListDescription          | `@calumet/elise-ui/description-list`  | —     |
| Timeline, TimelineItem                                                    | `@calumet/elise-ui/timeline`          | —     |
| Tree, TreeItem                                                            | `@calumet/elise-ui/tree`              | —     |
| SortableList, SortableItem, SortableHandle                                | `@calumet/elise-ui/sortable`          | —     |
| SortableTree                                                              | `@calumet/elise-blocks/sortable-tree` | —     |

`DescriptionList` es un `<dl>` de verdad, con sus `<dt>` y `<dd>`, así que la
relación entre el rótulo y su valor está en el marcado y un lector de pantalla
puede recorrerla por términos. Estrecha se apila y ancha se parte en dos
columnas; mide su propio hueco y no la ventana, ya que la misma lista puede ir a
lo ancho de una página o dentro de una tarjeta.

`variant="card"` mete la lista en la caja de `Card`, con fondo en la columna de
términos, para los datos clave de una ficha, como el código, los créditos y el
nivel de una asignatura. Apilada, el valor toma también ese fondo y se acerca a
su término, para que cada par se lea como un solo bloque. En la caja, la columna
de términos toma el ancho del término más largo, hasta el 40%: con un cuarto
fijo, un término como «Horas por semana» bajaba a dos líneas y dejaba un hueco
bajo su valor.

`Tree` lleva el patrón de árbol de ARIA entero, y esa es la razón de que exista
como componente en vez de resolverse con listas anidadas y un `Collapsible` por
rama: anuncia el nivel y cuántos hermanos hay, y el teclado se mueve como se
espera de un árbol (arriba y abajo recorren lo que se ve, derecha abre o entra,
izquierda cierra o sube al padre). El foco entra una sola vez y desde ahí se mueve
con las flechas, porque con un `tabIndex` por nodo, tabular por un árbol de
cincuenta hojas serían cincuenta paradas.

`SortableTree` y `ChecklistPicker` son bloques y viven en
`@calumet/elise-blocks`; `SortableList` se compone por partes y se queda como
primitiva. El criterio y el catálogo de bloques están en [Bloques](bloques.md).

`SortableList` reordena en vertical arrastrando desde `SortableHandle`, el
único sitio que inicia el arrastre, así que el resto de la fila sigue siendo un
enlace. Con teclado, espacio levanta, las flechas mueven y espacio suelta, y el
lector de pantalla oye la posición. `onReorder` recibe los ids en el orden nuevo;
guardarlo es cosa de la aplicación. `gap` separa las filas, `2` por defecto; con
`0` las separa solo un filete. Con `asChild`, la lista y sus elementos
pasan a una tabla. El asa va en la celda principal, junto al título, y no en una
columna propia: en la vista de lista esa celda es la que encabeza la fila.

```tsx
<Table>
  <SortableList asChild items={ids} onReorder={guardarOrden}>
    <TableBody>
      {banners.map((banner) => (
        <SortableItem asChild key={banner.id} id={banner.id}>
          <TableRow>
            <TableCell>
              <InlineStack as="span" gap={2} wrap={false}>
                <SortableHandle label={banner.titulo} />
                {banner.titulo}
              </InlineStack>
            </TableCell>
            <TableCell>{banner.visible ? "Sí" : "No"}</TableCell>
          </TableRow>
        </SortableItem>
      ))}
    </TableBody>
  </SortableList>
</Table>
```

`SortableTree` es el mismo gesto sobre una jerarquía, como el editor de menús de
Shopify: arrastrar desde el asa reordena entre hermanas, y desplazar en
horizontal mientras se arrastra mete el nodo dentro de la hermana de arriba o lo
saca al padre. Con teclado, las flechas izquierda y derecha cambian el nivel. Una
rama plegada se mueve entera. Plegar y desplegar una rama anima la altura, igual
que en `Tree`, y con `prefers-reduced-motion` es instantáneo. A diferencia de
`SortableList`, recibe los datos y no los hijos, porque necesita conocer el árbol entero para calcular dónde cae
cada nodo.

`maxDepth` es el número de niveles que caben. Un movimiento que lo supere, o que
meta un nodo dentro de otro con `acceptsChildren: false`, se marca en rojo
mientras se arrastra, el lector de pantalla lo dice y al soltar no pasa nada. Una
fila con `draggable: false` no se arrastra, aunque las demás se muevan a su
alrededor. `onMove` recibe el movimiento (`id`, `parentId` o `null` para la
raíz, e `index` entre las nuevas hermanas) y el árbol ya con él aplicado.

```tsx
<SortableTree
  items={menu}
  maxDepth={4}
  renderItem={(entrada) => <a href={entrada.url}>{entrada.label}</a>}
  onMove={(movimiento, arbol) => {
    setMenu(arbol);
    guardarMovimiento(movimiento);
  }}
/>
```

`ChecklistPicker` elige con casillas entre muchas opciones dentro de un
`Dialog` o un `Sheet`: buscador y pestañas en cápsula fijos arriba, casillas
debajo. La búsqueda ignora mayúsculas y tildes, mira nombre y descripción y
ordena con `Intl.Collator(locale)`. `selected` y `onToggle` son de quien lo
usa; aplicar o cancelar es cosa del diálogo.

```tsx
import { ChecklistPicker } from "@calumet/elise-blocks/checklist-picker";

<ChecklistPicker
  locale="es"
  options={opciones}
  filters={filtros}
  selected={elegidas}
  onToggle={alternar}
/>;
```

> Para tablas con funcionalidad avanzada (filtros, paginación, ordenamiento, exportación), usa el componente `DataTable` de `@calumet/elise-tables`. Ver [Utilidades](utilidades.md#tables---datatable).

#### Table

`Table` no es solo el marcado de una tabla: arma la tarjeta entera, con su
contorno, su encabezado fijo y su pie de paginación. `DataTable` de
`@calumet/elise-tables` se apoya en ella y no monta la suya.

| Prop            | Tipo                          | Default  | Descripción                               |
| --------------- | ----------------------------- | -------- | ----------------------------------------- |
| `variant`       | `"auto" \| "table" \| "list"` | `"auto"` | Cómo se dibuja cuando el ancho aprieta    |
| `listSlot`      | por columna                   | —        | Dónde cae esa columna en el modo lista    |
| `format`        | por columna                   | `"base"` | `numeric`, `currency` o `code`            |
| `paginate`      | `boolean`                     | `false`  | Enciende la franja del pie                |
| `loading`       | `boolean`                     | `false`  | Atenúa las filas mientras llega la página |
| `clickDelegate` | en `TableRow`                 | —        | Toda la fila lleva a un sitio             |
| `filters`       | `ReactNode`                   | —        | Ranura sobre la tabla                     |
| `bare`          | `boolean`                     | `false`  | Sin contorno, dentro de otra tarjeta      |

**Los tres modos.** `auto` es tabla mientras quepa y lista cuando no, midiendo su
propio hueco y no la ventana, porque la misma tabla puede ir a lo ancho de una
página o dentro de una tarjeta estrecha. El corte está en 490px. En modo lista
cada fila deja de ser una rejilla de celdas y pasa a ser un bloque, y `listSlot`
dice qué papel juega cada columna ahí. La columna de botones de la fila va con
`listSlot="action"`, que la lleva al final y a la derecha; con `inline` se
pegaría al nombre, que es para un estado como un `Badge`.

**`format`.** Se declara una vez en el `TableHead` y cae sobre toda la columna,
también en modo lista. `numeric` y `currency` alinean a la derecha y numeran a
ancho fijo; `code` pone los valores en monoespaciada, para una columna de rutas,
hosts o identificadores. El rótulo se queda en texto corriente: es una palabra,
no un dato. Ver [Reglas de interfaz](reglas-ui.md#14-un-dato-de-máquina).

```tsx
<TableHead format="code">Contenedor</TableHead>
```

**Paginación.** La franja del pie es un `Pagination` con `variant="table"`: se
reparte en tres bandas para que los pasos queden centrados aunque los extremos
midan distinto. Lo que va a los lados (el «filas por página», el recuento) entra
por `paginationEnd`.

**`loading`.** Atenúa las filas en vez de taparlas con un panel: la tabla que ya
estaba sigue leyéndose mientras llega la siguiente página, que es lo que hace
falta cuando se cambia de página y no cuando se carga por primera vez. Los `filters` siguen
activos, para que un buscador que consulta al escribir no pierda el foco.

#### ColorPicker

Área de saturación y brillo, barra de tono, barra de alfa opcional y campo hex.

| Prop            | Tipo                      | Default | Descripción                                 |
| --------------- | ------------------------- | ------- | ------------------------------------------- |
| `value`         | `string`                  | —       | Hex de 6 o de 8; `""` es sin color          |
| `defaultValue`  | `string`                  | —       | Sin controlar                               |
| `onValueChange` | `(value: string) => void` | —       | En cada paso del arrastre                   |
| `onValueCommit` | `(value: string) => void` | —       | Al soltar                                   |
| `alpha`         | `boolean`                 | `false` | Añade la barra de opacidad y emite hex de 8 |
| `name`          | `string`                  | —       | Para enviarlo en un formulario              |

Lee HSL, HSLA, RGB, RGBA y hex de 3, 4, 6 y 8, que es lo que se copia de una hoja
de estilos o de una guía de marca sin tener que convertirlo antes. Siempre emite
hex, de 6 o de 8 con `alpha`, para que quien lo reciba no tenga que aceptar cinco
formatos.

Controlado, `value=""` es "sin color": el campo hex queda vacío, la muestra sin
relleno y el input oculto envía `""`. El área y las barras conservan el último
color para seguir eligiendo desde ahí. `undefined` no sirve para esto, porque
significa "sin controlar", como en el resto de componentes. Si el formulario
guarda `undefined`, pásalo como `value={color ?? ""}`.

Por dentro el modelo es HSV y no HSL, porque el área de dos ejes es literalmente
saturación por brillo. El tono se guarda aparte del color y no se deduce del hex:
en negro puro y en blanco puro el tono no existe, así que arrastrar hasta una
esquina y volver lo perdería y el selector saltaría al rojo solo.

La aritmética vive en `lib/color.ts`, separada del componente para poder
comprobarla contra valores conocidos.

## Marco de aplicación

La pieza que contiene a las demás: cabecera arriba, navegación al lado y el área
donde entra cada pantalla. No es un componente suelto sino un chasis con estado y
partes componibles, y por eso vive en su propia categoría.

| Componente                                             | Import                        | Radix |
| ------------------------------------------------------ | ----------------------------- | ----- |
| AppShell, AppShellHeader, AppShellNav, AppShellMain, … | `@calumet/elise-ui/app-shell` | —     |

```tsx
import {
  AppShell,
  AppShellHeader,
  AppShellSaveBar,
  AppShellHeaderBrand,
  AppShellHeaderSearch,
  AppShellHeaderActions,
  AppShellHeaderAction,
  AppShellUserMenu,
  AppShellNav,
  AppShellNavToggle,
  AppShellNavGroup,
  AppShellNavItem,
  AppShellNavSubList,
  AppShellNavSubItem,
  AppShellNavFooter,
  AppShellMain,
} from "@calumet/elise-ui/app-shell";

<AppShell>
  <AppShellHeader>
    <AppShellNavToggle />
    <AppShellHeaderBrand>
      <Text size="lg" weight="bold">Calumet</Text>
    </AppShellHeaderBrand>
    <AppShellHeaderSearch shortcut={["Ctrl", "K"]} onClick={abrirBuscador}>
      Buscar
    </AppShellHeaderSearch>
    <AppShellHeaderActions>
      <AppShellHeaderAction label="Notificaciones" icon={<Campana />} onClick={…} />
      <AppShellUserMenu name="Juan Lipez" detail="Calumet">
        <DropdownMenuItem>Perfil</DropdownMenuItem>
      </AppShellUserMenu>
    </AppShellHeaderActions>
  </AppShellHeader>

  <AppShellNav>
    <ul className="list-none p-0">
      <AppShellNavItem href="/" icon={<Casa />} count={12} active>Inicio</AppShellNavItem>
      <AppShellNavGroup defaultOpen>
        <AppShellNavItem href="/clientes" icon={<Gente />} childActive>Clientes</AppShellNavItem>
        <AppShellNavSubList>
          <AppShellNavSubItem href="/segmentos" active>Segmentos</AppShellNavSubItem>
        </AppShellNavSubList>
      </AppShellNavGroup>
    </ul>
    <AppShellNavFooter>
      <AppShellNavItem href="/ajustes" icon={<Rueda />}>Ajustes</AppShellNavItem>
    </AppShellNavFooter>
  </AppShellNav>

  <AppShellMain>{children}</AppShellMain>
</AppShell>;
```

### La barra de guardado va en la pantalla

`AppShellSaveBar` se escribe junto al formulario, que es quien sabe si hay
cambios, y la cabecera la pinta en el sitio del buscador mientras `dirty`. Es
el `ContextualSaveBar` de Polaris dentro de `Frame`. Sin buscador en la
cabecera, la barra va al final de la fila.

```tsx
<AppShellMain>
  <form method="post">…</form>
  <AppShellSaveBar dirty={sucio} saving={guardando} onSave={guardar} onDiscard={descartar} />
</AppShellMain>
```

### Las partes

| Parte                   | Qué es                                                        |
| ----------------------- | ------------------------------------------------------------- |
| `AppShell`              | El marco. Lleva el estado del cajón y el guardia de ancho     |
| `AppShellHeader`        | La barra superior. Reparte sus tres bandas sola               |
| `AppShellSaveBar`       | Va en la pantalla; la cabecera la pinta en lugar del buscador |
| `AppShellHeaderBrand`   | Logo y nombre. Se va donde no cabe                            |
| `AppShellHeaderSearch`  | El disparador de la búsqueda, con su atajo                    |
| `AppShellHeaderActions` | La banda del final: acciones y, al cierre, la cuenta          |
| `AppShellHeaderAction`  | Una acción de solo icono                                      |
| `AppShellUserMenu`      | La cuenta. Es `UserMenu`, que también sirve fuera del shell   |
| `AppShellHeaderNav`     | Los destinos de una app de pocos, en una segunda fila         |
| `AppShellHeaderNavItem` | Un destino de esa fila                                        |
| `AppShellNavToggle`     | Abre y cierra el cajón. Solo donde la barra está plegada      |
| `AppShellNav`           | La navegación lateral                                         |
| `AppShellNavSection`    | Grupo de entradas con su rótulo                               |
| `AppShellNavGroup`      | Una entrada con hijas, plegable                               |
| `AppShellNavItem`       | Una entrada                                                   |
| `AppShellNavAction`     | Acción que aparece al apuntar una entrada                     |
| `AppShellNavSubList`    | La lista de hijas, con su guía                                |
| `AppShellNavSubItem`    | Una hija                                                      |
| `AppShellNavFooter`     | Zona fija al pie de la navegación                             |
| `AppShellMain`          | El área de contenido. Con `fill` cede el scroll y el relleno  |

### Cómo se comporta

**Cada parte dice en qué celda cae.** El marco es una rejilla de dos filas, y la
cabecera, la navegación y el contenido llevan su sitio escrito encima, así que
el orden en que se escriban da igual y el marco no tiene que reconocer a
ninguno. Eso es lo que permite envolverlos: un `<CabeceraDeLaApp />` propio que
por dentro emita un `AppShellHeader` sigue cayendo en la fila de arriba, a
cualquier profundidad. Lo que sí rompe la colocación es meterlos dentro de un
`<div>`, porque entonces el hijo de la rejilla es el `<div>` y no la parte.

**El cajón cuelga de la fila de contenido y no de la ventana**, de modo que la
cabecera sigue a la vista y alcanzable mientras la navegación está abierta. Por
eso el cajón no es un `Sheet`, que es de posición fija.

**Un solo `<nav>`.** Lo que cambia entre escritorio y cajón es posicionamiento, y
para eso basta el breakpoint. Montarlo dos veces duplicaría cualquier `id` y
dejaría dos landmarks de navegación donde solo hay una. Lleva nombre accesible,
que sin él un lector de pantalla los lista todos como «navegación» sin poder
distinguirlos.

**`AppShellMain` solo se vuelve inerte donde el cajón existe.** Por encima del
breakpoint no hay velo que lo tape, así que dejarlo inerte lo haría inalcanzable
a plena vista.

**`AppShellMain` es quien se desplaza y quien pone el margen**, salvo con `fill`.
La pantalla que se organiza a lo alto (un editor con su panel de resultados, una
consola, un maestro-detalle) los quiere para sí: sus franjas van de canto a
canto y lo que se desplaza es cada panel. Con el relleno puesto quedan flotando
sobre el lienzo, con los filetes muriendo a 20px del borde, y salen dos barras
de scroll.

```tsx
<AppShellMain fill>
  <BarraDeEjecutar />
  <Editor />
  <div className="min-h-0 flex-1 overflow-y-auto">
    <Resultados />
  </div>
</AppShellMain>
```

**Las entradas con hijas van en `AppShellNavGroup`**, que es el dueño del `<li>`.
Dentro de un `<ul>` solo pueden ir `<li>`, así que la lista de hijas tiene que
colgar del `<li>` del padre y no ser su hermana. El grupo también es quien puede
plegar: le pone `aria-expanded` y `aria-controls` a la fila del padre, y la lista
plegada va `inert`, porque recortarla no basta y se llegaría a enlaces invisibles.
Con una hija activa y el grupo abierto, el padre no pliega ni lleva esos dos
atributos: plegar escondería la página a la que lleva y dejaría la guía sin rama.

**La guía de continuidad** baja desde el icono del padre y dobla en codo sobre la
hija activa; por debajo de ella ya no sigue. Un borde izquierdo plano diría «estas
van juntas», y el codo además dice cuál se está viendo. Se refleja en RTL.

### Cabecera: las tres bandas

Las dos bandas de los lados valen `1fr`, de modo que miden lo mismo y el buscador
queda centrado en la ventana aunque el nombre crezca.

> **No les pongas `min-w-0`.** Anula el mínimo automático de su pista, y entonces
> el centro, que es de tamaño fijo, se reparte antes que las `fr` y se lleva el
> ancho entero: las bandas quedan en cero y su contenido se sale por encima del
> buscador. Quien encoge es el texto de dentro, que ya se corta.

Por debajo del breakpoint deja de haber tres bandas y pasa a ser una fila con un
solo hueco, con el buscador como lo que crece. Centrar el buscador solo tiene
sentido cuando sobra ancho; en estrecho lo que se nota es el ritmo.

### Pocos destinos: la segunda fila

Con pocos destinos una barra lateral queda casi vacía. Para eso está
`AppShellHeaderNav`: hasta cinco destinos van en una segunda fila de la
cabecera, como las de un repositorio en GitHub. Desde seis, `AppShellNav`.

```tsx
<AppShell>
  <AppShellHeader>
    <AppShellHeaderBrand>…</AppShellHeaderBrand>
    <AppShellHeaderSearch onClick={abrirBuscador}>Buscar</AppShellHeaderSearch>
    <AppShellHeaderActions>…</AppShellHeaderActions>
    <AppShellHeaderNav>
      <AppShellHeaderNavItem href="/" icon={<Birrete />} active>
        Mi trabajo
      </AppShellHeaderNavItem>
      <AppShellHeaderNavItem href="/solicitudes" icon={<Bandeja />} count={1}>
        Solicitudes
      </AppShellHeaderNavItem>
      <AppShellHeaderNavItem href="/actas" icon={<Rollo />}>
        Actas
      </AppShellHeaderNavItem>
    </AppShellHeaderNav>
  </AppShellHeader>

  <AppShellMain>{children}</AppShellMain>
</AppShell>
```

**La primera fila no se mueve.** La cabecera crece a dos filas sola al ver la
navegación, y la de arriba sigue midiendo 56px: los destinos van justo debajo,
en 40px y sin hueco entre las dos. En móvil la separación baja a 8px.

**Lo que no cabe pasa a «Más»**, pegado al final de la fila y separado por un
filete, igual que el grupo de desbordamiento de `NavigationMenu`. Si la elegida
queda dentro, «Más» lleva la raya. En estrecho los iconos se van y queda el
rótulo.

**Los destinos no van en `Tabs`.** Unas pestañas dentro de la página se leen
como parte del contenido y cada pantalla tiene que repetirlas. `Tabs` es para
cambiar de vista dentro de una misma pantalla, no para ir a otra.

## Ejemplo: Button

El componente `Button` es el más utilizado y demuestra los patrones principales de Elise.

### Variantes

```tsx
import { Button } from "@calumet/elise-ui/button";

<Button variant="solid">Solido</Button>    // Fondo de color
<Button variant="outline">Contorno</Button> // Solo borde
<Button variant="ghost">Fantasma</Button>   // Sin fondo ni borde
<Button variant="surface">Encima</Button>   // Borde y superficie de tarjeta
<Button variant="overlay">Sobre foto</Button> // Cristal claro
<Button variant="inverted">Ingresar</Button>  // Solid al revés
```

`surface` es `outline` con la superficie de tarjeta detrás, traslúcida y con
desenfoque. Es para cuando debajo no hay una página lisa sino una textura, donde
`outline` deja el rótulo ilegible.

`overlay` es cristal claro traslúcido, que se ilumina al apuntarlo, con el rótulo
claro, igual en los dos temas. Es para ir encima de una foto, donde una caja
blanca se lee como lo más llamativo de la imagen. Oscurece un poco lo que tiene
detrás, así que el rótulo se lee también sobre una foto clara sin velo, y sobre
el velo de `scrim` casi no cambia.

`inverted` es `solid` al revés: fondo `primary-foreground` y rótulo `primary`,
con el mismo relieve. Es para el llamado a la acción sobre una superficie oscura
o del color primario, como el degradado de una portada. Al apuntarlo y al
presionarlo toma un tinte leve del primario. No admite `tone`.

### Tamaños

```tsx
<Button size="xs">Dentro de otro control</Button>
<Button size="sm">Pequeno</Button>
<Button size="md">Mediano</Button>   // Default
<Button size="lg">Grande</Button>
<Button size="icon">🔍</Button>      // Cuadrado para iconos
```

### Tonos

```tsx
<Button tone="success">Exito</Button>
<Button tone="warning">Advertencia</Button>
<Button tone="danger">Peligro</Button>
```

### Props

| Prop      | Tipo                                                                      | Default   | Descripción                                    |
| --------- | ------------------------------------------------------------------------- | --------- | ---------------------------------------------- |
| `variant` | `"solid" \| "outline" \| "ghost" \| "surface" \| "overlay" \| "inverted"` | `"solid"` | Estilo visual                                  |
| `size`    | `"xs" \| "sm" \| "md" \| "lg" \| "xl" \| "icon" \| "icon-sm"`             | `"md"`    | Tamaño. `xs` es para ir dentro de otro control |
| `tone`    | `"success" \| "warning" \| "danger"`                                      | —         | Color semántico (sobreescribe el variant)      |
| `asChild` | `boolean`                                                                 | `false`   | Renderiza el hijo en lugar de `<button>`       |

Además, acepta todas las props nativas de `<button>` (onClick, disabled, type, etc.).

## Patrón `asChild`

Muchos componentes soportan `asChild` para renderizar un elemento diferente al por defecto, manteniendo el comportamiento y los estilos:

```tsx
import { Button } from "@calumet/elise-ui/button";

// Renderiza como <a> con estilos de Button
<Button asChild>
  <a href="/otra-pagina">Navegar</a>
</Button>;
```

Este patrón viene de Radix UI. Consulta la [guía de composición de Radix](https://www.radix-ui.com/primitives/docs/guides/composition) para más detalles.

---

Siguiente: [Utilidades](utilidades.md) | [Temas](temas.md)
