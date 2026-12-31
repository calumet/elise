# Reglas de interfaz

Estas reglas dicen qué componente resuelve cada trabajo y quién es dueño de
cada medida. Quien escribe una pantalla ya sabe cómo funciona un `Button`; lo
que se pregunta es cuál de los tres parecidos le toca.

Los componentes están en [Componentes](componentes.md). Las pantallas armadas
con ellos, en [Patrones de pantalla](patrones-pantalla.md),
[Patrones de bloque](patrones-bloque.md) y
[Patrones del sitio](patrones-sitio.md).

## 1. Qué componente para qué trabajo

### 1.1. Algo que se pulsa

| Trabajo                                     | Componente                     | Elemento                |
| ------------------------------------------- | ------------------------------ | ----------------------- |
| Una acción con rótulo propio                | `Button`                       | `<button>`              |
| Ir a otra pantalla desde dentro de un texto | `Link`                         | `<a>`                   |
| Un enlace de una lista donde todo es enlace | `Link` con `underline="hover"` | `<a>`                   |
| Una caja entera que lleva a otra pantalla   | `Clickable`                    | `<a>` (lleva `href`)    |
| Una caja entera que ejecuta algo            | `Clickable`                    | `<button>` (sin `href`) |
| Varias acciones en fila                     | `ButtonGroup`                  | `<div role="group">`    |

`Clickable` decide su elemento por la presencia de `href`. La diferencia se ve
en el comportamiento del navegador, ya que un enlace se abre en otra pestaña
con el botón central y un botón no.

`Link` va subrayado porque dentro de un párrafo es lo único que dice dónde acaba
lo pulsable. En una lista o una franja donde todo es enlace (el pie con los
teléfonos y los correos, la lista de escuelas, el selector de idioma) eso ya lo
dice la fila, y subrayar cada renglón solo llena la columna de ruido. Ahí va un
`Link` con `underline="hover"`, que se subraya al apuntarlo, y en el tono que
toque: `muted` en un pie o una lista, que pasa al principal al apuntarlo, y
`neutral` para el nombre de una fila, que conserva el color del texto.

```tsx
<Link href="/escuelas/sistemas" tone="muted" underline="hover">
  Ingeniería de Sistemas
</Link>
```

Es el mismo que lleva el nombre en la [tabla de índice](patrones-bloque.md#2-tabla-de-índice).
Escribir las clases a mano en un `<a>` pierde el anillo de foco y el `rel` de
`target="_blank"`, que `Link` pone solo.
Un logo o un icono que lleva a otra pantalla es un `Clickable` con
`highlight="text"`: no pinta el velo, y el contenido pasa del tono apagado al
principal al apuntarlo.

Poner `onClick` en un `Box` deja la caja fuera del tabulador y sin respuesta al
teclado. Envolverla en un `Button` obliga a deshacer relleno, borde y
tipografía. `Clickable` acepta las mismas propiedades visuales que `Box`.

### 1.2. Una etiqueta corta

| Trabajo                                                 | Componente |
| ------------------------------------------------------- | ---------- |
| Un estado que el sistema afirma, como «Pagado»          | `Badge`    |
| Un dato que alguien puso y puede quitar, como un filtro | `Chip`     |

`Badge` tiene tono semántico en seis valores. `Chip` no lo tiene, y su `color`
solo gradúa el peso en `subdued`, `base` y `strong`. Un filtro escrito por el
usuario teñido de rojo no significa nada.

### 1.3. Elegir entre opciones

| Cuántas se eligen | Cuántas hay                                 | Componente         |
| ----------------- | ------------------------------------------- | ------------------ |
| Una               | Dos a cinco                                 | `RadioGroup`       |
| Una               | Dos a cuatro, y son caras de la misma vista | `SegmentedControl` |
| Una               | Más de cinco                                | `Select`           |
| Una               | Más de veinte                               | `Combobox`         |
| Varias            | Cualquiera                                  | `CheckboxGroup`    |
| Varias            | Más de veinte                               | `MultiCombobox`    |

El rótulo, la ayuda y el error viven en el grupo y no en cada opción. Un error
como «elegí una forma de envío» no pertenece a ninguna respuesta en particular.

### 1.4. Un dato de máquina

Una ruta, un host, un identificador, un puerto, una expresión cron, una
consulta. Se lee carácter a carácter, así que va en monoespaciada. Dónde está
decide con qué:

| Dónde está                              | Qué se usa                               |
| --------------------------------------- | ---------------------------------------- |
| Metido dentro de una frase              | `Code`                                   |
| Suelto, como su propio bloque o renglón | `Text` con `family="mono"`               |
| Toda una columna de una tabla           | `TableHead` con `format="code"`          |
| Se escribe en un campo                  | `Input` o `Textarea` con `family="mono"` |

`Code` lleva caja además de la fuente, y esa es la diferencia: dentro de una
frase, solo la fuente no separa el identificador del texto de alrededor. Suelto
no hay de qué separarlo, y la caja pasa a estorbar.

En una tabla el formato se declara una vez en la columna, no celda por celda.
El rótulo sigue en texto corriente: es una palabra, no un dato.

### 1.5. Contarle algo al usuario

| Cuándo aparece                               | Componente    | Dónde vive               |
| -------------------------------------------- | ------------- | ------------------------ |
| Al validar un campo                          | `InlineError` | Debajo del campo         |
| Al cargar la pantalla, y sigue mientras dure | `Alert`       | Dentro del contenido     |
| Después de una acción, y se va solo          | `toast`       | Encima de todo           |
| Una acción falló y hay que resolverlo        | `Alert`       | Encima del formulario    |
| Antes de algo que destruye                   | `AlertDialog` | Interrumpe la pantalla   |
| No hay datos para mostrar                    | `EmptyState`  | En el hueco de los datos |
| No se pudo cargar, no existe o sin acceso    | `EmptyState`  | En el hueco de los datos |

Un aviso que el usuario tiene que poder releer no va en un toast, porque el
toast se va solo.

### 1.6. Agrupar contenido

| Trabajo                                          | Componente |
| ------------------------------------------------ | ---------- |
| Un grupo con rótulo dentro de una pantalla larga | `Section`  |
| Una caja con cabecera, cuerpo y pie a medida     | `Card`     |

`Section` es el envoltorio opinado sobre `Card`. Escribir la tarjeta, su
cabecera y su título ocho veces en una pantalla de ajustes termina con uno de
los ocho en otro tamaño.

### 1.7. Maquetar y escribir texto

| Trabajo                          | Componente    | En lugar de                          |
| -------------------------------- | ------------- | ------------------------------------ |
| Apilar en columna                | `BlockStack`  | `<div className="flex flex-col">`    |
| Poner en fila                    | `InlineStack` | `<div className="flex">`             |
| Repartir en columnas             | `Grid`        | `<div className="grid grid-cols-*">` |
| Un texto con tamaño, peso o tono | `Text`        | `<span className="text-sm">`         |
| Un título                        | `Heading`     | `<h2 className="text-xl">`           |
| Una lista de puntos o de pasos   | `List`        | `<ul className="list-disc">`         |

La primitiva toma el espaciado y el tamaño de la escala de la
[sección 2](#2-quién-es-dueño-de-cada-medida). Con clases sueltas cada pantalla
elige su propio `gap-*` y su `text-*`, y dos pantallas vecinas terminan con
medidas distintas para lo mismo.

Lo que las props de una primitiva no dicen tiene una salida fija, siempre sobre
la primitiva y no con otro elemento:

- **La dirección** va como clase sobre la pila, que se elige por cómo empieza:
  `<BlockStack gap={3} className="md:flex-row">`. El contrato de las pilas
  admite las clases de maquetación, así que no hay prop de dirección. Un
  `InlineStack` que pasa a columna sigue centrando a sus hijos; si deben
  ocupar el ancho, lleva `align="stretch"`.
- **El hueco** sale de la escala. Si filas y columnas se separan distinto,
  `gapX` y `gapY` en `Grid` y en `InlineStack`. Si cambia con el ancho, `smGap`,
  `mdGap` y `lgGap` para los dos ejes, o `smGapX`, `mdGapX`, `lgGapX`,
  `smGapY`, `mdGapY` y `lgGapY` para uno. Un hueco fuera de la escala sube al
  paso siguiente, y por encima del 16 se queda en 16.
- **El tamaño de un texto** que cambia con el ancho va con `smSize`, `mdSize` y
  `lgSize` de `Text` y de `Heading`.
- **Una superficie** es un `Box` con `background`, `border` y `radius`. Si
  además acomoda su contenido, lleva las clases de maquetación sobre el mismo
  `Box`.
- **La familia de titular** es solo de `Heading`. Un texto que no es un
  encabezado va en `Text`.

Una maquetación que ninguna primitiva expresa ni con clases, como una columna
de ancho propio junto a otra que llena el resto, va en una clase con nombre en
la hoja de estilos de la aplicación, sobre un `<div>` y no sobre la primitiva:
el contrato de una primitiva no admite una clase que no sabe leer. La clase
dice todo lo que hace, `display` y hueco incluidos, y el `<div>` no lleva
clases sueltas.

Un elemento HTML sin clases de maquetación ni de texto sigue siendo HTML: un
`<div className="relative">` o un `<span>` dentro de un párrafo no piden
primitiva.

### 1.8. Pintar con color

Cada token de color nombra un papel, no un tono. Antes de usar uno, la
pregunta es: si mañana la marca pasa a ser naranja, ¿esto debería volverse
naranja?

| Trabajo                                     | Token                                        |
| ------------------------------------------- | -------------------------------------------- |
| El plano de la página o del marco           | `background`, `canvas`                       |
| Una superficie apoyada o flotante           | `card`, `popover`                            |
| Un bloque de apoyo dentro de una superficie | `muted`                                      |
| El tinte de la marca, en superficie o pieza | `primary-subtle` (`Box background`)          |
| La acción principal, o el relleno de marca  | `primary`                                    |
| Lo elegido: ítem activo, fila seleccionada  | `accent`                                     |
| Un texto, un icono o una línea con la marca | `primary-subtle-foreground` (`Text tone`)    |
| Un enlace                                   | `link`                                       |
| Un estado                                   | `success`, `warning`, `destructive` y `info` |

Pieza y superficie se distinguen por lo que llevan dentro, no por los píxeles:

- **Una pieza** se lee como una sola cosa y no aloja otro contenido: un botón
  con su rótulo, un badge, un icono, el logo, un punto, una línea, una pestaña.
- **Una superficie** aloja otro contenido: bloques de texto, campos u otros
  componentes. Una cabecera, un pie, una banda, una tarjeta, un panel o una
  sección lo son, aunque midan poco.

Tres reglas:

- **La marca en una superficie solo con `primary-subtle`.** `primary` y los
  estados sólidos van en piezas. `accent` va solo en lo elegido, mida lo que
  mida: una fila seleccionada lo lleva entera. En una cabecera o un rótulo que
  no están elegidos dice lo que no son, y con otra marca la pantalla entera
  parece seleccionada. `primary-subtle` y `accent` son el mismo color con dos
  nombres, así que dentro de una superficie tintada lo elegido se marca con una
  línea o con el peso, no con el fondo. `primary` es relleno, como el del logo o
  un botón: un texto, un icono o una línea con la marca, como el subrayado de
  una pestaña, van en `primary-subtle-foreground`, porque `primary` como trazo
  no llega a 3:1 en oscuro. La única superficie en sólido de marca es la que
  declara todos sus pares, como el menú lateral con «In colour»: encima de ella
  el botón va en `variant="inverted"`, y no lleva `primary-subtle`, porque ya
  es de marca.
- **Cada fondo con el texto que el sistema calibró para él.** Un relleno sólido
  lleva su `-foreground`: `bg-primary` con `text-primary-foreground`. Una
  superficie (`background`, `canvas`, `card`, `popover`, `muted`,
  `primary-subtle` y la fila en `accent`) lleva el texto corrido en
  `foreground` y el secundario en `muted-foreground`; `Box` ya los pone. El
  `-foreground` de un tinte (`primary-subtle-foreground`,
  `accent-foreground`) es para una pieza con la marca encima, como el icono de
  un estado vacío o un badge. Un estado como texto o icono va en
  `-subtle-foreground`: el sólido es un relleno y no llega a 4.5:1 como texto.
- **Una pantalla no pone opacidad sobre un token.** `bg-primary/10` cambia con
  lo que haya debajo y no tiene contraste calculado. Si falta un tono, se pide
  al sistema.

Estas reglas son para la interfaz que se arma con Elise, no para la firma
visual de cada aplicación. El vidrio de una cabecera, el arte de un hero o un
halo propio los decide quien diseña la aplicación, y van en su propia hoja,
con clases que parten de los tokens para seguir el tema:
`background-color: oklch(from var(--background) l c h / 0.85)`.

`elise/color-roles` comprueba lo que se ve en las clases: la opacidad, `primary`
y los estados como trazo, y `accent` fuera de lo elegido
([Linter](linter.md#uso-del-design-system)). Si algo es pieza o superficie se
revisa a mano. Los valores de cada token están en
[Temas](temas.md#valores-por-defecto).

### 1.9. Abrir algo encima de la pantalla

| Qué se abre                             | Componente                              | En el teléfono |
| --------------------------------------- | --------------------------------------- | -------------- |
| Una lista de acciones                   | `DropdownMenu`, `ContextMenu`           | Flotante       |
| Una opción entre pocas                  | `Select`                                | Flotante       |
| Una opción entre muchas, con buscador   | `Combobox`, `MultiCombobox`             | `Drawer`       |
| Una fecha o una hora                    | `DateField`, `DatePicker`, `TimePicker` | `Drawer`       |
| Un panel propio junto a un control      | `Popover`                               | `Drawer`       |
| Muchas opciones con casillas y pestañas | `ChecklistDialog`                       | `Drawer`       |
| Un formulario corto                     | `Dialog`                                | `Drawer`       |
| Una confirmación                        | `AlertDialog`                           | Centrado       |
| Una ayuda al apuntar o al enfocar       | `Tooltip`, `HoverCard`                  | Flotante       |

El teléfono es todo ancho por debajo de 768px, el corte del prefijo `md:` y el
mismo en que `Sidebar` pasa a cajón. El `md` de `Container` mide 896 y es otra
medida.

Un panel flotante se ancla junto al control que lo abre. Un `Drawer` sube
desde el borde de abajo: en el teléfono ocupa el ancho de la pantalla y desde
768px mide como mucho 620px, centrado. Mide lo que su contenido hasta el 85%
del alto, lleva una agarradera arriba y no tiene aspa.
Se cierra arrastrándolo hacia abajo, tocando fuera o con Escape. `Sheet` con
`side="bottom"` no se arrastra ni mide su contenido, así que no sirve para esto.

Los menús y `Select` se quedan flotantes porque son listas cortas que se cierran
al elegir, y al tocarlos con el dedo sus filas ya miden 44px
([sección 3](#3-lo-que-el-sistema-ya-resuelve)). `Tooltip` y `HoverCard` se
quedan flotantes porque no se eligen: solo acompañan a su control. Lo demás de
la tabla pasa a `Drawer` en el teléfono, donde un panel flotante solo
dispone del hueco que deja su control alrededor. La frontera es la misma que
separa `Select` de `Combobox` en
[Elegir entre opciones](#13-elegir-entre-opciones), a las veinte opciones, ya
que a partir de ahí hace falta un buscador y con él llega el teclado.

Cada componente hace el cambio por su cuenta, así que una pantalla nunca elige
entre `Popover`, `Dialog` y `Drawer` según el ancho. `Popover` y `Dialog` se
abren en un `Drawer` en el teléfono y lo heredan todos los que se arman sobre
ellos, como `ChecklistDialog`. Un panel con su propio posicionador y el aspecto
de `POPOVER_PANEL`, como el formulario de enlace de un editor, sigue la misma
tabla y en el teléfono también es `Drawer`, salvo que sea un menú.

`Dialog` pasa a `Drawer` porque sus campos sacan el teclado, y centrado el
teclado tapa el pie con sus acciones. En el `Drawer` el pie queda fijo abajo,
encima del teclado, con las acciones en una fila, y la cabecera se desplaza con
los campos, así que lo único fijo mientras se escribe son las acciones.
`AlertDialog` se queda centrado: no tiene campos y hay que responderlo, así que
no se cierra arrastrándolo ni tocando fuera.

## 2. Quién es dueño de cada medida

Ninguna pantalla declara sus propios valores. Cuando un componente necesita una
medida, la toma de quien la posee.

| Medida                | Dueño               | Valores                                                                       |
| --------------------- | ------------------- | ----------------------------------------------------------------------------- |
| Ancho de una pantalla | `Container`         | `xs` 512, `sm` 672, `reading` 768, `md` 896, `lg` 1152, `xl` 1280, `full`     |
| Corte del teléfono    | El prefijo `md:`    | Por debajo de 768 px es teléfono                                              |
| Contorno de un marco  | `SURFACE`           | Lo comparten `Card`, `Table` y `DataTable`                                    |
| Espaciado             | `Box` y los `Stack` | 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16                                            |
| Tamaño de texto       | `Text`              | 11, 12, 13, 14, 16, 20, 24, 30 px                                             |
| Tamaño de icono       | La escala del tema  | 12, 14, 16, 20, 24 px                                                         |
| Radio                 | La escala del tema  | 0, 2, 4, 5, 6, 8, 10, 12, 16 px                                               |
| Capa de apilado       | Los tokens `z-*`    | `sticky` 10, `overlay` 40, `modal` 50, `popover` 60, `tooltip` 70, `toast` 80 |

La [auditoría visual](auditoria-visual.md) comprueba las cuatro últimas sobre
el DOM ya renderizado y falla si aparece un valor fuera de escala.

`popover` va por encima de `modal` porque un `Select` se abre desde dentro de un
diálogo.

**Un botón al lado de un campo lleva su mismo `size`.** Las dos escalas miden
igual a propósito: `sm` 32, `md` 36, `lg` 40 y `xl` 44 px, en `Button` y en
los campos. Un `Input` por defecto con un `Button size="sm"` al lado deja el
botón 4px más bajo, y la fila se lee torcida.

## 3. Lo que el sistema ya resuelve

Estas cosas están hechas dentro de los componentes. Rehacerlas por fuera
produce el defecto que ya evitan.

| Qué                                          | Quién lo hace                                                               |
| -------------------------------------------- | --------------------------------------------------------------------------- |
| Enlazar rótulo, ayuda y error a un control   | `Field`, y los campos que traen su capa de campo                            |
| Anillo de foco                               | Todos los componentes con `focus-visible`                                   |
| `rel` al abrir en otra pestaña               | `Link` cuando recibe `target="_blank"`                                      |
| Nombre accesible de una región               | `Section`, con `heading` o `accessibilityLabel`                             |
| Sacar del tabulador lo que está tapado       | `AppShellMain` y `Table` con `inert`                                        |
| Respetar `prefers-reduced-motion`            | Los tokens de movimiento                                                    |
| El tono secundario de cada superficie        | La superficie, que declara su par de texto                                  |
| El glifo de un botón de icono suyo, a plomo  | `Alert`, `Dialog`, `Sheet`, `Toast` y `AppShell`                            |
| Que un botón no se encoja ni parta su rótulo | `Button`, que trae `shrink-0` y `whitespace-nowrap`                         |
| Repartir las pestañas a lo ancho de la fila  | `TabsList` con `fill`                                                       |
| El relleno de un panel                       | `padding` en `Box`, `Section`, `PopoverContent` y `TabsContent`             |
| Buscar sin mayúsculas ni tildes              | `Command`, los combobox, `DataTable` y `ChecklistPicker`                    |
| Abrir en un `Drawer` en el teléfono          | `Popover`, `Dialog` y lo que se arma sobre ellos                            |
| El área de una fila o celda que se toca      | Los menús, `Select`, `Command`, `TimePicker`, `NavigationMenu` y `Calendar` |

Una búsqueda ignora mayúsculas y tildes: quien escribe «Mexico» o «alvarez»
espera encontrar «México» y «Álvarez». Una lista que se filtra en memoria fuera
de esos componentes compara con `fold` de `@calumet/elise-ui/search`, no con
`toLowerCase().includes`, que deja fuera lo que lleva tilde.

Un campo escrito a mano con un `<label>` suelto pierde el `aria-describedby`,
así que el lector de pantalla no anuncia ni la ayuda ni el error.

Un botón de icono es más grande que su glifo a propósito, para que el área de
pulsación llegue al mínimo. Contra el borde de un contenedor con relleno eso se
lee como un desajuste: una caja de 36px con un icono de 20 deja el glifo 8px por
dentro, así que cierra a 24 donde la marca de enfrente abre a 16.

La holgura se descuenta, y hay dos sitios donde ponerla. Los dos dibujan el
botón exactamente igual; lo que cambia es a quién más le afecta.

Bajársela al relleno del contenedor es lo limpio cuando el botón es lo único
que toca ese canto, porque la caja queda dentro del relleno: `AppShellHeader` y
la barra de `Alert` lo hacen con un `has-[[data-slot=…]]:pe-1.5`, que además no
se aplica cuando el botón no está.

Un margen negativo en el botón es lo que hay que usar cuando ese relleno lo
comparten otros que no se pueden mover. En la cabecera de un `NavigationMenu`,
el cajón de móvil es una fila más del mismo contenedor: bajarle el relleno a la
cabecera le corre también los filetes del cajón, y quedan descuadrados contra la
marca. Ahí va `-me-2` en el botón.

Lo que alinea es el glifo y no la caja, así que la caja acaba metida en el
relleno en los dos casos. `Bleed` no sirve para esto, que saca contenido hasta
el borde y eso es otra cosa.

Una fila de lista o una celda de retícula que se toca con el dedo mide 44px, el
mínimo de área de toque y el mismo escalón que `Button` con `size="xl"`. Lo pone
cada componente según dónde vive. En el cajón de `NavigationMenu` una fila mide
siempre 44, y en su panel de escritorio, 36. En un menú, un `Select`, la lista
de un combobox, de `Command` o de `TimePicker` y los días y flechas de
`Calendar` mide 44 con el dedo y 32 con ratón o lápiz. La agarradera de `Drawer`
se dibuja de 20 y se toca en 44, que sobresalen por encima de su borde. El
navegador distingue los dos casos con la consulta `pointer: coarse`, que
Tailwind escribe `pointer-coarse:`. `Button` y los campos
no cambian con el puntero: siguen su escala de tamaños, y un botón de icono
llega al mínimo como se explica arriba.

Los 44 son la medida y no un piso: una retícula no estira sus celdas para llenar
el ancho de un `Drawer`, y el hueco que sobra queda a los lados. La excepción es la
caja en que la fila entera no cabe, como las siete columnas de un mes en un
teléfono de 320px, donde la celda se encoge a lo que quepa en su caja.

Lo que cambia de contenido mientras se usa no cambia de alto, para que el
control que se acaba de tocar no se mueva bajo el dedo. `Calendar` dibuja
siempre seis semanas, también en los meses de cinco, y el `Drawer` de un combobox
mide lo que su lista y conserva ese alto al filtrar, así que su buscador no baja
al escribir.

Sobre una superficie invertida o sobre el riel de navegación, `tone="muted"` y
`text-muted-foreground` ya resuelven contra ella: la superficie declara su propio
par de texto. Atenuar con `opacity` o con `text-inverse-foreground/70` es
inventar un número que no responde al tema, y que además queda casi al contraste
del texto principal.

Encima de una foto el texto no tiene superficie propia, así que la pone
`Box background="scrim"`: el velo y el par invertido, en una sola pieza.
Redefinir `--foreground` y sus hermanos a mano en el contenedor es repetir lo que
el velo ya declara.

## 4. Lo que no se escribe

**Valores arbitrarios.** `Box` y sus hermanos aceptan tokens y no medidas
sueltas. Para cualquier otra cosa está `className`, que deja el valor a la
vista de quien revise.

**Clases armadas por interpolación.** Tailwind escanea el código fuente durante
el build, de modo que ``className={`aspect-[${ratio}]`}`` no genera ninguna
regla. Los mapas de clases se escriben literales, con una entrada por valor, o
la propiedad va en `style` cuando el valor es libre.

**Un segundo juego de anchos.** Una pantalla que declara `max-w-5xl` deja de
coincidir con las demás en cuanto alguien toca la escala.

**Clases que cambian el aspecto de un componente.** Si el diseño pide algo que
el componente no da, se pide en Elise. Una clase encima, como `grid-cols-7` en
un `TabsList` o `p-0` en un `TabsContent`, se queda desfasada cuando el
componente cambia y esconde el hueco a quien lo tiene que cerrar. Las dos
tienen hoy su propiedad: `fill` y `padding="none"`.

**Relleno lateral sobre relleno lateral.** El relleno separa el contenido de
un borde que se ve: un fondo, un filete, una sombra o la caja de un control.
Entre el contenido y ese borde, o el de la pantalla, va un solo relleno por
lado. Una caja que no pinta nada y suma el suyo corre lo que lleva respecto del
resto de la página: el contenido de un `Accordion` `flush` con `px-4` dentro
de un `Container` arrancaba en 40px a 360 cuando el título arrancaba en 24.
Correr algo a propósito es otra cosa y se escribe de otra forma: una sangría va
con margen, y la de un árbol se declara con `data-level`. El rótulo de un
grupo sí lleva el relleno de las filas de su lista, para que su texto arranque
donde arranca el de ellas. La [auditoría visual](auditoria-visual.md) lo
comprueba con los paneles abiertos.

**Un `<form>` sin `method`.** Si se envía antes de que React hidrate, el
navegador lo manda por GET y deja cada campo en la URL, la contraseña incluida.
`method="post"` no cambia el envío por `onSubmit`, que llama a
`preventDefault`.

**Referencias a otros sistemas de diseño en el código.** Un comentario se
sostiene por lo que explica. De dónde salió cada decisión está en
[el plan](plan.md).
