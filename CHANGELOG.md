# Changelog

Cambios que afectan a quien consume los paquetes. Empieza en la 0.3.0 de
`@calumet/elise-ui`; lo anterior está solo en el historial de git.

## Publicación en npm

Los paquetes salen en [npm](https://www.npmjs.com/org/calumet) a partir de la 0.69.0 de `elise-ui`, y dejan de publicarse en GitHub Packages. Se instalan sin token ni `.npmrc`. El código es el mismo, y lo ya publicado en GitHub Packages sigue disponible ahí. JSR no cambia.

Para pasar un proyecto, los pasos están en el [README](README.md#migrar-desde-github-packages).

## `@calumet/elise-ui` 0.70.0

`elise-alerts` 0.5.9 y `elise-forms` 0.4.6 suben un parche, sin cambios, para que
JSR los publique contra la 0.70.0.

### Añade

**`variant="row"` en `SearchField`.** El buscador de arriba de una lista o un
panel, sin recuadro y con una línea debajo, como el de `Command` y `Combobox`.

### Cambia

**El panel de `TimePicker` separa horas y minutos.** Eran todas las horas del día
en una sola lista. Ahora son dos columnas en escritorio y, en el teléfono, dos
ruedas que se confirman con «Listo». Al cambiar de hora elige el minuto más
cercano de los que ofrece `step`. Las props no cambian.

### Corrige

**`Drawer` se mueve con el teclado del teléfono sin saltos.** En Safari subía en
dos tiempos al abrir, la página se corría al enfocar un campo y, al cerrar tocando
fuera, bajaba a pasos. Todo lo que se abre como `Drawer` empieza ahora con el foco
en el panel, y el teclado sale al tocar el campo. Tampoco se desplaza ya la página
al arrastrar sobre el panel.

**El panel de `Combobox` mide lo que su lista en el teléfono.** Ocupaba siempre el
85% de la pantalla. No se encoge al filtrar.

**`Combobox` abre en la opción elegida**, resaltada y a la vista. Abría siempre
arriba del todo.

**El buscador de `Command`, `CommandDialog` y `Combobox` mide lo mismo.** 40px con
ratón y 44px con el dedo.

**Mantener pulsado un `ContextMenuTrigger` ya no selecciona su texto.**

**Los puntos de `PasswordField` ya no salen como glifos rotos en iOS.**

## `@calumet/elise-audit` 0.2.0

### Agrega

**La prueba «movimiento».** Abre y cierra cada control con las animaciones activas,
y falla si algo salta al empezar o al terminar, o si la página se desplaza. Puede
marcar fallos nuevos en una página que antes pasaba.

## `@calumet/elise-blocks` 0.8.3

### Cambia

**El buscador de `ChecklistPicker` y `ChecklistDialog` va sin recuadro**, como el
de `Combobox`. Pide `elise-ui` 0.70.0 o posterior.

## `@calumet/elise-editor` 0.4.3

### Corrige

**Cerrar el panel de enlace en móvil deja el foco en el texto.** Volvía al último
campo enfocado y arrastraba la página hasta él.

## `@calumet/elise-toasts` 0.6.9

### Corrige

**Los toasts se apilan.** Llegaban en columna y tapaban la pantalla. Ahora se ve el
último con hasta dos asomando detrás, y la pila se despliega al pasar el ratón, al
tocarla o con el teclado.

**El icono va sin círculo**, a la altura del título.

**Cerrar un toast ya no deja los demás en pantalla para siempre.** El foco se
quedaba en la zona de toasts y detenía su cuenta.

Pide `elise-ui` 0.70.0 o posterior, que trae la animación de salida.

## `@calumet/elise-tables` 0.12.2 y `@calumet/elise-themes` 0.4.1

### Corrige

**El filtro de texto de `DataTable` y el buscador de `ThemeEditor` son un
`SearchField`**, como el resto de buscadores.

## `@calumet/elise-ui` 0.69.0

`elise-alerts` 0.5.8, `elise-blocks` 0.8.2, `elise-editor` 0.4.2,
`elise-forms` 0.4.5, `elise-tables` 0.12.1 y `elise-toasts` 0.6.8 suben un
parche, sin cambios, para que JSR los publique contra la 0.69.0.

### Añade

**`container` en `PopoverContent` y `TooltipContent`.** El elemento donde se
monta el panel, en vez de `document.body`. Dentro de un ancestro con
`contain: layout` o `transform`, un panel que se queda abierto se desplaza con
la página sin recolocarse por script. En el teléfono, donde `Popover` es un
`Drawer`, no aplica.

### Corrige

**Los textos que no seguían el idioma de la aplicación ahora lo siguen.** El
calendario de `DatePicker`, `DateRangePicker` y `DateField` salía en el idioma
del navegador: `Calendar`, cuando no recibe `locale`, usa el de `I18nProvider`.
Sus etiquetas de accesibilidad, que salían siempre en inglés, también. Lo mismo
el `aria-label` de `Breadcrumb` y de `NavigationMenu`, y el título, la
descripción y la etiqueta de lista por defecto de `CommandDialog` y
`CommandList`. Sin `I18nProvider` salen en español, como el resto, salvo las
etiquetas de `Calendar`, que van en el idioma de sus fechas: el de `locale` o
el del navegador.

**`NavigationMenu` ya no deja un aviso de React en la consola.** El `<script>`
que reparte la fila solo va en el HTML del servidor; en una aplicación sin
servidor no se crea.

**El `Sidebar` plegado a iconos queda centrado con cualquier densidad.** El riel
medía `3rem` fijos y con `data-density="compact"` el botón y su icono quedaban
corridos a la izquierda. `--sidebar-width-icon` vale ahora 12 pasos de
`--spacing`: 48px sin densidad, como antes, y 36px en compacto.

**`Toggle`, `ToggleGroupItem` y `AccordionTrigger` siguen la escala de altos.**
El conmutador mide 36px, como `Input` y `Button`, en vez de 38, y 27px en
compacto; como `Button`, no se encoge ni parte su rótulo. El disparador del
acordeón sigue en 44px y baja a 33px en compacto.

**El título de `AppShellNavSection` sin `onAction` lleva un solo relleno
lateral.** Sumaba el suyo al del `div` que lo envolvía; el texto no se mueve.

**`Drawer` mide como mucho 620px desde 768px de ventana.** En escritorio ocupaba
todo el ancho y estiraba campos y botones de borde a borde. Ahora la hoja queda
centrada, con el ancho de `Dialog`; por debajo de 768px sigue de borde a borde.
Otra medida se pasa por `className`.

**Un `Command` en línea ya no desplaza la página al montarse.** cmdk trae a la
vista el primer elemento al montar y cada vez que cambia la lista, y eso movía
la ventana hasta el `Command`. Ahora solo lo hace con el foco dentro.

## `@calumet/elise-themes` 0.4.0

### Rompe

**`ThemeEditor` ya no trae encabezado.** Pintaba «Appearance» y «Every change is
drawn here. Nothing is saved yet.» encima de los controles. El título lo pone la
aplicación, que es la que sabe si el tema se guarda. Quien lo quiera lo escribe
sobre el editor; las claves `editor.title` y `editor.subtitle` dejan de leerse.

### Corrige

**Los botones del pie de `ThemeEditor` ya no parten su rótulo.** Eran botones
escritos a mano, de alto fijo y sin `whitespace-nowrap`: en un panel angosto
«Dejarlo como estaba» bajaba a dos renglones y se salía de su caja. Ahora son
`Button` y, si no caben en una fila, Exportar e Importar bajan a la siguiente.

## `@calumet/elise-audit` 0.1.4

### Corrige

**«Pestañas que sobresalen de su columna» ya no marca una fila desplazada.** Una
lista de pestañas que no cabe se desplaza dentro de su contenedor, y la sonda
tomaba ese desplazamiento por una fila corrida.

## `@calumet/elise-ui` 0.68.0 y `@calumet/elise-tables` 0.12.0

`elise-alerts` 0.5.7, `elise-blocks` 0.8.1, `elise-editor` 0.4.1,
`elise-forms` 0.4.4, `elise-themes` 0.3.6 y `elise-toasts` 0.6.7 suben un
parche, sin cambios, para que JSR los publique contra la 0.68.0.
`elise-tables` pide la 0.68.0.

### Añade

**`FilterTrigger`, el disparador de un filtro en una barra.** Es el que usaba
`DataTable` por dentro, ahora en `@calumet/elise-ui/filter-trigger`. Va dentro de
`PopoverTrigger asChild`, con `label` y, si el filtro está puesto, `value`.

**`size` en `DatePicker` y `DateRangePicker`.** Los mismos cuatro pasos que
`Input`. Por defecto `md`.

### Cambia

**El panel de `ComboboxContent` mide al menos 224px.** Con `width="auto"` en el
disparador quedaba tan angosto que partía las opciones en dos renglones.

**Los filtros de la franja de `DataTable` miden 32px.** Medían 28 y quedaban por
debajo del buscador de la misma franja.

## `@calumet/elise-ui` 0.67.1

### Corrige

**En el teléfono, los hijos de `PopoverContent` ocupan el ancho del `Drawer`.**
Se centraban y se encogían al ancho de su contenido: una lista o un pie con
filete medían unas decenas de píxeles. Ahora miden lo mismo que en el panel
flotante.

**En escritorio, `Dialog` abre con el foco en su primer campo.** Lo tomaba el
aspa, que iba antes del contenido. Ahora va después: se ve en el mismo sitio y
es la última al tabular. En el teléfono sigue abriendo en el `Drawer`. Quien
puso `autoFocus` en el primer campo para esquivar el aspa debe quitarlo, porque
también gana en el teléfono y abre el teclado sin tocar el campo.

## `@calumet/elise-ui` 0.67.0, `@calumet/elise-blocks` 0.8.0 y `@calumet/elise-editor` 0.4.0

`elise-alerts` 0.5.6, `elise-forms` 0.4.3, `elise-tables` 0.11.2,
`elise-themes` 0.3.5 y `elise-toasts` 0.6.6 suben un parche, sin cambios, para
que JSR los publique contra la 0.67.0. `elise-blocks` y `elise-editor` piden la
0.67.0.

### Rompe

**En el teléfono, `PopoverContent` deja de colocarse.** Por debajo de 768px
`Popover` es un `Drawer`. Ahí no rigen `side`, `align`, `sideOffset`,
`alignOffset`, las opciones de colisión, `sticky` ni `hideWhenDetached`, el
ancho de su `className` no cuenta y `PopoverAnchor` no ancla nada. El resto del
`className` va al contenido del `Drawer`.

**En el teléfono, `DialogContent` no tiene aspa y no rigen `size` ni `align`.**
Por debajo de 768px `Dialog` es un `Drawer`: ocupa el ancho de la pantalla, mide
lo que su contenido hasta el 85% del alto y se cierra arrastrándolo, tocando
fuera o con Escape. Su `className` va al contenido del `Drawer`. La cabecera se
desplaza con el cuerpo, sin banda ni filete, y el pie queda fijo abajo con sus
botones en una fila. Abre con el foco en el `Drawer` y no en el primer campo, así
que el teclado sale al tocar uno. Lo heredan `CommandDialog`, `ValueField`,
`ChecklistDialog` y los diálogos del editor. `AlertDialog` se queda centrado.

**`Calendar` dibuja siempre seis semanas, también en escritorio.** Un mes de
cinco semanas gana una fila vacía abajo, y lo que hay debajo del calendario baja
32px. El alto ya no cambia al pasar de un mes de cinco semanas a uno de seis, así
que las flechas no se mueven bajo el dedo. Con `fixedWeeks={false}` vuelve a
ajustarse a cada mes.

### Cambia

**En el teléfono, `Popover` se abre en un `Drawer`.** Lo heredan los
combobox, `DateField`, `DatePicker`, `TimePicker` y el filtro de columna de
`DataTable`. El `Drawer` de un combobox mide el 85% de la pantalla desde que se
abre, para que el buscador no baje al escribir. Un `Popover` sin `open`
controlado sigue abierto al cruzar los 768px, por ejemplo al girar el teléfono.

**El formulario de enlace del editor también pasa a `Drawer` en el teléfono.**

**Las filas de los menús, de `Select`, de `Command` y de `TimePicker`, y los
días y flechas de `Calendar`, miden 44px al tocar con el dedo.** Con ratón o
lápiz siguen en 32. Si siete días de 44 no caben en la caja del calendario, el
día se encoge a lo que quepa.

### Añade

**`Drawer`, en `@calumet/elise-ui/drawer`.** El panel que sube desde el borde
de abajo en el teléfono, sobre Radix Dialog: mide lo que su contenido, lleva una
agarradera, se apoya sobre el teclado y crece hasta casi todo el alto que queda,
desplaza la cabecera con el cuerpo y deja el pie fijo abajo con las acciones en
una fila, y se cierra arrastrándolo hacia abajo, tocando fuera o con Escape. Al
enfocar un campo deja a la vista el anterior y el siguiente, para que las
flechas del teclado de iOS salten entre ellos. Un lector de pantalla encuentra
un botón de cerrar al principio y al final.

**`useIsMobile`, en `@calumet/elise-ui/use-mobile`.** Dice si la ventana está
por debajo de 768px, para quien arme una capa propia que deba abrirse en un
`Drawer` en el teléfono.

### Corrige

**El borde de `Sheet` sigue al tema.** No tenía color, así que tomaba el del
texto y salía casi negro, también en el cajón de móvil de `Sidebar`. Ahora usa
`--border`.

## `@calumet/elise-ui` 0.66.0

`elise-alerts` 0.5.5, `elise-blocks` 0.7.13, `elise-editor` 0.3.8,
`elise-forms` 0.4.2, `elise-tables` 0.11.1, `elise-themes` 0.3.4 y
`elise-toasts` 0.6.5 suben un parche, sin cambios, para que JSR los publique
contra la 0.66.0.

### Rompe

**Dentro de «Más», el disparador y el panel de una sección pierden su `className`
y sus eventos.** `NavigationMenuTrigger` queda de rótulo y
`NavigationMenuContent` de columna siempre abierta, así que no son un botón y un
panel de Radix. En la fila y en el cajón de móvil siguen igual.

### Cambia

**«Más» de `NavigationMenu` muestra sus secciones en columnas.** Las que no
caben en la fila se abrían una por una en un acordeón angosto. Ahora van todas a
la vista, en hasta cuatro columnas: el rótulo del disparador encima y lo de su
panel debajo. Hasta cuatro secciones llevan una columna cada una; con más, las
cortas se apilan. El panel mide según cuántas secciones guarda, y por encima de
40rem, o del 80 % del alto de la ventana, tiene scroll.

### Corrige

**Un panel tan ancho como la barra guarda 6px a cada lado.** Antes quedaba
pegado a los cantos de la ventana.

## `@calumet/elise-ui` 0.65.1, `@calumet/elise-themes` 0.3.3 y `@calumet/elise-audit` 0.1.3

### Corrige

**Los escalones del radio siguen al tema donde se leen.** `--radius-sm`,
`--radius-md`, `--radius-lg` y `--radius-xl` se declaraban solo en `:root` y
se resolvían allí con el radio por defecto. Dentro de un `ThemeScope` de
`--radius: 1rem`, `rounded-xl` daba 24px y `var(--radius-xl)` daba 12. La
sombra con la que la cabecera del `AppShell` pinta detrás de las esquinas del
riel y del contenido usaba esa variable, y quedaba una cuña clara de 12px bajo
una esquina de 24. Ahora los cuatro se calculan en cada elemento, y lo mismo
corrige a `Checkbox` y a cualquier CSS propio que lea `var(--radius-lg)`.

**La cabecera del `AppShell` sigue a la marca del tema.** Su
`data-theme="dark"` reescribía el primario, el acento, el anillo, el enlace y
los gráficos con los de Elise: con un tema verde, el avatar de la cabecera
salía azul y el del menú, verde. La decisión de marca de `elise-themes` escribe
ahora la versión para fondo oscuro de esas variables, con el prefijo `--dark-`,
y el bloque oscuro de `elise-ui` la lee si está. Un tema guardado antes no la
trae: vuelve a pasar el color de marca por `set` para que la escriba.

**La hoja de Elise lee las variables del tema y no los alias de Tailwind.** El
fondo de la selección, la barra de desplazamiento y el patrón de ajedrez leían
`var(--color-*)`, que se resuelve en la raíz, así que no seguían a un
`ThemeScope`. El tinte de la marca no tenía variable propia, solo el alias
`--color-primary-subtle`, así que un CSS propio no podía leerlo dentro de un
`ThemeScope`. Ahora `--primary-subtle` y `--primary-subtle-foreground` se
calculan en cada elemento, y [Temas](docs/temas.md#colores-semánticos) dice que
un CSS propio lee `var(--primary-subtle)` y no `var(--color-primary-subtle)`.

**`elise-audit` mide los radios contra el tema de cada elemento.** La escala
era fija, de 0 a 16px, y un tema de radio grande salía con todas sus tarjetas
fuera de escala. Ahora los escalones salen del `--radius` del elemento. La
página ya no falla por el error del socket de recarga en caliente de Vite, que
no es de la página.

## `@calumet/elise-ui` 0.65.0 y `@calumet/elise-tables` 0.11.0

`elise-alerts` 0.5.4, `elise-blocks` 0.7.12, `elise-editor` 0.3.7,
`elise-forms` 0.4.1, `elise-themes` 0.3.2 y `elise-toasts` 0.6.4 suben un
parche, sin cambios, para que JSR los publique contra la 0.65.0.

### Añade

**Textos propios para descartar lo que se crea.** `SaveBar`, `AppShellSaveBar` y
`SaveBarDiscardDialog` aceptan `confirmTitle` y `confirmDescription`, que
reemplazan el «¿Descartar los cambios?» y el «Lo que editó se pierde…» de la
confirmación. Al crear no hay cambios sobre algo que exista: lo que se pierde es
lo nuevo. Una ficha nueva los pasa a la barra y al diálogo que abre su
enrutador:

```tsx
<AppShellSaveBar
  dirty={sucio}
  message="Banner sin guardar"
  confirmTitle="¿Descartar el banner?"
  confirmDescription="Lo que escribió se pierde y no se puede recuperar"
  onSave={guardar}
  onDiscard={descartar}
/>
```

**`useRetain`.** Avisa antes de cerrar la pestaña o recargar, como el `retain`
de `SaveBar`. Lo usa la pantalla que redacta algo que se envía y no lleva
barra: al salir con algo escrito abre `SaveBarDiscardDialog` sola.

```tsx
useRetain(escrito !== "");

<SaveBarDiscardDialog
  open={saliendo}
  confirmTitle="¿Descartar el mensaje?"
  confirmDescription="Lo que escribió se pierde y no se puede recuperar"
  onCancel={seguir}
  onDiscard={salir}
/>;
```

**`accessibilityLabel` y `bare` en `DataTable`.** `accessibilityLabel` nombra la
tabla para el lector de pantalla sin verse, con un `TableCaption` `sr-only`, y
`bare` le quita el contorno dentro de una `Section`, como en `Table`. Los pide la
norma de la tabla de índice.

### Corrige

**`TableCaption` nombra la lista.** En el modo lista no había `<caption>`, y la
lista quedaba sin nombre. Ahora el cuerpo lleva `aria-labelledby` hacia él.

**El título y la descripción de un diálogo parten una palabra que no cabe.**
`Dialog`, `AlertDialog` y `Sheet` recortaban o desplazaban a lo ancho un
nombre largo sin espacios. Ahora llevan `wrap-anywhere`, como `EmptyState`.

### Cambia

- [Patrones de pantalla](docs/patrones-pantalla.md#4-ficha) # 4: antes, crear
  usaba «la misma ficha, vacía»; ahora usa la disposición de la ficha, sin lo
  que todavía no existe. Los campos que quedan fijos se llenan solo al crear y
  luego son texto; lo que cuelga del registro, su estado y sus acciones aparecen
  después; y una comprobación previa es la primera sección, con los campos de
  las demás en `disabled` hasta resolverla. Quien vaciaba la ficha de editar revisa esas cosas;
  # 8 gana la fila «Crear difiere de editar».
- [Patrones de pantalla](docs/patrones-pantalla.md#6-los-estados-de-una-pantalla)
  # 6: antes, la barra y la confirmación decían «cambios» también al crear;
  ahora nombran lo que se pierde. Una ficha nueva pasa `message`,
  `confirmTitle` y `confirmDescription`, también al diálogo de su enrutador. La
  pantalla que redacta sin barra usa `SaveBarDiscardDialog` sola y `useRetain`.
  # 8 gana las filas «Al crear, los textos nombran lo nuevo» y «Salir de
  redactar pide confirmar».
- [Patrones de bloque](docs/patrones-bloque.md#2-tabla-de-índice) # 2: antes, la
  tabla de índice iba en una `Section` con `padding="none"` y la norma no
  nombraba `bare`; con la tabla sin `bare` salían dos marcos. Ahora `Table` va
  sola, con su nombre en `TableCaption`, o en `accessibilityLabel` si es
  `DataTable`. Quien la envolvía quita la `Section` y el `bare` de la tabla, y
  pasa el `accessibilityLabel` de la sección a la tabla. Si la sección tenía
  título u otro contenido, la deja con `padding="none"` y la tabla con `bare`.
- [Patrones del sitio](docs/patrones-sitio.md#1-el-ancho-de-una-página) # 1:
  antes, con índice, el título y la lectura empezaban a la derecha del índice;
  ahora el título queda sobre el índice y solo la lectura se corre, todavía en
  `reading`. Quien corría la cabecera la devuelve al borde del contenedor.

## `@calumet/elise-ui` 0.64.0 y `@calumet/elise-forms` 0.4.0

### Rompe

**`ErrorSummary` sale con dos errores o más.** Antes salía siempre, aunque
fallara un solo campo. Ahora, con uno solo, no sale y el foco va al campo, que ya
dice qué falta. Si ese campo no está en la página, sale el
resumen; si el foco ya estaba en él, como al pulsar Intro dentro, el error se
anuncia en una región viva oculta. Lo que se decide al enviar se mantiene hasta
el envío siguiente, y un `submitCount` que vuelve a cero, como con `reset`,
cuenta como envío nuevo. También deja de salir sin un valor nuevo de
`submitCount`: unos errores precargados con el contador en cero ya no se ven.
Monta siempre un `<div role="status">` oculto, el de ese anuncio.

**`submitCount` de `ErrorSummary` cuenta los envíos que fallaron.** Antes la
guía pedía pasar `formState.submitCount` de react-hook-form; con él, un envío
bueno seguido de un error al escribir mueve el foco a quien escribe. Con
react-hook-form se usa `FormErrorSummary`, que lleva esa cuenta; sin él, se
pasa un contador propio de envíos fallidos. La norma de
[Patrones de pantalla](docs/patrones-pantalla.md#6-los-estados-de-una-pantalla)
cambia con él.

### Añade

**`FormErrorSummary`.** El resumen de errores de un formulario de `useZodForm`.
Lee los errores y el contador de envíos del formulario y enlaza cada error al
control de su `FormField`, en el orden de la pantalla. Hasta ahora había que
armar la lista de `ErrorSummary` a mano, con un `id` por campo y la lista de
campos repetida en el mismo orden que la pantalla:

```tsx
<FormErrorSummary form={form} rootTitle="No se guardó" />
<FormField form={form} name="tipo" label="Tipo">
```

Se enfoca una vez por envío, también con los errores que el servidor pone con
`setError` dentro del envío. Un error sin campo, el de `errors.root`, va en un
`Alert` con `rootTitle` cuando no hay errores de campo. Su título sale de
`forms.errorSummary` y `forms.errorSummaryOne`, o de `title`, que puede ser
una función de la cuenta para nombrar la acción: «Para guardar, haga 2
cambios». `elise-forms` pide ahora `elise-ui` 0.64.0 o superior.

### Cambia

**El título del resumen dice qué hacer.** «Para continuar, haga 2 cambios», no
«Hay 2 errores», como pide la guía de mensajes de error de Polaris. Quien arma
`ErrorSummary` a mano con «Hay N errores» reescribe su `title`.

**`FormField` da siempre un `id` a su control.** Con `label` es el del `Field`,
como antes. Sin `label`, la función recibe `field.id`, y el control que lo toma
es a donde lleva el enlace de `FormErrorSummary`, como
`<RadioGroup id={field.id} …>`. Sin él, el enlace apunta a un `id` que no está
en la página.

**El resumen y sus enlaces.** El anillo de `ErrorSummary` va con
`focus-visible`, como pide la norma de foco. Sus enlaces pasan del azul de
enlace al tono crítico del aviso.

**`Link` con `tone="critical"` no cambia de color al apuntarlo.** Engrosa el
subrayado. Pasaba al rojo sólido, que es un relleno y en oscuro no llegaba a
4.5:1 como texto.

`elise-alerts` 0.5.3, `elise-blocks` 0.7.11, `elise-editor` 0.3.6,
`elise-tables` 0.10.11, `elise-themes` 0.3.1 y `elise-toasts` 0.6.3 se
republican para que JSR los publique contra `elise-ui` 0.64.0. No cambian.

### Corrige

**`Alert` con `AlertTitle` vuelve a salir como anuncio de página.** Reconocía su
título por `displayName`, que se quitó al pasar el empaquetado a tsdown, así que
el título se quedaba en el cuerpo como un párrafo más y todo `Alert` salía en la
forma sutil. Ahora lo reconoce por identidad: con título, el `Alert` es la
tarjeta con la barra del tono arriba, como dice su documentación, y eso incluye
el resumen de errores.

**`ErrorSummary` enfoca un `RadioGroup` sin opción elegida.** Radix deja todas
sus opciones fuera de Tab hasta que se elige una, así que el enlace no movía el
foco. Ahora, si ningún control del grupo está en el orden de Tab, va a la
primera opción.

## `@calumet/elise-ui` 0.63.0 y `@calumet/elise-themes` 0.3.0

### Añade

**`ComboboxEmpty` recibe lo escrito.** Como `children` acepta una función
`(query) => ReactNode`, y `emptyMessage` de `ComboboxField` y
`MultiComboboxField` acepta lo mismo. La norma pide que una búsqueda sin
resultados diga qué se buscó
([Patrones de bloque](docs/patrones-bloque.md#1-estado-vacío)), y hasta ahora
el texto no tenía cómo saberlo:

```tsx
<MultiComboboxField emptyMessage={(query) => `Ningún valor coincide con «${query}»`} … />
```

**`fold` en `@calumet/elise-ui/search`.** La comparación de las búsquedas, que
ignora mayúsculas y tildes, tiene su propia entrada. Quien filtra sus propios
datos en memoria la usa para buscar igual que los componentes.

### Cambia

**Toda búsqueda de Elise ignora las tildes.** Solo `ChecklistPicker` lo hacía;
el resto pasaba a minúsculas y nada más, así que «Mexico» no encontraba
«México». Ahora pliegan con `fold` el filtro por defecto de `Command` (y con
él `Combobox`, `ComboboxField`, `MultiComboboxField` y las listas de
`elise-themes`), el `includesString` de `elise-tables`, el catálogo de bloques
y el menú «/» de `elise-editor`, y el buscador de tokens de `elise-themes`. El
orden de cmdk no cambia: puntúa igual, sobre el texto plegado.
[Reglas de UI](docs/reglas-ui.md#3-lo-que-el-sistema-ya-resuelve) lo pide a
toda lista que se filtre.

**El vacío por defecto del combobox nombra lo escrito.** `ui.comboboxEmpty`
pasa de «Sin resultados» a «Nada coincide con «{query}»», y sin nada escrito
sale la clave nueva `ui.comboboxNoOptions`, «No hay opciones». Quien tradujo
`ui.comboboxEmpty` en su catálogo conserva su texto, que ahora recibe
`{query}`.

**Crear un registro corto sigue en un diálogo.** [Patrones de
pantalla](docs/patrones-pantalla.md#4-ficha) pedía crear en la ficha vacía todo
registro con ficha. Un registro cuyos datos son una tarea corta, como un nombre,
un código y una descripción, puede tener página solo para lo que cuelga de él,
como los miembros de un grupo, y sus campos se editan en un diálogo. Crearlo en
la ficha partía sus campos en dos sitios. Ahora la norma decide por dónde se
editan los datos: crear y editar usan el mismo sitio.

**Las listas con buscador de `elise-themes` nombran lo escrito.**
`themes.list.empty` pasa de «Nothing matches» a «Nothing matches “{query}”».
`elise-themes` pide ahora `elise-ui` 0.63.0 o superior.

`elise-blocks` 0.7.10, `elise-editor` 0.3.5 y `elise-tables` 0.10.10 importan
`fold` de su entrada nueva y piden `elise-ui` 0.63.0 o superior.
`elise-alerts` 0.5.2, `elise-forms` 0.3.15 y `elise-toasts` 0.6.2 se
republican para que JSR los publique contra `elise-ui` 0.63.0. No cambian.

**`fold` se importa de `@calumet/elise-ui/search`.** `@calumet/elise-ui/search-field`
la sigue exportando para no romper los imports que ya existen.

### Corrige

**El foco no cae en el `input` oculto de `FileUpload`.** El campo de archivo
era una parada de Tab invisible antes del botón «Elegir archivos», y un enlace
de `ErrorSummary` a un `ImageUpload` vacío dejaba el foco ahí, donde no se ve.
Ahora el `input` va fuera del orden de Tab, como ya iba en `ImageUpload` con
imagen, y el botón es el único camino del teclado. `ErrorSummary`, al saltar a
un grupo, enfoca su primer control al que se llega con Tab.

## `@calumet/elise-ui` 0.62.0 y `@calumet/elise-blocks` 0.7.9

### Añade

**`SortableList gap`.** El hueco entre filas, en la escala de espacio. Sigue en
`2` por defecto; con `0`, una lista de filas separadas por un filete ya no tiene
que pisar `gap-2` desde fuera con `className`.

### Rompe

**Las flechas del carrusel no salen de su caja.** `CarouselPrevious` y
`CarouselNext` iban 48px por fuera a cada lado, y un carrusel a todo el ancho
desbordaba la página: a 375px, 15px de más. Ahora van juntas abajo a la derecha
y con `icon-sm` por defecto. Con `variant="overlay"` van encima de la
diapositiva, como en un banner; sin él, en una fila debajo de la pista que el
`Carousel` reserva con 44px abajo, para no tapar la última tarjeta.

Quien las colocaba con `className` conserva lo que fijaba, pero lo que no fijaba
cambia: el centrado vertical ya no viene de serie y el tamaño baja a `icon-sm`.
Además, con cualquier variante que no sea `overlay` el `Carousel` reserva 44px
abajo, y ninguna clase de las flechas lo evita: sobre una foto, pase a
`variant="overlay"`, o quite la fila con `pb-0!` en el `Carousel`. Para dejarlas
a los costados como antes:

```tsx
<Carousel className="pb-0!">
  …
  <CarouselPrevious
    size="icon"
    className="top-1/2 bottom-auto -left-12 right-auto -translate-y-1/2"
  />
  <CarouselNext size="icon" className="top-1/2 bottom-auto -right-12 -translate-y-1/2" />
</Carousel>
```

### Cambia

**El padre de un grupo de navegación no pliega con una hija activa.**
`AppShellNavItem` pulsado dentro de un `AppShellNavGroup` plegaba el grupo
aunque la página actual fuera una de sus hijas. Cuando el padre lleva a una
hija, la lista se cerraba y la guía del padre quedaba cortada, sin rama debajo.
Ahora con una hija activa solo despliega, y mientras la hija está a la vista la
fila del padre deja de anunciarse como desplegable: no lleva `aria-expanded` ni
`aria-controls`, porque no pliega. La guía del padre se dibuja solo con el grupo
abierto.

**La casilla, el radio y las estrellas de `Rating` dibujan su contorno a 3:1.**
Usaban `--border-strong`, que da 1.5:1 contra la tarjeta, y el contorno es lo
único que muestra la casilla y el radio sin marcar o la estrella sin llenar
(WCAG 1.4.11). Ahora usan `--track`, el mismo del interruptor y el
deslizador: 3.11:1 en claro y 3.60:1 en oscuro. El radio de la casilla no pasa
del del tema por defecto, 6px; con un tema más redondo se leía como un radio.

**El buscador de `ChecklistPicker` ordena por dónde cae lo escrito.** Antes
ordenaba siempre por nombre, y «profes» sacaba «Actividades vigentes
Profesores» antes que «Profesores». Ahora van primero el nombre igual, luego el
que empieza así, el que tiene una palabra que empieza así, el que lo lleva en
medio y, al final, el que lo lleva solo en la descripción. Dentro de cada grupo,
por nombre, como antes. Es como puntúa cmdk, el motor de `Command`.

`elise-alerts` 0.5.1, `elise-editor` 0.3.4, `elise-forms` 0.3.14,
`elise-tables` 0.10.9, `elise-themes` 0.2.4 y `elise-toasts` 0.6.1 se republican
para que JSR los publique contra `elise-ui` 0.62.0. No cambian.

### Corrige

**`SortableList` ya no desajusta la hidratación.** `DndContext` iba sin `id`, y
dnd-kit numeraba su descripción con un contador global distinto en el servidor y
en el cliente. Ahora lleva uno de `useId`.

## `@calumet/elise-toasts` 0.6.0, `@calumet/elise-ui` 0.61.0 y `@calumet/elise-alerts` 0.5.0

### Añade

**`Toaster position="bottom-center"`.** Una posición nueva, abajo y centrada,
con el mismo ancho que las esquinas: 380px, o el de la pantalla menos su margen
si es más estrecha.

**Las reglas de los estados de una pantalla** en
[Patrones de pantalla](docs/patrones-pantalla.md#6-los-estados-de-una-pantalla):
qué se ve mientras carga, si no carga, al salir con cambios, al guardar y ante
un error. Y cuándo una tarea va en un diálogo o en su propia pantalla
([# 7](docs/patrones-pantalla.md#7-diálogo-o-pantalla)).

**`SaveBarDiscardDialog`**, en `@calumet/elise-ui/save-bar`. Es el diálogo que
abre «Descartar» en la barra, con sus textos ya traducidos. La pantalla lo abre
cuando su enrutador intenta salir con cambios, y así las dos salidas preguntan
lo mismo. La norma nueva pide confirmar también al navegar dentro de la
aplicación, y esa salida la conecta la pantalla, no la barra; con el diálogo
exportado no repite sus textos ni su traducción. `onCancel` y `onDiscard` van
por separado, para conectarlos al `reset` y al `proceed` del bloqueador del enrutador.

**`ErrorSummary`**, en `@calumet/elise-ui/error-summary`. El resumen de errores
que pide la norma: se enfoca al enviar, con el anillo del tema, y cada enlace
sube a la vista el rótulo del campo antes de enfocarlo. La norma lo
pide y hasta ahora ninguna pieza de Elise lo daba.

**`InlineError announce`.** Por defecto `true`: el error suelto se anuncia con
`role="alert"`. Quien arma su propio campo con `InlineError` y lo enlaza por
`aria-describedby` pasa `announce={false}`, como hacen ya los campos de Elise.

### Cambia

**El error de un campo ya no interrumpe al lector de pantalla.** El
`InlineError` que dibujan `Field`, `Checkbox`, `CheckboxGroup`, `RadioGroup`,
`Switch` y `FormMessage` deja de llevar `role="alert"`; ya llegaba al campo
por `aria-describedby` y se lee al enfocarlo. Al enviar un formulario con tres
errores sonaban cuatro alertas seguidas, el resumen y una por campo; ahora suena
el resumen, como en Polaris y GOV.UK. El `InlineError` suelto, sin campo que
lo lea, sigue anunciándose.

**Las acciones de la cabecera tienen tope.** Una sólida como mucho, ninguna si
la pantalla solo se lee, y hasta tres en `outline`; las demás, en «Más
acciones». Por debajo de `sm`, las secundarias pasan a ese menú
([El marco común](docs/patrones-pantalla.md#1-el-marco-común)).

**Un grupo con su propio guardar pasa a su propia pantalla**, detrás de un menú
de subpantallas.

**El Inicio ordena sus partes** como su tabla, y el aviso que pide actuar ya no
se descarta.

**Crear usa la ficha vacía**, sin un diálogo antes, y Eliminar va al final de
«Más acciones».

**El Inicio lleva su título oculto.** No se ve, porque el nombre de la
aplicación ya está en la barra, pero el `Heading level={1}` va con
`sr-only` para que el documento tenga título.

**Textos de interfaz admite «Seguir editando».** Al descartar cambios, el botón
que vuelve es «Seguir editando» y no «Cancelar», que ahí se lee al revés. El
título de un aviso de éxito puede llevar su sustantivo: «Pedido guardado».

**El ancho de una página pública pasa a
[Patrones del sitio](docs/patrones-sitio.md).** La página suelta que se lee va
en `reading` y la que se llena en `sm`; antes era `sm` o `md`.

**`Toaster` muestra tres toasts como mucho.** Los anteriores siguen abiertos,
ocultos, hasta que se cierran o vuelve a haber sitio, como en Sonner: más no
caben encima de la `SaveBar` en un móvil.

**`elise-toasts` pide `elise-ui` 0.61.0 o posterior.** Lee la franja que
publica la `SaveBar` y el ancho de `ToastViewport`, que llegan en esa versión.

**El interruptor ya no va con guardar.** Un `Switch` aplica al instante; en un
grupo que se guarda con la `SaveBar`, la opción va en `Checkbox`
([Ajustes](docs/patrones-pantalla.md#5-ajustes)).

**Lo que aplica al instante va en su propia sección.** No comparte `Section`
con campos que esperan la `SaveBar`, y si su efecto no se ve se confirma con un
toast.

**La `SaveBar` es la única forma de guardar.** Antes la norma dejaba además un
botón al pie; ahora no lo lleva.

**Un error que el usuario tiene que resolver no va en un toast.** Va en un
`Alert` sobre el formulario. El toast `error` queda para lo que el usuario no
causó, como perder la conexión.

**Los textos de los paquetes siguen [Textos de interfaz](docs/textos.md).**
Tratan de usted: «Lo que editó se pierde», «Arrastre archivos o haga clic para
elegir», «Escriba / y elija Imagen». Usan la palabra de cada acción: «Elegir…»
y «Elegir fecha» en vez de «Seleccionar», «Vaciar selección» en vez de
«Limpiar selección», «Quitar» en vez de «Retirar». Y una ayuda o un anuncio de
una sola oración va sin punto. Cambian en `elise-ui`, `elise-editor`,
`elise-blocks` y `elise-tables`.

`elise-blocks` 0.7.8, `elise-editor` 0.3.3 y `elise-tables` 0.10.8 se
republican contra `elise-ui` 0.61.0 con esos textos. `elise-forms` 0.3.13 y
`elise-themes` 0.2.3 se republican para que JSR los publique contra `elise-ui`
0.61.0. No cambian.

### Rompe

**`Toaster` sale por defecto abajo al centro.** Antes salía en `top-right`,
encima del menú de la cuenta y de las acciones de la cabecera, y mientras duraba
no dejaba pulsarlas. Ahora el valor por defecto es `bottom-center`, como el
toast de React Spectrum; el de Polaris React también salía abajo. Quien quiera
la esquina de antes pasa `position="top-right"`.

**`openAlert` con `variant: "confirm"` exige `confirmLabel`.** El botón
repite el verbo del título, como «Eliminar», y no hay uno genérico que valga:
el «Confirmar» de antes es lo que [Textos de interfaz](docs/textos.md#6-confirmaciones)
prohíbe. Las demás variantes cierran con «Cerrar», que antes era «Aceptar», y
ya no aceptan `cancelLabel` ni `onCancel`: «Cancelar» solo aparece en una
confirmación. El catálogo de `alerts` pierde la clave `confirm`.

**`onAlert` recibe las opciones tal como llegaron.** `openAlert` ya no rellena
`confirmLabel` ni `cancelLabel`; un host propio pone los rótulos por defecto
desde el catálogo, como hace `AlertHost`.

### Corrige

**`openAlert` respeta el idioma activo.** Fijaba «Aceptar» y «Cancelar» en
español antes de llegar a `AlertHost`, que nunca usaba su traducción. Por lo
mismo, toda alerta `alert` mostraba «Cancelar» aunque no tuviera `onCancel`.

**Las posiciones de abajo salían arriba.** La base de `ToastViewport` fija
`top-4`, y `bottom-left` y `bottom-right` le sumaban `bottom-4` sin quitarlo:
la columna de toasts ocupaba el alto entero y el primero aparecía arriba. Ahora
quitan el `top`.

**El toast cabe en una pantalla estrecha.** La base de `ToastViewport` medía
380px fijos y a 360px se salía 36px. Ahora no pasa del ancho de la pantalla
menos cuatro pasos de espaciado por lado, que siguen la densidad del tema.

**La columna de toasts no se queda con los clics.** Solo cada toast los recibe;
lo que queda a sus lados se puede pulsar.

**Abajo, el toast no tapa la `SaveBar`.** La barra flotante publica en
`--el-save-bar-franja` la franja que ocupa abajo, y los toasts de abajo suben
cuatro pasos de espaciado por encima de ella, con una transición cuando la
barra aparece. Al irse la barra el toast baja de golpe, para que el de
«guardado» que llega con ella no entre deslizándose.

## `@calumet/elise-themes` 0.2.2

### Corrige

**Las opciones de una decisión bajan de columnas cuando no caben.**
`DecisionControl` ponía `columns` opciones por fila (por defecto, todas), por
estrechas que quedaran. En un panel de 226px, la decisión `corners` dejaba
cuatro tarjetas de 51px, y «Slightly», la palabra más larga de «Slightly round»,
medía 39px en una caja de 33. Ahora una consulta de contenedor pone `columns`
por fila solo si cada tarjeta mide al menos 5.75rem, y si no baja a 3, 2 o 1:
cuatro opciones quedan en 2 y 2, nunca en 3 y 1. Cuatro en una fila piden
24.5rem, así que en una columna más angosta, como el editor en 420px, quedan
en 2 y 2 aunque sus rótulos cupieran antes. Vale para `columns` de 2 a 6;
fuera de ese rango, va tal cual.

Por la consulta de contenedor, el control ocupa el ancho de su padre y no el de
su contenido. Donde el padre toma su ancho del contenido, la caja del control
mide 0 y el contenido se sale: en un popover o un posicionado con `w-auto`, en
`w-fit`, `inline-block` o `float`, y en una pista `auto` de un grid. Dale un
ancho al padre.

## `@calumet/elise-ui` 0.60.0

### Añade

**`Container` gana `size="reading"` y `align="start"`.** `reading` mide 768px,
dos tercios de `lg`, para la columna de una página que se lee. `align="start"`
quita el centrado y deja el contenido en el borde izquierdo, donde arranca el
título. Por defecto `align` sigue en `center`, así que nada cambia. Antes, una
aplicación que quería esa columna escribía su propio `max-w-3xl`: un segundo
juego de anchos que se desfasaba en cuanto cambiaba la escala.

## `@calumet/elise-editor` 0.3.1

### Corrige

**El texto alternativo de una imagen sin fuente parte las palabras largas.** En
modo edición se muestra centrado en el recuadro de la imagen. Un nombre de
archivo o una dirección sin espacios lo desbordaba por los dos lados: a 360px,
una dirección de 100 caracteres medía 693px dentro de un recuadro de 300. Lleva
`overflow-wrap: anywhere`, como el título de `EmptyState` en la 0.59.1 de
`elise-ui`.

## `@calumet/elise-ui` 0.59.1

### Corrige

**`EmptyStateTitle` y `EmptyStateDescription` parten las palabras largas.** Un
término de búsqueda de 56 letras sin espacios ensanchaba la página a 510px en
una pantalla de 360. Los dos llevan `overflow-wrap: anywhere`: con
`break-word` el título, centrado en la columna, seguía midiendo lo que la
palabra, porque esa regla no cuenta los cortes al calcular el ancho mínimo.

## `@calumet/elise-linter` 0.11.0

### Añade

**`elise/color-roles`.** Comprueba la parte de
[Pintar con color](docs/reglas-ui.md#18-pintar-con-color) que se ve en las
clases: la opacidad sobre un token, `primary` como texto o línea, el sólido de
un estado como texto y `bg-accent` fuera de lo elegido. Cada mensaje dice qué
clase poner. Mira solo los tokens de Elise, así que un color propio de la
aplicación no salta. La enciende `designSystem()`, y con ella `elise()`.

### Rompe

**Va en error por defecto.** Un proyecto con esos usos deja de pasar el lint al
subir y los corrige: cada mensaje dice qué clase poner.
Algunos piden `bg-primary-subtle` y `primary-subtle-foreground`, que llegan con
`elise-ui` 0.59.0.

## `@calumet/elise-ui` 0.59.0 y `@calumet/elise-themes` 0.2.0

### Añade

**`bg-primary-subtle`, `text-primary-subtle-foreground` y
`Box background="primary-subtle"`.** El tinte de la marca, para una superficie
como la cabecera o el pie de un portal, o para una pieza. Pintan el color de
`accent` con el nombre de su otro papel: `accent` es lo elegido y
`primary-subtle` la marca en lo que no está elegido. No son variables nuevas,
así que un tema que cambia `--accent` cambia también el tinte.

**Pintar con color** en las reglas de interfaz: el papel de cada token, la
diferencia entre pieza y superficie, y tres reglas
([1.8](docs/reglas-ui.md#18-pintar-con-color)).

### Rompe

**Se quitan `--secondary` y `--secondary-foreground`.** `--secondary` repetía el
valor de `--canvas` y ningún componente lo necesitaba. El texto que iba en
`text-secondary-foreground` pasa a `text-foreground`, o a
`text-muted-foreground` si es secundario.

**Se quitan `background="secondary"` y `background="accent"` de `Box` y de
`Clickable`.** El plano lo pinta `AppShell`; una pantalla no lo pinta. Lo que
iba en `accent` porque era de marca pasa a `background="primary-subtle"`.

**`EmptyStateMedia` cambia `tone="accent"` por `tone="brand"`,** como el tono de
marca de `Badge`. El color es el mismo.

### Corrige

**Las líneas de marca llegan a 3:1 en oscuro.** El subrayado de la pestaña
activa de `Tabs`, el borde del paso actual y la unión de los pasos hechos de
`Stepper`, el borde de `Badge` con `variant="outline"`, el borde de `FileUpload`
y `FileField` al apuntar o arrastrar, y la opción elegida del editor de temas
pasan de `primary` a `primary-subtle-foreground`. `primary` como trazo quedaba
en 2:1 sobre el fondo oscuro. `FileUpload` deja además de pintar `accent` al
apuntarlo: usa el velo de hover.

**El texto de estado deja de usar el relleno sólido.** `Text` con
`tone="success"`, `"warning"`, `"danger"` o `"info"`, la opción `danger` de
`DropdownMenu`, y los mensajes y el contraste del editor de temas pasan a
`-subtle-foreground`. Cada sólido como texto queda bajo 4.5:1 en uno de los dos
temas.

**La fila seleccionada de `Table` usa `accent`,** lo elegido, en vez de
`secondary`.

El peer de `elise-ui` en `elise-themes` sube a `>=0.59.0`: su hoja ya no trae
`--secondary`, que la fila seleccionada de `Table` usaba hasta la 0.58.

`elise-alerts` 0.4.5, `elise-forms` 0.3.11, `elise-tables` 0.10.6 y
`elise-toasts` 0.5.5 se republican para que JSR los publique contra `elise-ui`
0.59.0. No cambian.

## `@calumet/elise-editor` 0.3.0

### Cambia

**El texto del bloque «Destacado» pasa al color normal.** Las columnas
destacadas, que usa la plantilla «Llamado a la acción», siguen en el tinte de la
marca, pero su texto deja `accent-foreground` por `foreground`. El contorno del
bloque elegido y la barra para redimensionar el código pasan a
`primary-subtle-foreground`, que llega a 3:1 en oscuro. El peer de `elise-ui`
sube a `>=0.59.0`, que es la que trae `bg-primary-subtle`.

## `@calumet/elise-blocks` 0.7.6

### Corrige

**`SortableTree` deja `primary` como trazo.** El aviso pasa a
`destructive-subtle-foreground` y el borde del elemento arrastrado a
`primary-subtle-foreground`.

## `@calumet/elise-ui` 0.58.0

### Añade

**`tabular` en `Text`.** Da a todas las cifras el mismo ancho, para que una
columna de horas o de importes quede alineada. `Heading` la recibe por ser un
`Text`. Es una prop, como `balance`, para que el aspecto del texto se diga
siempre con props y no con clases.

**`variant="card"` en `DescriptionList`.** Mete la lista en la caja de `Card`, con
fondo en la columna de términos, para los datos clave de una ficha. Apilada, el
valor toma también ese fondo y se acerca a su término, así que cada par se lee
como un solo bloque. El valor por defecto, `flush`, es la lista de siempre.

### Corrige

**Los campos miden 16px con puntero táctil.** Safari en iOS amplía la página al
enfocar un campo de menos de 16px, y los de Elise medían 14px, o 13px en
`size="sm"`. Con `pointer: coarse` la letra sube a 16px con un interlineado fijo
de 20px, que no depende de la densidad, así que la caja no crece. `Textarea`,
que tiene varias líneas, toma el interlineado propio de esa letra, 24px, porque
no tiene un alto de una línea que guardar. Cubre `Input`, `Textarea`, `PasswordField`,
`DateField`, `TagInput`, `ColorPicker`, los campos compuestos (`SearchField`,
`NumberField` y `TimePicker`) y el campo de `Command`, que es también donde se
escribe en `Combobox` y en `CommandDialog`. También los desplegables de mes y año de `Calendar`
con `captionLayout="dropdown"`. Los disparadores de `Select`,
`Combobox` y `DatePicker` suben con ellos, porque miden lo mismo que un campo,
salvo `SelectTrigger` en `variant="toolbar"`, que conserva la letra de los
botones de la barra. El tracking también pasa al de 16px. Con ratón no cambia
nada.

`elise-alerts` 0.4.4, `elise-blocks` 0.7.5, `elise-forms` 0.3.10,
`elise-themes` 0.1.27 y `elise-toasts` 0.5.4 se republican para que JSR los
publique contra `elise-ui` 0.58.0. No cambian.

## `@calumet/elise-tables` 0.10.5

### Corrige

**El buscador de la franja de filtros de `DataTable` mide 16px con puntero
táctil,** como los campos de `elise-ui` 0.58.0.

## `@calumet/elise-editor` 0.2.6

### Corrige

**Los campos de texto enriquecido miden 16px con puntero táctil.** Al editar,
`Editor` con un esquema de mensaje, `TranslationField` y el bloque de código
suben a 16px, como los campos de `elise-ui` 0.58.0. El editor con esquema de
mensaje toma el interlineado de esa letra, 24px, porque tiene varias líneas. En
el bloque de código suben juntos el campo y el texto resaltado que va debajo. Lo
que se muestra sin editar no cambia.

## `@calumet/elise-ui` 0.57.0

### Añade

**`gapX` y `gapY` en `Grid` e `InlineStack`.** Una rejilla que separa filas
y columnas a distancias distintas no tenía cómo decirlo: `gap` pone el mismo
hueco en los dos ejes, y `gap-x-*` sobre la primitiva lo rechaza el contrato.
Cada uno pisa a `gap` en su eje, como `paddingX` y `paddingY` en `Box`.

**`smGap`, `mdGap` y `lgGap` en `Grid`, `BlockStack` e `InlineStack`.** El
hueco desde ese ancho, como `smColumns` en `Grid`. Vale para los dos ejes y
sobrescribe hacia arriba a `gap`, `gapX` y `gapY`. Para un solo eje desde un
ancho, `smGapX`, `mdGapX`, `lgGapX`, `smGapY`, `mdGapY` y `lgGapY` en `Grid`
e `InlineStack`.

Los tipos de esas props se publican como `GapAxes` y `GapBreakpoints`, desde
`@calumet/elise-ui/stack`.

**`smSize` y `lgSize` en `Text`,** junto a `mdSize`. `Heading` los recibe por
ser un `Text`.

`elise-alerts` 0.4.3, `elise-blocks` 0.7.4, `elise-editor` 0.2.5,
`elise-forms` 0.3.9, `elise-tables` 0.10.4, `elise-themes` 0.1.26 y
`elise-toasts` 0.5.3 se republican para que JSR los publique contra `elise-ui`
0.57.0. No cambian.

## `@calumet/elise-linter` 0.10.1

### Corrige

**`elise/prefer-primitives` y la dirección por ancho.** Con
`flex gap-2 max-md:flex-col` pedía `BlockStack`, que empieza en columna, y no
decía qué hacer con la clase de dirección. Ahora elige la pila por la dirección
de base y pide conservar la clase sobre ella: «Use `InlineStack` [...], and
keep `max-md:flex-col` on it as a class».

**`elise/prefer-primitives` ya no deja pasar un hueco fuera de la escala.**
`flex flex-col gap-0.5` no pedía nada, porque ninguna primitiva lo decía. Ahora
pide la pila y que el hueco suba al paso siguiente de la escala, como dice
[Maquetar y escribir texto](docs/reglas-ui.md#17-maquetar-y-escribir-texto).

**`no-restyle` lleva a las props de hueco.** Un `md:gap-6` sobre `BlockStack`,
`InlineStack` o `Grid` decía «use margin here or gap on the parent». Ahora
nombra las props de hueco de cada una (`gapX` y `gapY` solo en `InlineStack` y
`Grid`), y un relleno sobre ellas pide un `Box` alrededor.

Los mensajes nuevos remiten a `gapX`, `gapY` y a los huecos por ancho, que
piden `elise-ui` 0.57.0 o posterior.

Un hueco fuera de la escala, que antes callaba la regla, ahora avisa. Un sitio
que tenía `gap-1.5` o `gap-2.5` en un `<div>` recibe avisos nuevos.

## `@calumet/elise-ui` 0.56.0

### Quita

**`flush` en `TabsList`.** Desplazaba la fila para alinear el texto de la
primera pestaña con el título, pero el subrayado de la activa y la línea de base
cubren el relleno de la pestaña y arrancaban 16px antes que la columna. La
auditoría visual lo marca desde `elise-audit` 0.1.0, y ningún consumidor lo
usaba. Quien lo pase obtiene un error de tipos; basta con quitarlo, y la fila
arranca en el borde del contenido.

`elise-alerts` 0.4.2, `elise-blocks` 0.7.3, `elise-editor` 0.2.4,
`elise-forms` 0.3.8, `elise-tables` 0.10.3, `elise-themes` 0.1.25 y
`elise-toasts` 0.5.2 se republican para que JSR los publique contra `elise-ui`
0.56.0. No cambian.

## `@calumet/elise-audit` 0.1.2

### Corrige

**«paneles abiertos» vuelve a caber en su tiempo.** Con cada panel abierto la
sonda medía la página entera, así que cada chequeo nuevo se pagaba una vez por
disparador: en la vitrina la prueba pasó de 1,5 a 2,8 minutos, al borde de su
límite de 3. Ahora mide los paneles que flotan y la sección del disparador, que
es lo que abrir el panel pudo cambiar; el resto lo mide «página sin paneles».
En local, a 1280px, baja de 78 a 48 segundos con los mismos hallazgos.

## `@calumet/elise-audit` 0.1.1

### Corrige

**Una página que no carga falla la auditoría.** Con un 404 o un 500, la página
de error no tenía nada que medir y la auditoría salía en verde. Ahora falla con
el estado que respondió, después de seguir las redirecciones.

## `@calumet/elise-audit` 0.1.0

### Agrega

**La auditoría visual como paquete.** `elise-audit --url=<página>` corre la
sonda y las pruebas de `pnpm audit:visual` sobre una página de otro
repositorio, sin clonar Elise. `elise-audit install` descarga el Chromium. Solo
se publica en GitHub Packages.

**Chequeo de pestañas que sobresalen de su columna.** Con `flush`, el texto de
la primera pestaña queda alineado con el título, pero el subrayado de la activa
y la línea de base arrancan 16px antes. La auditoría lo marca, y la
documentación de `TabsList` deja de recomendar `flush` bajo un título.

## `@calumet/elise-ui` 0.55.0

### Agrega

**`EmptyState` con `gutter={false}`.** Su relleno lateral de 24px separa el
texto del borde de la tarjeta que lo contiene. Suelto en una página, ese
relleno se sumaba al del `Container`: a 360px el estado vacío arrancaba en 48px
y el resto de la página en 24px. Con `gutter={false}` no lleva relleno lateral,
igual que `Container`. Por defecto sigue en `true`, así que nada cambia.

`elise-alerts` 0.4.1, `elise-blocks` 0.7.2, `elise-editor` 0.2.3,
`elise-forms` 0.3.7, `elise-tables` 0.10.2, `elise-themes` 0.1.24 y
`elise-toasts` 0.5.1 se republican para que JSR los publique contra `elise-ui`
0.55.0. No cambian.

## `@calumet/elise-ui` 0.54.2

### Corrige

**La sangría de las secciones en el menú «más» de `NavigationMenu` es un margen.**
Era un `ps-3` que se sumaba al relleno del panel. Se dibuja igual; lo que cambia
es que ahora lo que corre a propósito no pasa por relleno.

## `@calumet/elise-ui` 0.54.1

### Corrige

**El quitar de una ficha dentro del MultiSelect ya no es un control anidado.**
Era un `span` con `role="button"` y `tabIndex={-1}` dentro del `button`
disparador: un lector de pantalla no anuncia ese rol, porque lo que va dentro
de un botón es presentacional, y el `tabIndex` lo volvía enfocable dentro de
otro control. `removeAs="span"` queda como dibujo con su click, con
`aria-hidden`. Con teclado se quita desmarcando la opción en la lista.

**El contenido de un `Accordion` `flush` ya no lleva relleno lateral.** No
tiene fondo propio, así que su `px-4` se sumaba al del contenedor: a 360px el
contenido arrancaba en 40px mientras el resto de la página arrancaba en 24px.
La franja del disparador conserva su relleno, que separa el rótulo del borde de
la franja.

**`CommandGroup` ya no suma su relleno lateral al de `CommandList`.** Pasa de
`p-1` a `py-1`, así que las opciones de un grupo quedan a 4px del borde del
panel, como las que no van en grupo. El rótulo del grupo pasa de `px-2` a
`px-3`, el relleno de las opciones, y su texto arranca donde arranca el de
ellas; antes quedaba 4px a la izquierda. `CommandDialog` deja el `px-2` de sus
grupos y el de sus opciones, que no tenía efecto.

## `@calumet/elise-blocks` 0.7.1

### Corrige

**Cada fila de `SortableTree` declara su profundidad en `data-level`.** Su
sangría es un relleno a propósito, y el atributo lo dice.

## `@calumet/elise-themes` 0.1.23

### Corrige

**El editor de temas pierde dos rellenos laterales sueltos.** El rótulo de cada
grupo y el «cambiar» de cada decisión sumaban 4px al relleno de su contenedor.

## `@calumet/elise-editor` 0.2.2

### Corrige

**El espacio donde se parte una línea ya no cuelga fuera del párrafo.** El
editor pasa de `white-space: pre-wrap` a `break-spaces`, que lleva ese espacio
a la línea siguiente. Con `pre-wrap` se salía 1.6px de la caja.

## `@calumet/elise-linter` 0.10.0

### Rompe

**`react` carga un plugin propio, `plugin.js`.** Una configuración que tome
`react.rules` sin `react.jsPlugins` no encuentra el plugin `elise`.

**`elise/form-method` en `react`, como error.** Todo `<form>` lleva `method`.
Sin él, un envío anterior a la hidratación sale por GET con los campos en la
URL. Al actualizar, un formulario sin `method` rompe el lint.

**Contratos más estrictos.** `Button` no acepta `flex-none`, `shrink-0` ni
`whitespace-*`, que ya trae. `TabsList` no acepta `flex`, `grid`, `grid-*`, `w-*` ni
`*:flex-*`:
va `fill`. `Box`, `Section`, `PopoverContent` y `TabsContent` no aceptan
`p-*`: va su propiedad `padding`. Los mensajes remiten a `fill` y a
`padding`, que piden `elise-ui` 0.54.0 o posterior.

### Añade

**`elise/prefer-primitives` en `designSystem()`, como aviso.** Un `div`, `span`,
`p`, `li`, lista o título con clases de maquetación o de texto pide `BlockStack`, `InlineStack`,
`Grid`, `Text`, `Heading` o `List`.

## `@calumet/elise-editor` 0.2.1

### Corrige

**Los formularios de enlace, imagen, archivo y vídeo llevan `method="post"`.**
No cambia su envío, que pasa por `onSubmit`; los deja dentro de
`elise/form-method`.

## `@calumet/elise-ui` 0.54.0

### Añade

**`TabsList` admite `fill`.** La fila ocupa todo el ancho y cada pestaña
crece por igual, como los días de una semana en un teléfono. Antes no había
forma de repartir el ancho, porque `TabsTrigger` no admite clases.

**`TabsContent` admite `padding="none"`,** como `PopoverContent`. Su
relleno de 16 px corría el contenido respecto al título y la fila de pestañas
que tiene encima.

## `@calumet/elise-ui` 0.53.1

### Corrige

**La barra de `filters` de `Table` ya no se vuelve inerte mientras carga.** Un
buscador con `onValueCommit` lanza la consulta mientras se escribe, e `inert` le
quitaba el foco: lo que se tecleaba después se perdía. Las filas y la paginación
siguen inertes, y `aria-busy` pasa del marco a la zona de las filas.

## `@calumet/elise-tables` 0.10.1

### Corrige

**`exportToCSV` escapa los encabezados.** Solo escapaba los valores: un
encabezado con coma, comillas o salto de línea partía la primera fila o hacía que
un lector de CSV la rechazara. Ahora los dos se escapan igual, y el retorno de
carro también cuenta.

## `@calumet/elise-ui` 0.53.0

### Añade

**Los textos en inglés vienen con el paquete.** Cada componente elige su texto
por el idioma base del activo, en español o en inglés, como React Aria. Una app
ya no copia los rótulos de Elise en su catálogo; si define una clave, la suya
manda. Sin Provider sale el español, como antes.

**`onValueCommit` y `commitDelay` en `SearchField`.** Avisan de la búsqueda que
toca hacer, sin espacios en los extremos: 300ms después de la última tecla, o al
instante con Intro o al vaciar el campo. No repiten el texto que ya avisaron, y
un valor que llega de fuera, como al quitar los filtros, cuenta como la búsqueda
vigente. Es lo que necesita una tabla que consulta al servidor, que hasta ahora
montaba su formulario y solo buscaba con Intro o al vaciar del todo.

```tsx
<SearchField label="Buscar" value={escrito} onValueChange={setEscrito} onValueCommit={buscar} />
```

**`fold`.** Pliega un texto para buscar en él, sin tildes ni mayúsculas. Se
exporta junto a `SearchField`; `ChecklistPicker` ya la usaba por dentro.

**`href` en los pasos de `Pagination`.** `PaginationPrevious`, `PaginationNext`,
`PaginationFirst` y `PaginationLast` pasan a ser enlaces cuando lo llevan, para
la paginación en la que cada página tiene su dirección. Con `disabled` siguen
siendo un botón apagado.

**`flush` en `TabsList`.** Alinea el texto de la primera pestaña con el
contenido de alrededor, desplazando la fila lo mismo que el relleno de la
pestaña en cada variante. Quien lo compensaba con un margen negativo puede
quitarlo.

**`drawerOpen` y `onDrawerOpenChange` en `NavigationMenu`.** Dan el estado del
cajón de móvil a la app, que hasta ahora tenía que leer el `data-state` interno
para cambiar la cabecera con él.

**`padding` en `PopoverContent`.** Con `"none"` quita el relleno del panel, para
meter un `Command` sin anularlo con `p-0`. `ComboboxContent`, `DatePicker` y
`DateField` pasan a usarlo.

**`width` en `SelectTrigger` y `ComboboxTrigger`.** Con `"auto"` quedan al ancho
de lo que llevan, para una barra de filtros. El ancho fijo de un
`ComboboxTrigger` ya no necesita una caja alrededor.

**`4xl`, `5xl` y `6xl` y `mdSize` en `Text` y `Heading`.** Los tamaños de
portada entran en la escala con su interlineado y su espaciado entre letras, y
`mdSize` cambia el tamaño desde `md`. Un titular que crece con el ancho ya no
pisa las clases de `Heading`.

**`4xl`, `5xl` y `6xl` y `mdSize` en `Text` y `Heading`.** Los tamaños de
portada entran en la escala con su interlineado y su espaciado entre letras, y
`mdSize` cambia el tamaño desde `md`. Un titular que crece con el ancho ya no
pisa las clases de `Heading`.

**`weight` en `Link`.** El grueso del texto, con los valores de `Text`. Sin él
hereda el de alrededor. El nombre de una fila de tabla lleva `weight="medium"`.

### Cambia

**`AppShellSaveBar` va en la pantalla.** Se escribe junto al formulario y la
cabecera la pinta en el sitio del buscador mientras `dirty`, como el
`ContextualSaveBar` de Polaris. Antes iba dentro de `AppShellHeader`, y la app
tenía que subir el estado del formulario hasta la cabecera. Quien la tenga ahí
la mueve a la pantalla y deja el `AppShellHeaderSearch` sin condición.

### Corrige

**`Button` no encoge dentro de una fila flex.** Llevaba `whitespace-nowrap` y
`overflow-hidden`, pero la fila lo comprimía igual y el recorte cortaba el
rótulo. Quien lo ponía con `flex-none` ya puede quitarlo; quien quiera que ceda
le pone `shrink`.

**`FileField` sin voseo.** El rótulo al arrastrar decía «Soltá para subirlo»;
ahora dice «Suelta para subirlo», como el resto de los textos.

**El foco vuelve al menú al cerrar una confirmación.** Un `AlertDialog`,
`Dialog` o `Sheet` abierto desde un ítem de menú dejaba el foco en el `<body>`
al cerrarse con el ratón, porque el ítem ya no existía. Ahora va al último
elemento enfocado que sigue en la página, el botón del menú, como en Headless UI
y Base UI. Las refs con `onCloseAutoFocus` que hacían esto a mano ya sobran.

`elise-themes` sube un parche para seguir a esta versión en JSR.

## `@calumet/elise-tables` 0.10.0

### Cambia

**Los textos salen en español por defecto, y en inglés con un idioma `en`.**
Antes salían en inglés sin catálogo. Una app en inglés sin `I18nProvider` ve
ahora el español; con el Provider en `en-US`, el inglés de siempre.

## `@calumet/elise-alerts` 0.4.0 y `@calumet/elise-toasts` 0.5.0

### Añade

**Los textos en inglés vienen con el paquete**, elegidos por el idioma activo.

## `@calumet/elise-editor` 0.2.0

### Cambia

**Los textos salen en español por defecto, y en inglés con un idioma `en`.**
Una app en español ya no traduce el namespace `editor` en su catálogo. Una en
inglés sin `I18nProvider` ve ahora el español.

## `@calumet/elise-blocks` 0.7.0

### Añade

**Los textos en inglés vienen con el paquete**, elegidos por el idioma activo.

### Cambia

**`ChecklistPicker` usa la `fold` de `elise-ui`.** El peer de `elise-ui` pasa a
`>=0.53.0`.

## `@calumet/elise-ui` 0.52.0

### Cambia

**`SaveBar` flota por sí misma.** Fuera del marco queda abajo y centrada, sobre
la superficie invertida y con sombra, así que aparecer no desplaza la pantalla
y sigue a la vista al bajar. Lleva botones `md` y, en estrecho, dos filas para
que el rótulo no se recorte. Quien la envolvía en un `fixed` propio ya puede
quitarlo. `AppShellSaveBar` no cambia.

### Corrige

**El icono de `SaveBar` se ve sobre una página clara.** Heredaba el color de la
página en vez del de la barra.

`elise-toasts`, `elise-alerts`, `elise-tables` y `elise-themes` suben un parche
para seguir a esta versión en JSR.

## `@calumet/elise-blocks` 0.6.0

### Añade

**`max` en `ChecklistPicker` y `ChecklistDialog`.** Limita cuántas opciones se
marcan. Al llegar al tope, las que quedan sin marcar se apagan y la cabecera
cuenta las marcadas, así que el límite se ve mientras se elige y no al aplicar.
El texto del contador es `checklistPickerCount`.

```tsx
<ChecklistDialog max={5} options={paginas} filters={secciones} … />
```

## `@calumet/elise-ui` 0.51.0

### Añade

**`variant`, `size` y `end` en `CommandInput`.** El campo ya no tiene que ser
la fila de arriba de un panel: con `variant="field"` es una caja de campo, de la
escala de `Input`, para un buscador cuyos resultados caen debajo, y con
`variant="bare"` no pinta nada y hereda la letra, para una caja que dibuja la
app. `end` pone un botón al final de la fila o de la caja. Antes había que quitarle
el borde y el relleno por fuera, y el linter lo marcaba.

```tsx
<CommandInput variant="field" size="xl" end={<Button>Buscar</Button>} />
```

`elise-toasts`, `elise-alerts`, `elise-tables` y `elise-themes` suben un parche
para seguir a esta versión en JSR.

## `@calumet/elise-ui` 0.50.0

### Añade

**`underline="hover"` y `tone="muted"` en `Link`.** El enlace de una lista
donde todo es enlace ya tiene pieza: va sin subrayar hasta apuntarlo, y en el
tono que toque. `muted` es el apagado de su superficie y pasa al principal al
apuntarlo; `neutral` conserva el color del texto, para el nombre de una fila.
Antes cada uno escribía las clases en un `<a>`, y casi siempre se quedaba sin
anillo de foco.

```tsx
<Link href="/escuelas/sistemas" tone="muted" underline="hover">
  Ingeniería de Sistemas
</Link>
```

**`MENU_PANEL`, `MENU_ITEM` y `POPOVER_PANEL`.** El aspecto del panel y de la
opción de menú, desde `@calumet/elise-ui/dropdown-menu`, y el del panel de
`Popover`, desde `@calumet/elise-ui/popover`. Son para un menú o un panel que
no abre Radix, como los que flotan junto al cursor de un editor. La opción se
resalta con `data-highlighted`.

`elise-alerts`, `elise-tables` y `elise-themes` suben un parche para seguir a
esta versión en JSR.

## `@calumet/elise-toasts` 0.4.31

### Corrige

**La acción del aviso es un enlace.** Era un `Button` al que se le tapaban el
fondo y el relleno desde fuera; ahora es un `Link` que se subraya al apuntarlo,
con el mismo alto de 32px.

## `@calumet/elise-editor` 0.1.2

### Corrige

**Los enlaces del contenido son `Link`.** El de un enlace en el texto y el de un
archivo adjunto tenían las clases de `Link` copiadas; el del adjunto, además,
sin anillo de foco. Ahora siguen a `Link`.

**Los menús usan las piezas de elise-ui.** El menú de insertar bloques y los
paneles de la barra toman `MENU_PANEL`, `MENU_ITEM` y `POPOVER_PANEL` en vez de
copiarlos. La lista de cambios del código pasa a `DropdownMenu`, con su teclado,
y la lista de traducciones a `Clickable`.

## `@calumet/elise-linter` 0.9.4

### Corrige

**`Link` acepta tipografía.** Es texto, como `Text` y `Heading`, así que un
`font-medium` en el nombre de una fila ya no se reporta.

## `@calumet/elise-themes` 0.1.18

### Corrige

**Un color propio ya no oscurece los fondos suaves.** El acento de la marca y
los fondos suaves de los estados se mezclaban con el papel, así que con
cualquier color distinto del de la hoja salían diez puntos más oscuros que
ella, y con una marca oscura y poco saturada el acento quedaba gris. Ahora
toman la luminosidad de la hoja y el tono del color elegido, con su croma en
proporción, y sus tintas igual. En oscuro, el enlace, el anillo y la tinta de
los rellenos parten también de la hoja y solo suben si les falta contraste.
Con el color de la hoja, todo queda como en la hoja.

## `@calumet/elise-ui` 0.49.0

### Añade

**`scrimSide` en `Box`.** Con `background="scrim"`, lleva el velo al lado donde
va el texto: `bottom`, que sigue siendo el de siempre, `top`, `start` o `end`.
Es el mismo velo con el mismo par de texto, para un banner con el texto al
costado de la foto.

**`size="lg"` en `EmptyState` y `tone="accent"` en `EmptyStateMedia`.** `lg` es
para una pantalla entera vacía: el título sube a 20px y el icono a 24px.
`accent` pinta la media con el acento del tema, que con un color de marca es su
tinte.

**`NavigationMenuArea`.** Marca el sitio contra el que la fila cuenta lo que
cabe, para meter `NavigationMenuList` en una caja de la aplicación, como un
riel que se ciñe a las secciones. Sin ella la fila mide contra su padre, como
hasta ahora.

`elise-toasts`, `elise-alerts`, `elise-tables` y `elise-themes` suben un parche
para seguir a esta versión en JSR.

## `@calumet/elise-ui` 0.48.0

### Añade

**`variant="inverted"` en `Button`.** El `solid` al revés: fondo claro y rótulo
en el primario, con el mismo relieve. Es para un llamado a la acción sobre una
superficie oscura o del primario, como el degradado de una portada. No admite
`tone`.

`elise-toasts`, `elise-alerts`, `elise-tables` y `elise-themes` suben un parche
para seguir a esta versión en JSR.

## `@calumet/elise-ui` 0.47.0

### Añade

**`align="top"` en `DialogContent`.** Deja el panel a una distancia fija del
borde de arriba, para un diálogo cuyo contenido crece o encoge mientras está
abierto. Por defecto sigue centrado.

### Corrige

**`MultiComboboxField` ya no ensancha el contenedor.** Dentro de un
`DialogBody` sacaba un scroll horizontal en cuanto las fichas no cabían. El
campo, y también `ComboboxField`, encoge en una fila flex. Si sobra sitio para
media ficha, la siguiente entra truncada en vez de dejar el hueco, y el «+N»
siempre queda a la vista.

`elise-toasts`, `elise-alerts`, `elise-tables` y `elise-themes` suben un parche
para seguir a esta versión en JSR.

## `@calumet/elise-editor` 0.1.1

### Corrige

**El compositor de mensajes, vacío.** El texto de ejemplo sale a la altura del
cursor y ya no abre un scroll horizontal. Activar el código en una línea vacía
la deja en una sola línea, y un `min-h-*` en `Editor.Content` vale también con
el editor vacío.

**`Editor.FormatRow`.** La fila de iconos del compositor, para armarlo sin su
caja, por ejemplo dentro de una tarjeta.

## `@calumet/elise-themes` 0.1.14

### Corrige

**Las miniaturas de las decisiones siguen el tema que se edita.** Las opciones
de `DecisionControl` se dibujaban con la hoja clara donde la opción no escribía
una variable, así que sobre un papel oscuro el menú lateral, las líneas y el
resto se veían claros. Ahora cada miniatura lleva el tema que deja la opción
aplicada sobre `value`, con la hoja del lado del papel por debajo. Lo mismo vale
para las fichas de color y para el aviso de legibilidad de `ThemeTokenEditor`.
Sobre un papel claro se ven igual que antes.

## `@calumet/elise-themes` 0.1.13

### Corrige

**Un papel oscuro da el tema oscuro de Elise.** La decisión `paper` solo
reescribía las superficies y la tinta, así que con un fondo oscuro 47 variables
se quedaban con el valor de la hoja clara: bordes, estados, sombras, menú
lateral, primario, enlaces, gráficas y los estados de color. El enlace de la
marca por defecto quedaba en 1.71:1. Ahora el papel pone debajo la hoja de su
lado, la clara o la oscura, movida lo que el fondo se aparta del de esa hoja. Con
el fondo de `darkTheme` el resultado es `darkTheme`, variable por variable, y
con el de la hoja clara no escribe nada.

**Sobre papel oscuro, los estados de un color propio aclaran.** La marca y los
colores de aviso calculan `-hover` y `-active` hacia más claro, con los mismos
pasos que la hoja oscura, y las gráficas toman la luminosidad de la hoja de su
lado. La marca escribe además `--accent` y `--accent-foreground`, que antes
escribía el papel.

**«Strong» en `depth` sigue al papel.** Sobre un papel oscuro, las sombras
fuertes usan la tinta de la hoja oscura, y cada nivel guarda con la sombra
oscura la proporción que tiene con la clara. Antes quedaban con la tinta clara.

**Los bordes sin tocar se leen como «Normal».** `read` de `borders` daba
«Faint» porque ninguna opción escribe lo mismo que la hoja, y el editor marcaba
la opción equivocada.

**`isChanged` ya no cuenta lo que pone el papel.** Con un papel oscuro, la marca
o el menú lateral sin tocar siguen sin estar cambiados.

## `@calumet/elise-themes` 0.1.12

### Corrige

**El color de marca se lee sobre un papel oscuro.** La decisión `brand` derivaba
el enlace oscureciendo siempre, así que sobre un papel oscuro quedaba ilegible:
un `#7b1fa2` daba 1.41:1. Ahora se deriva contra el papel del tema y, si es
oscuro, el enlace se aclara hasta 4.5:1 y el anillo de foco hasta 3:1. Cambiar o
quitar el papel vuelve a derivar la marca ya elegida, en el orden que sea. Sobre
papel claro sale lo mismo que antes.

**Una decisión propia puede declarar una variable propia.** `writes`, `preview` y
`ramp` aceptan cualquier nombre con forma `--…`, como `EliseTheme`, sin perder el
autocompletado de las de Elise. Antes solo admitían las 110 de la hoja y había
que forzar el tipo. Si el tema no trae la variable, la muestra del editor usa la
de la app con `var()`.

**El README** ya no dice que el paquete no necesita React, y documenta
`ThemeProvider` y `useTheme`, con cómo servir la marca en claro y en oscuro.

## `@calumet/elise-linter` 0.9.3

### Corrige

**`no-raw-colors` reconoce la paleta de Elise instalada como paquete.** Con un
bloque `@theme` propio en la hoja del proyecto, la regla daba por no declarado
cada `text-foreground` o `border-border`, porque `@shadcn/lint` descartaba los
tokens de las hojas bajo `node_modules`. `designSystem()` declara ahora
`themeImports` para las hojas de `@calumet/elise-*`, importadas por subpath o por
ruta relativa. El peer `@shadcn/lint` pasa a `>=0.2.3`, la primera versión que
lo admite. Quien apuntó su `components.json` a la hoja de Elise o añadió sus
tokens a `allow` para rodearlo ya puede quitarlo.

## `@calumet/elise-blocks` 0.5.0

### Añade

**`ChecklistPickerOption.includedBy` en `ChecklistPicker`, `ChecklistDialog` y
`ChecklistTable`.** Una opción dice qué otras la incluyen (por ejemplo, un
permiso incluido en otro). Mientras alguna esté marcada, la incluida sale marcada,
sin editar y con la nota «Incluido en «…»» (texto `checklistIncludedIn` del
namespace `ui`); al desmarcar la que la incluye vuelve a su propio estado. Lo
incluido no se escribe en la selección, así que `onApply` solo entrega lo marcado
por sí mismo. En `ChecklistTable` la fila sale con la nota y sin retirar.
`includedBy` lleva todas las que la incluyen, directas e indirectas, porque no
se recorren cadenas: si «Administrar» incluye «Editar» y «Editar» incluye «Ver»,
el de «Ver» es `["Administrar", "Editar"]`.

## `@calumet/elise-blocks` 0.4.0

### Añade

**`ChecklistField`: los `locked` en tono informativo y con `lockedHint`.** Los
elegidos `locked` salían en gris, igual que los demás, y la nota «las de color…»
no tenía a qué referirse. Ahora son un `Badge` `info` (azul) y
`ChecklistFieldItem.lockedHint` pone el título emergente que explica por qué no
se quitan. Sin `lockedHint` no hay título.

## `@calumet/elise-blocks` 0.3.0

### Añade

**`ChecklistField` con `title`: la sección entera, como `ChecklistTable`.** Con
`title` pinta su tarjeta con el rótulo a la izquierda y el botón de editar a la
derecha, en la cabecera, y las fichas debajo. `description` sale bajo el título
y `note`, en gris bajo las fichas, por ejemplo para decir por qué las `locked`
no se quitan. Sin `title` sigue siendo el campo en línea de la 0.2.1 (fichas y
botón en la misma fila), para usarlo dentro de otra sección o de un formulario;
`note` también vale ahí. Todo lo anterior sigue igual.

## `@calumet/elise-blocks` 0.2.1

### Corrige

`ChecklistPicker` y `ChecklistDialog` ya no pintan la pestaña «Todas» sola cuando `filters` está vacío.

## `@calumet/elise-editor` 0.1.0

Paquete nuevo: editor de texto y de bloques sobre Plate.

### Añade

**El núcleo sin interfaz.** `EditorDocument` con ids estables, `messageSchema` y
`documentSchema`, `Editor.Root` y `Editor.Content`, y los comandos que usará la
interfaz (`useEditorCommands`). El esquema decide qué se inserta, qué acepta el
pegado y qué HTML sale.

**`@calumet/elise-editor/render`**, con `EditorContent`, `toHtml` y `fromHtml`.
No importa el runtime de edición y el viaje de ida y vuelta es estable.

**La interfaz.** `Editor` compone la caja de mensaje o la hoja de documento
según el esquema. `Editor.Toolbar` es la barra flotante sobre la selección,
`Editor.Content` trae el menú `/`, el botón `+` y los diálogos de enlace, imagen
y video. Los bloques se ven igual editando y leyendo, con los tokens de Elise.

**El editor de páginas.** `pageSchema`, con bloques de texto, columnas (de 1 a 4, un solo nivel), espacio, botón, galería y archivo. `onUploadFile` es la prop nueva para subir archivos. Un bloque de texto (`text`) reúne párrafos y listas con su fila de formato a la vista, como el editor de mensajes; en la estructura y al arrastrar es una sola fila. Título, subtítulo y cita siguen siendo bloques propios. `messageSchema` y `documentSchema` no cambian. La imagen se elige con `ImageUpload` y el esquema es el `SortableTree` de `@calumet/elise-blocks`, que entra como peer nuevo (`>=0.2.0 <1.0.0`, con su `tailwind.css` en la hoja de la aplicación); el peer `@calumet/elise-ui` pasa a `>=0.45.0`, el mismo que pide `elise-blocks`.

**Ajustes por bloque.** Cada tipo declara sus ajustes (`select`, `toggle`, `number`, `text`, `url`, `video`, `images`). `useSelectedBlock` los entrega listos para pintar y `useBlockCommands` selecciona, cambia, duplica, elimina y mueve bloques.

**Esquema de la página.** `useOutline` devuelve el documento como árbol. El arrastre en la página usa `@dnd-kit/core`: cada bloque lleva un asa y las columnas rechazan anidarse.

**La interfaz del editor de páginas.** `Editor.Outline` es la estructura en un `SortableTree`, que reordena con el puntero y con el teclado, deja las columnas fijas en su bloque y no anida unas columnas dentro de otras, `Editor.BlockPanel` el panel del bloque elegido, con sus ajustes, `Editor.PreviewButton` y `useEditorPreview` la vista previa de solo lectura con la salida del render (Escape vuelve a editar con la selección que había), y `device`/`setDevice` en `useEditorPreview` la vista de escritorio o de móvil, que con `"mobile"` apila las columnas; con `"desktop"` se apilan por debajo de 20rem de área y `Editor.Catalog` el catálogo de bloques y plantillas con buscador. El bloque apuntado o elegido muestra al margen el asa y, debajo, el `+`, y el elegido su contorno con el tipo. Al arrastrar, el bloque mismo se mueve dentro de la página bajo el puntero, también entre columnas y con su tamaño de siempre, los de alrededor se apartan para abrirle sitio, y al soltar se asienta en su lugar con el ancho de su destino o vuelve al suyo con Escape o fuera de la página. Lo recién insertado queda elegido. Las columnas se eligen pulsando su hueco, y con ellas elegidas un clic en un bloque de dentro elige ese bloque. Elegidas o apuntadas en su hueco, el asa del margen es la de las columnas, y arrastra el bloque entero. Las tablas tienen un menú por fila y por columna, a la vista al apuntarlas o con el cursor en una celda, y guardan fila y columna de encabezado y la alineación de cada columna (`scope` y `data-align` en el HTML). `useBlockCommands` suma `deselect`. Todo arrastre tiene su alternativa con teclado en el panel: subir, bajar y mover a una columna o fuera de ella. El menú `/` funciona también dentro de una columna, y elegir Archivo en él abre su diálogo.

**Plantillas** (texto con imagen, equipo, preguntas, llamada a la acción) que se insertan como bloques ordinarios, con su primer título elegido y un dibujo de cada una en el catálogo, y `insertFile`, `uploadImage` e `insertTemplate` en `useEditorCommands`.

**Sin imágenes `data:`.** Imagen, galería y cualquier `src` aceptan solo direcciones http(s) o relativas, al pegar, en `fromHtml` y en el modo código, que avisa de las que va a quitar. Una imagen pegada o soltada se sube con `onUploadImage`; sin él no se inserta. Las imágenes de HTML pegado sin una dirección válida quedan como bloques vacíos con su texto alternativo, y un aviso dice cuántas faltan.

**Traducciones y modo código.** `useEditorMode` con los modos visual, código y traducciones. `Editor.Translations` traduce los textos y atributos de la página a los idiomas de la prop `locales` de `Editor.Root` o, sin ella, a los del `I18nProvider`, conservando el formato en línea, y `Editor.TranslationsButton` cuenta los idiomas pendientes. `translatedFrom` en el documento marca las traducciones cuyo original cambió, y las de un bloque borrado se van con él. `Editor.Code` y `Editor.ModeSwitch` editan el HTML de la página junto a su resultado, con el título como lo ve quien la visita y un divisor que se arrastra o se mueve con el teclado, avisan de lo que se perderá y lo aplican como un solo cambio.

**Render.** `EditorContent`, `toHtml` y `fromHtml` cubren los bloques nuevos. El diseño de las columnas sale de atributos `data-*` documentados en el README, para que sobreviva a un sanitizador que quite las clases, y se apilan en pantallas angostas.

## `@calumet/elise-ui` 0.46.0 y `@calumet/elise-themes` 0.1.11

### Cambia

**El `ToolbarButton` activo lleva el tinte de acento y no el relleno de
primario.** Fondo `--accent` y glifo `--accent-foreground`, el mismo par de
`Text tone="primary"`. En una barra de formato la negrita sigue encendida
mientras el cursor esté sobre texto en negrita, y un cuadro sólido del color de
marca se leía como la acción principal de la pantalla.

### Añade

**`--inverse-accent` y `--inverse-accent-foreground`**, que la franja invertida
pone en lugar de `--accent` y `--accent-foreground`. Sin ellos, lo elegido
dentro de una barra oscura tomaba el azul claro pensado para la página blanca.
En `elise-themes` los recalcula la decisión de marca, igual que el resto de lo
que sale de ella.

### Corrige

**`heading`, `file-field`, `save-bar` y `value-field` en JSR.** Estaban en las
exportaciones de npm pero no en las de `deno.json`, así que un paquete de JSR
que los importaba los resolvía contra `dist` y no se podía publicar.

## `@calumet/elise-themes` 0.1.10

### Corrige

**Cambiar un color de alerta en el editor cambia también el fondo y el texto
del badge y del alert, no solo el punto.** Los tonos suaves de cada estado los
escribía solo el color de la página, así que sin tocarlo se quedaban en los de
la hoja. Ahora los escribe también cada color de alerta, y resetear uno de los
dos no borra lo que el otro sigue usando. La ficha de cada alerta en el editor
se pinta con esas mismas variables, así que también cambia entera.

## `@calumet/elise-ui` 0.45.0, `@calumet/elise-blocks` 0.2.0 y `@calumet/elise-i18n` 0.4.1

### Corrige

**Una `Table` con `bare` alinea su texto con la cabecera de la tarjeta.** La
cabecera arranca a 16px y la tabla arrancaba a 12px, así que el título y la
primera columna no coincidían. Con `bare` la tabla toma los 16px de la tarjeta:
celdas, filtros y, en modo lista, filas, pie y leyenda. La tabla suelta sigue
en 12px. Una `bare` a la que se le vuelve a poner borde con `frameClassName`
también pasa a 16px dentro de él.

**`elise-blocks` trae su hoja de Tailwind, y las clases que solo usan los
bloques ya se generan.** Hasta ahora ninguna hoja leía el código de los
bloques, así que una clase que no usara también `elise-ui` no existía: al
arrastrar en `SortableTree` faltaba el cursor `grabbing`. Con Tailwind, la app
suma una línea junto a la de `elise-ui`:

```css
@import "@calumet/elise-blocks/tailwind.css";
```

El `styles.css` ya compilado de `elise-ui` incluye los bloques, así que sin
Tailwind no hay que cambiar nada.

### Añade

**`listSlot="action"` en `TableHead`, para la columna de botones de la fila.**
En modo lista va al final de la fila, a la derecha y centrada en vertical con
el resto, sin rótulo. Antes lo único disponible era `inline`, que la pegaba al
nombre. En modo tabla no cambia nada.

**`ChecklistPicker` con `layout="groups"`, para cuando los filtros no caben en
una fila.** En lugar de pestañas, todas las opciones bajo un encabezado por
filtro, en el orden de `filters`, que queda fijo arriba al desplazar. La
búsqueda mira también el nombre del grupo, y el grupo que se queda sin opciones
no se pinta. Sin `layout`, todo sigue igual.

**`ChecklistDialog`, en `@calumet/elise-blocks/checklist-dialog`: `ChecklistPicker`
dentro de un diálogo con Aplicar y Cancelar.** Lleva el borrador por dentro:
cada apertura parte de `selected`, cancelar lo descarta y `onApply` recibe el
conjunto entero. Ya no hace falta remontar el diálogo con un `key` por apertura.

**`ChecklistField`, en `@calumet/elise-blocks/checklist-field`: lo elegido,
fuera del diálogo.** Los elegidos van como `Chip` con su quitar, los `locked`
como `Badge`, `empty` cuando no hay ninguno y un botón que llama a `onEdit`,
que normalmente abre un `ChecklistDialog`.

**`ChecklistTable`, en `@calumet/elise-blocks/checklist-table`: lo elegido como
tabla, para cuando no cabe en fichas.** Recibe las mismas `options` y `filters`
que el picker y pinta la tarjeta entera: título, descripción y botón de editar
en la cabecera, una fila por opción con su grupo y «Retirar», paginada de 10
en 10. Sin nada aplicado, un vacío con el botón de editar.

### Cambia

**`useTranslation` sin `I18nProvider` sustituye los marcadores con
`interpolate`, la misma función que usa el Provider.** El resultado no cambia.

`elise-blocks` pide ahora `elise-ui` 0.45.0 o superior, por `listSlot="action"`.

`elise-alerts` 0.3.26, `elise-forms` 0.3.6, `elise-tables` 0.9.7,
`elise-themes` 0.1.9 y `elise-toasts` 0.4.27 se republican para que JSR los
publique contra `elise-ui` 0.45.0. No cambian.

## `@calumet/elise-blocks` 0.1.1 y `@calumet/elise-ui` 0.44.1

### Corrige

**Plegar o desplegar una rama de `SortableTree` ya no deja filas fuera de su
contenedor.** La tarjeta encogía al instante y las filas de debajo se deslizaban
desde su posición vieja, con el texto fuera del borde. Ahora la rama y lo que
hay debajo encogen juntos. Arrastrar no cambia: al levantar una rama, sus hijas
se ocultan al instante.

### Cambia

**`Tree` anima el plegado de una rama, como `SortableTree`.** La altura
transiciona con `--duration-fast`, y con `prefers-reduced-motion` es instantáneo.
Las ramas cerradas siguen montadas, pero `inert`: ni se tabulan ni las lee un
lector de pantalla.

## `@calumet/elise-blocks` 0.1.0 y `@calumet/elise-ui` 0.44.0

### Añade

**`@calumet/elise-blocks`, el paquete de bloques compuestos.** Piezas que
arman una tarea reutilizable sobre los primitivos de `elise-ui`, sin conocer
el dominio de ninguna app. El criterio de qué va aquí y qué se queda en
`elise-ui` o en la app está en `docs/bloques.md`.

**`ChecklistPicker`, en `@calumet/elise-blocks/checklist-picker`: elegir con
casillas entre muchas opciones, filtradas por pestañas y por nombre.** Va
dentro de un `Dialog` o un `Sheet`: buscador y pestañas en cápsula fijos, y
solo las casillas desplazan. La búsqueda ignora mayúsculas y tildes y ordena
con `Intl.Collator(locale)`. `selected` y `onToggle` son de quien lo usa.

### Rompe

**`SortableTree` sale de `@calumet/elise-ui/sortable` y pasa a
`@calumet/elise-blocks/sortable-tree`, sin re-export en `elise-ui`.** Es un bloque
(el árbol entero con su re-anidado, anuncios y teclado ya armados), no un
primitivo. La API no cambia; solo el import. `SortableList` y sus partes se
quedan en `elise-ui`: se componen y entran en una tabla con `asChild`.

`elise-alerts` 0.3.25, `elise-forms` 0.3.5, `elise-tables` 0.9.6,
`elise-themes` 0.1.8 y `elise-toasts` 0.4.26 se republican para que JSR los
publique contra `elise-ui` 0.44.0. No cambian.

## `@calumet/elise-ui` 0.43.3

### Corrige

**La opción elegida de `DropdownMenuRadioItem` y `ContextMenuRadioItem` vuelve a
mostrar su punto.** El punto era un `span` en línea, y un elemento en línea y
vacío no toma alto ni ancho, así que medía 0x0. Ahora es un bloque de 8 px.
`MenubarRadioItem` y `SelectItem` no estaban afectados.

## `@calumet/elise-ui` 0.43.2

### Corrige

**Una pantalla dentro de `AppShellMain` ya no suma dos rellenos horizontales.**
El área pone los 20 px y el `Container` que lleva dentro no añade los suyos, así
que a 390 px el contenido queda a 20 px de cada lado y no a 36. Ya no hace falta
`gutter={false}` en cada pantalla. Con `fill` el área no rellena, y un
`Container` dentro conserva su gutter. Fuera del área, `Container` no cambia.

## `@calumet/elise-ui` 0.43.1

### Corrige

**Escape durante un arrastre en `SortableTree` o `SortableList` ya no cierra el
`Dialog` o la `Sheet` que los contiene.** Cancela el movimiento, anuncia la
cancelación, y sin arrastre en curso Escape cierra el diálogo como siempre.

**El anillo de foco de un control dentro de una fila de `SortableTree` ya no
sale recortado.** La fila dejó de recortar lo que devuelve `renderItem`; sin
`renderItem` el `label` se sigue recortando, y con él recortar el texto largo
es cosa del contenido.

**Las líneas que unen cada rama de `SortableTree` quedan centradas bajo el asa
del padre.** Estaban 2,5 px a su izquierda.

## `@calumet/elise-ui` 0.43.0

### Añade

**`SortableTree`, en `@calumet/elise-ui/sortable`: un árbol que se reordena y
se re-anida arrastrando.** Desplazar en horizontal mientras se arrastra cambia
el nivel, y con teclado lo hacen las flechas izquierda y derecha. `maxDepth`
limita los niveles; un nodo con `draggable: false` no se arrastra y uno con
`acceptsChildren: false` no admite hijos. Lo que no se permite se marca mientras
se arrastra y no se suelta. `onMove` recibe el `id`, el nuevo `parentId` y el
`index` entre las nuevas hermanas, y el árbol ya movido.

## `elise-alerts` 0.3.24, `elise-forms` 0.3.4, `elise-tables` 0.9.5, `elise-themes` 0.1.7 y `elise-toasts` 0.4.25

Se republican para que JSR los publique contra `elise-ui` 0.43.0. No cambian.

## `@calumet/elise-ui` 0.42.0

### Añade

**`TabsList` con `variant="capsule"`: pestañas en cápsula para filtrar una
lista por categoría.** La activa lleva el gris plano `fill-tertiary`, sin subrayado ni
borde. Donde no caben parten en renglones en vez de desplazarse, para que
todas las opciones queden a la vista. `variant="underline"` es la de siempre y
sigue por defecto.

## `elise-alerts` 0.3.23, `elise-forms` 0.3.3, `elise-tables` 0.9.4, `elise-themes` 0.1.6 y `elise-toasts` 0.4.24

Se republican para que JSR los publique contra `elise-ui` 0.42.0. No cambian.

## `@calumet/elise-ui` 0.41.0

### Añade

**`ImageUpload`, en `@calumet/elise-ui/file-upload`: el área de `FileUpload`
para una sola imagen, que la muestra dentro.** Recibe en `value` un `File` o un
`StoredFile` con su `url`. Sin valor es el área de siempre; con él, la imagen la
llena en `aspectRatio`, y soltar otra encima o «Reemplazar» la cambia. «Quitar»
solo aparece con `onRemove`, así que un campo obligatorio no lo ofrece.
`onFiles` reporta aceptados y rechazados igual que en `FileUpload`.

## `elise-alerts` 0.3.22, `elise-forms` 0.3.2, `elise-tables` 0.9.3, `elise-themes` 0.1.5 y `elise-toasts` 0.4.23

Se republican para que JSR los publique contra `elise-ui` 0.41.0. No cambian.

## `@calumet/elise-ui` 0.40.1

### Corrige

**`SortableList` con `asChild` sobre `TableBody` ya no mete nodos `<div>` dentro
del `<table>`.** Las instrucciones y los anuncios para el lector de pantalla van
ahora junto a la tabla, y React deja de avisar de HTML inválido.

## `@calumet/elise-ui` 0.40.0

### Añade

**`SortableList`, `SortableItem` y `SortableHandle`, en
`@calumet/elise-ui/sortable`: una lista que se reordena arrastrando.** Solo el
asa inicia el arrastre. Con teclado se mueve con espacio y flechas, y el lector
de pantalla anuncia la posición, con textos en el namespace `ui` de
`elise-i18n`. `onReorder` recibe los ids en el orden nuevo. Con `asChild`
funciona sobre `TableBody` y `TableRow`. `elise-ui` suma `@dnd-kit` a sus
dependencias.

### Corrige

**`TableBody` y `TableRow` perdían el `ref` en la vista de lista**, la que
`Table` usa cuando no cabe a lo ancho.

**`Table` ya no saca una barra de scroll vertical cuando una fila se sale un
píxel**, como la que se arrastra al final de la tabla. La barra aparecía y
desaparecía mientras se arrastraba, y la tabla parpadeaba.

## `elise-alerts` 0.3.21, `elise-forms` 0.3.1, `elise-tables` 0.9.2, `elise-themes` 0.1.4 y `elise-toasts` 0.4.22

Se republican para que JSR los publique contra `elise-ui` 0.40.0. No cambian.

## `@calumet/elise-i18n` 0.4.0

### Añade

**`mergeMessages`, que combina catálogos de varios orígenes sin que un namespace
pise a otro.** Une las keys dentro de cada namespace y, si dos catálogos traen
la misma, gana el último. Una app que suma el catálogo de un paquete ya no
necesita un namespace distinto del que usa el paquete:
`mergeMessages(catalogoDeLaApp, catalogoDelPaquete)`.

### Corrige

**`buildMessages` y `buildLazyLoader` pisaban namespaces al juntar archivos por
locale.** Dos archivos `<locale>.<ext>` con el mismo namespace se reemplazaban
entero, y ahora se unen key a key. El archivo `<namespace>.<locale>.<ext>` sigue
reemplazando el namespace completo.

## `@calumet/elise-ui` 0.39.2

### Corrige

**Una tabla dentro de `AppShellMain` alargaba el scroll del documento.** El
`sr-only` de `Table` es `position: absolute` y, sin un ancestro posicionado, su
contenedor era el bloque inicial: con una tabla muy abajo, la ventana entera se
desplazaba y la cabecera y el sidebar se iban con ella. `AppShellMain` es ahora
`position: relative`.

**El primer pintado del marco ya no salta al hidratar.** La esquina redondeada
del contenido y el botón del cajón dependían de un estado que el servidor no
conoce, así que el HTML llegaba con la esquina pegada al sidebar y sin el botón.
Ahora salen del CSS: `AppShell` es `group/shell` y lo que cambia de forma mira si
hay un `AppShellNav`. `AppShellNavToggle` se renderiza siempre y se esconde si no
hay barra.

**El cajón móvil redondea también su esquina superior final**, para seguir la
forma del lienzo que queda detrás.

## `@calumet/elise-ui` 0.39.1

### Corrige

**`ColorPicker` no podía quedarse sin color.** Siempre pintaba uno, aunque el
formulario no tuviera ninguno: `value=""` se ignoraba y el selector seguía con
el último color. Ahora, controlado, `value=""` es
"sin color": el campo hex vacío, la muestra sin relleno y el input oculto
envía `""`. `undefined` sigue significando "sin controlar"; si el formulario
lo guarda así, pásalo como `value={color ?? ""}`.

## `@calumet/elise-forms` 0.3.0

### Añade

**`FormField`, que conecta un campo de `useZodForm` con su control.** Pinta el
`Field` de `elise-ui` con el error del esquema, sin `register` ni
`formState.errors` a mano. El control va como hijo directo si usa `value` y
`onChange`, o como función para los que avisan con `onValueChange` u
`onCheckedChange`. Sin `label` solo conecta, para `Checkbox`, `Switch`,
`RadioGroup` y `TagInput`, que ya traen rótulo y error.

`elise-ui` pasa a ser peer de `elise-forms`, con `>=0.39.0 <1.0.0`.

### Corrige

**El ejemplo de `useZodForm` montaba el formulario con `Form*`**, la familia de
Radix Form que valida con la API del navegador y que la documentación de `Field`
dice que no se mezcla con react-hook-form. Ahora usa un `<form>` nativo y
`FormField`.

## `elise-toasts` 0.4.21, `elise-alerts` 0.3.20, `elise-tables` 0.9.1 y `elise-themes` 0.1.3

### Corrige

**El peer de `elise-ui` se quedaba atrás en cada minor.** Se declaraba con
`workspace:^`, que se publica como `^` de la versión del momento, y en `0.x`
eso no cruza la minor: `toasts` y `alerts` pedían `^0.35.0`, `tables`
`^0.37.0` y `themes` `^0.38.0`, y con `elise-ui` 0.39.0 los cuatro avisaban de un
peer sin cumplir. Ahora piden `>=0.39.0 <1.0.0`, y `elise-ui` sale de sus
`dependencies`: va solo como peer, el de la app.

En JSR la dependencia se sigue publicando como `^0.39.0`, porque JSR no deja
ensanchar el rango entre miembros del workspace. Por eso estos cuatro paquetes
se republican con cada minor de `elise-ui`.

Quien tapaba el aviso con `peerDependencyRules.allowedVersions` puede quitar
esas reglas.

## `@calumet/elise-ui` 0.39.0

### Corrige

**El velo `scrim` de la 0.38.0 dejaba el texto con menos contraste del que
hacía falta.** Bajaba en línea recta desde `--inverse` al 80% hasta
transparente a lo alto de toda la foto: aclaraba la franja del texto y oscurecía
la mitad de arriba aunque no llevara nada. Ahora es un negro fijo concentrado
abajo (78%, 45% al 38% de la altura, transparente desde el 72%), igual en los
dos temas, y su texto apagado es más claro que el de la superficie invertida,
que estaba pensado para un fondo casi negro.

### Añade

- `Button` gana `variant="overlay"`: cristal claro traslúcido con el rótulo
  claro, para ir encima de una foto. Oscurece un poco lo que tiene detrás, así
  que se lee también sobre una foto clara sin velo. Es la que llevan los
  controles de un carrusel de banners.
- `Accordion` gana `variant="flush"`: sin tarjeta, cada sección es una barra a
  todo el ancho y el rótulo puede llevar dos líneas. Es la barra de sección que
  en móvil sustituye a la columna lateral.

## `@calumet/elise-ui` 0.38.0, `elise-linter` 0.9.2 y `elise-themes` 0.1.2

### Corrige

**La franja de 11px en las páginas sin barra.** `html` deja de llevar
`scrollbar-gutter: stable`. Con barras clásicas, el hueco reservado se veía vacío
en cada página corta, con el fondo de `html` al lado de cabeceras y pies de otro
color. Ahora la página se encoge 11px cuando aparece la barra, como en cualquier
sitio. Quien prefiera la franja al salto lo pone en su hoja:
`html { scrollbar-gutter: stable }`.

**`NavigationMenuList` con `gap` desbordaba.** El reparto sumaba los anchos de
las secciones pero no los huecos entre ellas, así que con un `gap-x-4` la fila
se salía del contenedor en vez de pasar secciones a «Más».

**El texto salta menos cuando llega la fuente.** Cada familia de `fonts/` trae
un respaldo `"… Variable Fallback"` que ajusta la fuente del sistema (Segoe UI,
Georgia o Consolas) a sus medidas, y los tokens `--font-*` lo listan. En macOS
la sans no cambia, porque San Francisco ya mide casi lo mismo que Geist.

**El realce de `Clickable` no se veía sobre la superficie invertida.** El velo
era negro también ahí; ahora la superficie declara el suyo.

**El valor de `Select` se partía en dos líneas.** En un disparador estrecho,
como uno con `w-44` dentro de `data-density="compact"`, el texto elegido crecía
hacia abajo y se salía de la caja. Ahora se corta con elipsis, como en
`DatePicker`.

**`SegmentedControl` se estiraba a todo el ancho** dentro de un contenedor
`flex` en columna, con las opciones a un lado y el carril vacío al otro. Ahora
mide lo que sus opciones.

**`ThemeScope` contra su propia documentación.** El linter aceptaba solo
`layout` en su `className`; ahora acepta también borde, radio, color y relleno.

### Añade

- `Box` gana `borderSide` (`"top"`, `"bottom"`, `"start"`, `"end"`), anima el
  cambio de `shadow` con el token de movimiento del tema y suma
  `background="scrim"`, el velo con el par de texto invertido para ir encima
  de una foto.
- `Clickable` gana `highlight="text"`: sin velo, el contenido pasa del tono
  apagado al principal al apuntarlo.
- `Text` gana `tone="inherit"`.
- `Container` gana `size="xs"`, de 512px.

Los enlaces de una lista donde todo es enlace van en un `<a>` suelto: ver
[Reglas de interfaz](docs/reglas-ui.md#11-algo-que-se-pulsa).

## `@calumet/elise-ui` 0.37.0 y `elise-tables` 0.9.0

Sube también `elise-themes` 0.1.1, que lleva el valor nuevo de
`--shadow-surface`.

### `DataTable`: los filtros en una sola franja

La barra de filtros pasa de una fila de campos con su rótulo encima a una
franja de 44px, como la de un listado de Shopify. La API no cambia: cada
columna sigue declarando `meta.filterVariant` y lo que se ve sale de ahí.

- El primer filtro `text` es el buscador de la franja, sin caja.
- Los demás son chips que abren su control en un `Popover`: borde
  discontinuo cuando están vacíos, lleno y con lo que filtran cuando no
  («Estado: Alpha»). Las fechas se eligen con `Calendar` directamente.
- Limpiar, exportar y recargar ganan nombre accesible. Los tres eran solo un
  icono. Son las claves nuevas `clearFilters`, `export` y `refresh` del espacio
  `tables`.
- La ranura `filters` de `Table` baja su relleno de 12 a 6px.

### Corrige

**El filtro `daterange` no filtraba nada.** El control le pasaba
`{ from, to }` y `dateRangeFilterFn` espera una tupla `[desde, hasta]`: sin
`length`, la función dejaba pasar todas las filas. Al arreglarlo apareció un
segundo fallo debajo: una fecha sin hora como `"2026-10-01"` se leía como
medianoche UTC, y al oeste de Greenwich caía el día anterior, fuera de un rango
que empezaba ese mismo día. Ahora se lee como fecha local, igual que la da el
calendario. Comprobado en Bogotá, UTC y Tokio.

### Añade

**Una segunda fila de la cabecera para las apps de pocos destinos.** Con hasta
cinco, una barra lateral queda casi vacía, y la salida que se venía usando eran
`Tabs` dentro de la página, que se leen como contenido y cada pantalla tiene que
repetir. `AppShellHeaderNav` los pone debajo de la primera fila, como las de un
repositorio en GitHub:

```tsx
<AppShellHeader>
  …
  <AppShellHeaderNav>
    <AppShellHeaderNavItem href="/" icon={<Birrete />} active>
      Mi trabajo
    </AppShellHeaderNavItem>
    <AppShellHeaderNavItem href="/solicitudes" icon={<Bandeja />} count={1}>
      Solicitudes
    </AppShellHeaderNavItem>
  </AppShellHeaderNav>
</AppShellHeader>
```

La cabecera crece sola y la primera fila no se mueve. Lo que no cabe pasa a
«Más», al final de la fila, y en estrecho se van los iconos. Cuándo va cada
navegación está en
[Patrones de pantalla](docs/patrones-pantalla.md#1-el-marco-común).

**`Button` gana `size="xs"`**, de 28px, para ir dentro de otro control de 36.
Es lo que usa `SaveBar`.

### Cambia

**El marco se acerca al de Shopify.** El lienzo y la barra lateral forman una
lámina con las esquinas de arriba redondeadas bajo la cabecera, y se van los
filetes entre la barra y el contenido y encima del pie de la barra. El buscador
pasa de 420 × 32 a 640 × 36 y deja el borde por relleno y bisel. `SaveBar` es
ahora esa misma caja, con botones `xs` y «Descartar» relleno en vez de
contorno, así que al tomar el sitio del buscador no cambia ni de tamaño ni de
aspecto.

**La sombra de las tarjetas deja de leerse como un segundo filete.**
`--shadow-surface` pasa de `0 1px 0 0` al 7% a `0 1px 3px 0` al 4.5%. Pegada al
bisel, la de 1px dibujaba dos líneas duras en el canto de abajo; difusa, queda
una sola línea y una sombra corta debajo, como en las tarjetas del admin de
Shopify. Lo heredan todas las superficies: `Card`, `Section`, `Table`,
`DataTable` y la opción activa de `SegmentedControl`.

**Las filas de `Table` bajan a 33px y `Badge` deja de ser una píldora.** Las
celdas pasan de 8 a 6px de relleno vertical, como en un listado de Shopify, y
`DataTable` lo hereda. `Badge` en `md` pasa de 24 a 20px, de redondo a la
esquina de `rounded-md` y de seminegrita a peso medio: a 24px obligaba a la
fila con un estado a crecer 4px por encima de las demás. `sm` baja a 16px para
seguir siendo el pequeño. Los colores no cambian.

**Los campos dejan de verse apagados.** Eran un relleno gris azulado con un
borde que casi no se veía, y se leían como deshabilitados. Ahora son una caja
blanca (`bg-card`) con el borde marcado: `--input` baja de 0.878 a 0.77 de
luminosidad, calibrado contra el campo de Shopify (los dos píxeles del canto
oscurecen 105 contra 106). Al apuntarlos el borde oscurece a
`--muted-foreground`; antes iba a `--border-strong`, que con el borde nuevo
habría aclarado. El rótulo de `Field` pasa de seminegrita a peso normal. El alto
(36px) y la letra (14px) se quedan en la escala de Elise. Lo heredan `Input`,
`Select`, `Textarea`, `NumberField`, `SearchField`, `PasswordField`,
`TagInput`, `Combobox` y los campos de fecha y hora.

**Los menús miden y se marcan igual.** Cada uno definía su opción por su
cuenta, y se habían separado: 36px en `DropdownMenu`, `ContextMenu`,
`Menubar`, `UserMenu` y `Select`, 32 en `Combobox` y 44 en la paleta de
`Command`. Ahora todos van a 32, el `sm` de la escala, con la letra de 14 que ya
tenían. La fila resaltada es el mismo velo `--state-hover` en todos (`Command` y
`Combobox` usaban `bg-muted`). `Select` y `Menubar` dejan de marcar lo elegido
con fondo y texto azules: lo dicen la marca y, en `Select`, el peso medio, como
en los demás menús. La opción y el panel salen de una sola clase compartida para
que no vuelvan a separarse.

**Los diálogos dejan de ser grises enteros.** El pie de `Dialog`,
`AlertDialog` y `Sheet` pasa a blanco y solo la cabecera queda sobre banda
tenue; con las dos en gris, una confirmación corta se leía como un bloque gris.
`SaveBar` pone su pregunta en `AlertDialogBody` y no en la cabecera, que es
donde va. El velo pierde el desenfoque de 1px, que no tapaba nada y dejaba el
fondo borroso.

**Los botones ganan relieve.** `outline` deja de ser un borde plano sobre fondo
transparente y pasa a ser una superficie (`bg-card`) con el relieve de las
tarjetas, `shadow-surface-bevel`: se lee como algo que se pulsa, también sobre
el lienzo de una cabecera, donde antes era un recuadro por el que se veía el
fondo. Al apuntarlo, el velo va encima como imagen y la superficie se queda. Los
rellenos sólidos, con cualquier `tone`, llevan el relieve del primario de
Polaris con menos blanco: un aro oscuro que marca el canto y un degradado leve
hacia abajo. No toca `--shadow-bevel`, que siguen usando la casilla, el radio,
el `Stepper` y el `ToggleGroup`. Un `outline` con `tone` conserva su borde de
color y no lleva relieve, para no dibujar dos cantos.

## `@calumet/elise-ui` 0.36.0 y `@calumet/elise-themes` 0.1.0

### Rompe

**El tema sale de `elise-ui` a su propio paquete.** `elise-ui` pierde el
subpath `./theme`. `ThemeProvider`, `useTheme` y `applyTheme` pasan a
`@calumet/elise-themes`, así que para ellos la mudanza es cambiar el import.
`ThemeScope` se queda en `elise-ui`.

`EliseTheme`, `defaultLightTheme` y `defaultDarkTheme` desaparecen: el tema por
defecto es la hoja. Un tema pasa a ser `Partial<Record<EliseVar, string>>` con
el nombre CSS como clave, así que entran las 110 variables de la hoja y no solo
los 44 colores que modelaba `EliseTheme`.

### Añade

- **`themeToCss`**, para quien renderiza en servidor. Descarta el valor que
  traiga `< > { } ;` o `/*`, que de otro modo un color guardado podía cerrar el
  `<style>`.
- **`ThemeProvider` deja de parpadear con SSR.** Monta un script en línea que
  lee la preferencia mientras el navegador parsea el HTML, así que la página ya
  no sale en claro y se pone oscura al arrancar el JS.
- **Un editor de apariencia**, que enseña decisiones con nombre (el color de la
  escuela, el papel, las esquinas, la densidad, la tipografía) en vez de
  variables. Los rótulos van en inglés y se traducen con `elise-i18n`, en el
  espacio `themes`.

Más en [Temas](docs/temas.md).

## `@calumet/elise-ui` 0.35.2

### Corrige

**`UserMenu` deja de bloquear la página.** Montaba su `DropdownMenu` sin
`modal`, o sea con el `true` de Radix, y eso trae el bloqueo de scroll de
`react-remove-scroll` para un menú de cuenta de dos opciones. Medido en la
vitrina con el menú abierto: `data-scroll-locked` en el `body`,
`pointer-events: none`, `overflow: hidden` y `margin-right: 11px`.

El trato de ese bloqueo es que el `overflow: hidden` del `body` se propague al
viewport y el margen rellene el hueco de la barra. Donde la página impide esa
propagación, y basta un `html { overflow-x: clip }`, la barra se queda y los
11px son pérdida limpia: la página entera se corre al abrir el menú.

Un menú de cuenta no es un modal. Con `modal={false}` no aparece ninguna de
las cuatro declaraciones y el ancho útil no cambia al abrirlo.

## `@calumet/elise-ui` 0.35.1

### Corrige

**La barra de desplazamiento deja de mover la página al aparecer.** El sistema
declara `scrollbar-width: thin`, y con eso la barra deja de ser superpuesta y
pasa a ocupar ancho. Una pantalla que carga corta y luego crece encoge de golpe
cuando la barra aparece: medidos 11px en Chromium, sobre el ancho entero de la
página, así que se mueve todo, no solo lo que desplaza.

`html` gana `scrollbar-gutter: stable`, que reserva el hueco desde el principio.
Aislado en un iframe de 400px: con la página corta el ancho útil pasa de 400 a
389, y con la larga son 389 en los dos casos, o sea que el salto desaparece.

## `@calumet/elise-ui` 0.35.0

Suben también `elise-tables` 0.8.2, `elise-alerts` 0.3.19 y `elise-toasts`
0.4.20, que no cambian por dentro.

### Añade

**Monoespaciada para los datos de máquina.** El catálogo solo tenía `Code`, que
es para un identificador metido dentro de una frase y por eso lleva caja además
de la fuente. Suelto, en una columna de tabla o en un campo, esa caja estorba, y
lo que se acababa escribiendo era `className="font-mono"` contra el linter.

Tres formas, según dónde esté el dato:

```tsx
<Text size="xs" family="mono">/srv/app/coma_test1</Text>

<TableHead format="code">Contenedor</TableHead>

<Input family="mono" {...form.register("containerName")} />
```

- **`Text` gana `family`**, con `sans` y `mono`. Es la primitiva: un dato suelto,
  su propio renglón o bloque.
- **`ColumnFormat` gana `code`**, al lado de `numeric` y `currency`. Se declara
  una vez en el `TableHead` y cae sobre toda la columna, también en modo lista.
  El rótulo se queda en texto corriente, que es una palabra y no un dato.
- **`Input` y `Textarea` ganan `family`**, para lo que se escribe carácter a
  carácter y se revisa igual.

`Code` no cambia y sigue siendo lo correcto dentro de una frase. Cuál va en cada
sitio está en [Reglas de interfaz](docs/reglas-ui.md#14-un-dato-de-máquina).

## `@calumet/elise-linter` 0.9.1

### Corrige

**Los presets dicen qué plugin les falta en vez de morir con `Cannot find
module`.** `tailwind()` carga `oxlint-tailwindcss` y `designSystem()` carga
`@shadcn/lint`. El primero no estaba declarado en ninguna parte y el segundo era
un peer opcional, así que con `elise({ theme })` —la llamada de la guía, que
trae los dos activados— el proyecto se quedaba sin ellos y oxlint moría en la
primera ejecución sin decir de dónde salía el nombre.

Los dos quedan como peers opcionales, declarados y documentados, y el preset
avisa con qué instalar si no los encuentra. Quien extiende solo `base` o `react`
no necesita ninguno y no se lleva ni Tailwind ni el parser de TS-ESLint.

**Hecho de paso:** el preset resuelve la ruta del plugin desde sí mismo. Oxlint
resuelve el nombre de un `jsPlugin` desde la raíz del proyecto, de modo que
declararlos como dependencias del preset no habría servido: con pnpm quedan
anidados y oxlint no los ve.

## `@calumet/elise-ui` 0.34.2

### Corrige

**El título del `CommandDialog` se colaba en la página.** Iba fuera del
`DialogContent`, y la raíz de un diálogo no es un portal: el nodo se quedaba en
el flujo del documento, montado y ocupando sitio aunque la paleta estuviera
cerrada. Además llevaba `DialogHeader` con `sr-only`, que no lo esconde, porque
el relleno, el filete y el fondo que el encabezado pone por su cuenta le ganan a
la clase. El resultado eran 33px de banda invisible en toda página que montara
una paleta, con su barra de scroll.

Ahora el nombre y la descripción van dentro del contenido, en una caja
`sr-only` sin la banda. El diálogo se sigue anunciando igual.

**`Table` con `bare` cuadraba las esquinas de la tarjeta que la envuelve.** El
recorte que ajusta la tabla al marco toma el radio del marco, y con `bare` ese
marco se queda sin ninguno, así que el recorte salía a cero: el encabezado y
cualquier fila con fondo pintaban una esquina cuadrada sobre la curva de la
tarjeta. Ahora el marco hereda el radio de quien lo envuelve, que es justo el
caso para el que existe `bare`.

Se veía en la composición que documenta la tabla de índice, `Section` con
`padding="none"` más `Table` con `bare`.

## `@calumet/elise-ui` 0.34.1

### Corrige

**La hoja ya compilada deja de escanearse.** `elise.css` trae
`@source "../../dist"` para leer las clases de los componentes compilados, y ahí
dentro está también `dist/elise.css`, que es esta misma hoja ya compilada.
Tailwind registra como dependencia lo que escanea, así que entraba en el grafo
de módulos del consumidor y acababa servida como un `<link>` más, con su propia
copia de `@layer utilities`.

Dos copias en el mismo documento se pisan: la que llega después vuelve a
declarar la utilidad base y le gana a la variante responsiva de la anterior. En
una app con SSR eso dura hasta que el bundle inyecta su copia completa, y
durante esa ventana `hidden sm:block` se queda escondido y `px-3 sm:px-0` se
queda con el relleno de móvil.

Se excluye con `@source not`, que es lo que Tailwind ofrece para esto.

## `@calumet/elise-ui` 0.34.0

Suben también `elise-tables` 0.8.1, `elise-alerts` 0.3.18 y `elise-toasts`
0.4.19, que no cambian por dentro.

### Añade

**`<AppShellMain fill>`**, para la pantalla que se organiza a lo alto en vez de
fluir hacia abajo: un editor con su panel de resultados, una consola, un
maestro-detalle de dos paneles. El área cede el relleno y el desplazamiento, que
pasan a ser de la pantalla.

```tsx
<AppShellMain fill>
  <BarraDeEjecutar />
  <Editor />
  <div className="min-h-0 flex-1 overflow-y-auto">
    <Resultados />
  </div>
</AppShellMain>
```

Con el relleno puesto, esas franjas quedan flotando sobre el lienzo con sus
filetes muriendo a 20px del borde, y salen dos barras de scroll, la de la
pantalla y la del área. Escribirlo con `className="overflow-hidden p-0"` no era
opción: el relleno del área es suyo y el linter lo marca.

Por defecto no cambia nada. El área sigue siendo quien se desplaza y quien pone
el margen, que es lo que pide la pantalla que fluye hacia abajo.

### Arregla

**El radio del recorte de `Table` mordía el encabezado.** El recorte que ajusta
las esquinas de la tabla al marco se llevaba el radio en las cuatro, y solo cae
sobre las del marco cuando no hay nada encima ni debajo. Con `filters`, ese
canto queda a media tarjeta y el radio abría un hueco de fondo de tarjeta entre
el filete de la barra de filtros y el fondo del encabezado; con `paginate`,
igual por abajo. Ahora redondea solo el canto que coincide con el del marco.

Se veía en toda tabla con barra de filtros o con paginación, y en las cuatro
esquinas de cualquier `DataTable`, que siempre pasa las dos.

## `@calumet/elise-ui` 0.33.0 y `elise-tables` 0.8.0

Suben también `elise-alerts` 0.3.17 y `elise-toasts` 0.4.18, que no cambian por
dentro.

### Rompe

- **El vacío de `Table` pasa de la prop `empty` a `<TableEmpty>`.** La prop
  recibía el nodo, así que la pantalla tenía que resolver ahí dentro si había
  filas, y el ternario quedaba en medio de la apertura de la etiqueta, lejos del
  cuerpo con el que se turna. Ahora las dos partes se declaran una al lado de la
  otra y `empty` dice cuál sale.

  ```diff
  - <Table empty={filas.length === 0 ? <EmptyState … /> : undefined}>
  + <Table empty={filas.length === 0}>
      <TableHeader>…</TableHeader>
      <TableBody>…</TableBody>
  +   <TableEmpty>
  +     <EmptyState size="sm">…</EmptyState>
  +   </TableEmpty>
    </Table>
  ```

  `empty` ahora es un booleano y sigue siendo lo que esconde la franja de
  paginar. `TableEmpty` tiene que ser hijo directo de `Table`, que lo busca por
  tipo igual que ya buscaba al `TableHeader` para leer las columnas.

- **`DataTable` sin filas usa ese mismo hueco.** Traía su «no hay datos» como
  una fila más, con un `colSpan` a lo ancho y alto fijo, así que la tabla vacía
  seguía dibujando su encabezado y su franja de paginar sobre cero filas. Ahora
  pasa por `TableEmpty` con un `EmptyState`, como cualquier otra tabla del
  catálogo. El texto es el mismo, el de la clave `tables.noData`.

## `@calumet/elise-ui` 0.32.0

Suben también `elise-tables` 0.7.8, `elise-alerts` 0.3.16 y `elise-toasts`
0.4.17, que no cambian por dentro.

### Añade

**`<Button fullWidth>`**, para el envío de un formulario angosto o la acción al
pie de un panel. `buttonVariants` recibe la misma opción, para el enlace que se
pinta como botón.

```tsx
<Button type="submit" fullWidth>
  Entrar
</Button>
```

Hasta ahora eso se escribía `className="w-full"`, que es justo lo que el linter
marca: el ancho de un control del sistema no se decide desde afuera. La propia
vitrina lo hacía en su tarjeta de acceso.

## `@calumet/elise-ui` 0.31.0

Suben también `elise-tables` 0.7.7, `elise-alerts` 0.3.15 y `elise-toasts`
0.4.16, que no cambian por dentro.

### Añade

**`<DropdownMenuItem tone="danger">`**, para la opción que borra o revoca. El
texto va en `destructive`, el resaltado en `destructive-subtle`, y el icono
sigue al texto en vez de quedarse gris.

```tsx
<DropdownMenuItem tone="danger">Eliminar</DropdownMenuItem>
```

Por defecto sigue siendo `neutral`, o sea lo de siempre. Hasta ahora un
«Eliminar» no tenía manera soportada de ser rojo: `Button` y `Badge` ya tenían
`tone`, y el sitio donde esa opción vive en cualquier aplicación no tenía nada.

## `@calumet/elise-ui` 0.30.0

Suben también `elise-tables` 0.7.6, `elise-alerts` 0.3.14 y `elise-toasts`
0.4.15, que no cambian por dentro.

### Añade

**`<NavigationMenu variant="plain">`**, para una navegación que se marca con el
texto y no con una superficie. La fila apuntada no se pinta, ni la abierta
tampoco; dentro del panel la pastilla se queda, que ahí es lo único que dice
sobre qué entrada está el puntero.

```tsx
<NavigationMenu variant="plain">
  <NavigationMenuList>…</NavigationMenuList>
</NavigationMenu>
```

Por defecto sigue siendo `surface`, o sea lo de siempre. Sale de un portal que
tapaba la pastilla con `hover:bg-transparent!` en cada fila: con la variante la
clase ya no se emite, así que no hay dos compitiendo y el `!important` sobra.

## `@calumet/elise-ui` 0.29.2

### Corrige

**El lienzo del marco deja de depender de `--secondary`.** `AppShellMain` lo
pintaba con `bg-secondary`. En el tema de Elise `secondary` es un gris claro y
el resultado se veía bien, pero `secondary` es un color de componente: el de
los botones secundarios, y un tema puede darle un color de marca. En un portal
real cuyo administrador lo puso en `#080014`, el área de contenido salía casi
negra con el texto en `--foreground`, o sea negro sobre negro.

Nace **`--canvas`**, con los valores que tenía `secondary`, así que el marco no
cambia de aspecto con el tema por defecto. Es la superficie entre la barra de
navegación y las tarjetas que se apoyan en ella, y lleva contenido corriente:
su texto es `--foreground`, igual que `--background`, y no tiene un
`--canvas-foreground` propio.

|        | barra   | lienzo  | tarjeta |
| ------ | ------- | ------- | ------- |
| claro  | `0.94`  | `0.958` | `1.0`   |
| oscuro | `0.196` | `0.206` | `0.216` |

Un tema que quiera otro lienzo ya puede darle el suyo sin tocar los botones
secundarios.

**`--radius: 0` por fin da esquinas rectas.** La escala sumaba píxeles fijos
(`radius - 2px`, `radius + 2px`, `radius + 4px`), así que un tema que pedía
esquinas rectas seguía sacando tarjetas de 2px y desplegables de 4px. Ahora
multiplica, y con el radio por defecto los cuatro escalones dan lo mismo que
antes:

| utilidad     | fórmula                      | por defecto | con `--radius: 0` |
| ------------ | ---------------------------- | ----------- | ----------------- |
| `rounded-sm` | `calc(var(--radius) * 0.75)` | 6px         | 0px               |
| `rounded-md` | `var(--radius)`              | 8px         | 0px               |
| `rounded-lg` | `calc(var(--radius) * 1.25)` | 10px        | 0px               |
| `rounded-xl` | `calc(var(--radius) * 1.5)`  | 12px        | 0px               |

Un tema con otro radio sí cambia: con `1rem` pasa de 14/16/18/20 a 12/16/20/24.

## `@calumet/elise-tables` 0.7.5

### Corrige

**`initialPageSize` ya no parpadea.** Se aplicaba con un efecto que llamaba a
`table.setPageSize`, y los efectos corren después de pintar: la tabla salía
primero con las 10 filas por defecto de TanStack y se encogía en el siguiente
pintado. Cada vez que la tabla se monta, o sea cada cambio de pestaña que la
desmonta y la vuelve a montar.

Ahora va como `initialState` de la tabla, así que el primer pintado ya sale con
el tamaño pedido. Se ve en el HTML del servidor del site, que con
`initialPageSize={5}` emitía 7 filas y ahora emite 5.

## `@calumet/elise-ui` 0.29.1

### Corrige

**El panel del diálogo vuelve a la escala de radios.** Usaba `rounded-2xl`, y
el tema define `--radius-sm`, `--radius-md`, `--radius-lg` y `--radius-xl`, así
que ese escalón caía al valor por defecto de Tailwind: el modal se quedaba en
16px aunque el tema pidiera esquinas rectas. Ahora usa `rounded-xl`, el mismo
que el popover, el menú desplegable y los demás paneles flotantes. `AlertDialog`
lo hereda.

Con el tema por defecto el panel pasa de 16px a 12px.

## `@calumet/elise-ui` 0.29.0

Suben también `elise-tables` 0.7.4, `elise-alerts` 0.3.13 y `elise-toasts`
0.4.14, que no cambian por dentro.

### Añade

**`NavigationMenuDrawerHeader` y `NavigationMenuDrawerFooter`**, para lo que una
cabecera de portal lleva además del menú: una franja de redes, los botones de
sesión, un aviso. Se escriben dentro de `NavigationMenuList` y solo se ven en el
cajón de móvil.

```tsx
<NavigationMenuList>
  <NavigationMenuDrawerHeader>
    <Redes />
    <Button size="sm">Ingresar</Button>
  </NavigationMenuDrawerHeader>

  <NavigationMenuItem>…</NavigationMenuItem>
</NavigationMenuList>
```

Antes no había dónde ponerlo. El cajón pintaba exactamente los hijos de
`NavigationMenuList` y los trataba a todos como secciones de la fila, así que un
hijo que no lo fuera entraba igual en el reparto: se le clonaba un `hidden`, se
le medía el ancho para decidir qué cabía y se le volvía a montar dentro del
submenú. Estos dos salen del reparto antes de contar. Cierra [#73].

Ver [Lo que no es una sección, en el cajón de
móvil](docs/componentes.md#lo-que-no-es-una-sección-en-el-cajón-de-móvil).

[#73]: https://github.com/calumet/elise/issues/73

### Corrige

**Las entradas de fuente por familia no se publicaban en JSR.** La 0.28.0 las
añadió a `files`, que es lo de npm, pero no a `publish.include`, que es lo de
JSR. Como `fonts.css` pasó a importarlas, en JSR quedó importando tres archivos
que no viajaban. En npm nunca falló.

## `@calumet/elise-ui` 0.28.0

Suben también `elise-tables` 0.7.3, `elise-alerts` 0.3.12 y `elise-toasts`
0.4.13, que solo cambian por dentro.

### Añade

**`data-density="compact"`**, que aprieta todo lo que cuelgue de ese elemento:
el paso de espaciado baja de 4px a 3px y con él el relleno, los huecos y los
altos. Una fila de controles pasa de 36px a 27px sin tocar ningún `size`, y
alcanza a lo que no tiene `size`, que son las filas de una tabla, los items de
un menú y las pestañas.

```tsx
<div data-density="compact">
  <DataTable columns={columns} data={rows} />
</div>
```

**La escala de los iconos, aparte de la de espaciado.** `--spacing-icon-xs` a
`--spacing-icon-xl` (12, 14, 16, 20 y 24px), que se piden con `size-icon-md` y
sus hermanas. Un icono no es una medida de la caja: colgando de la escala de
espaciado se encogía con la densidad, y a 12px ya está en el mínimo legible.

**`--spacing-touch`**, 44px con cualquier densidad, que es el mínimo de área de
toque. Se pide con `h-touch` y es lo que usa el `size` `xl` de `Button` y de los
campos.

**`Heading`**, el titular de una sección. `level` pone la etiqueta y de ahí sale
el tamaño; `size` los separa, como en `Text`.

```tsx
<Heading level={1}>Trabajos de grado</Heading>
```

**`--font-display`**, la familia de los titulares, que usa `Heading` y nadie
más. Cae en `--font-sans` mientras no se defina, así que un proyecto con una
sola fuente no ve ningún cambio.

**Siete familias variables más, cada una en su entrada:** Bricolage Grotesque,
Manrope, IBM Plex Sans, Space Grotesk, Public Sans, Newsreader y Archivo. Van
como dependencias opcionales, y se importan sueltas desde
`@calumet/elise-ui/tailwind/fonts/<familia>.css` en vez de `fonts.css`, para
emparejar dos familias sin cargar las diez. `fonts.css` sigue trayendo las tres
de siempre.

```css
@import "@calumet/elise-ui/tailwind/fonts/bricolage-grotesque.css";
@import "@calumet/elise-ui/tailwind/fonts/manrope.css";

:root {
  --font-display: "Bricolage Grotesque Variable", ui-sans-serif, sans-serif;
  --font-sans: "Manrope Variable", ui-sans-serif, sans-serif;
}
```

Ver [Temas](docs/temas.md#tipografías) y [Pedir una densidad
compacta](docs/temas.md#pedir-una-densidad-compacta).

### Corrige

**Un icono escrito con `size-4` dentro de un componente de Elise se encogía** en
cuanto la rama pedía densidad compacta. Los del catálogo pasan a `size-icon-*`,
así que ninguno de los 174 que pinta la vitrina cambia de tamaño entre
densidades. Quien escriba iconos propios dentro de un componente de Elise usa la
misma escala.

## `@calumet/elise-ui` 0.27.0

Suben también `elise-tables` 0.7.2, `elise-alerts` 0.3.11 y `elise-toasts`
0.4.12, que no cambian por dentro.

### Añade

**`Button` con `variant="surface"`:** el peso de `outline` con la superficie de
tarjeta detrás, traslúcida y con desenfoque. Es para cuando debajo no hay una
página lisa sino una imagen o una textura, donde `outline` no trae relleno y el
rótulo queda ilegible.

```tsx
<Button variant="surface">pnpm add @calumet/elise-ui</Button>
```

**`SelectTrigger` con `variant="toolbar"`:** transparente, más ceñido y con el
borde marcado. El selector de una cabecera no es un campo aunque se le parezca:
no se rellena ni se valida, y con la caja de campo alrededor compite con los
que sí lo son.

```tsx
<SelectTrigger size="sm" variant="toolbar" aria-label="Idioma" />
```

Las dos salen de [Quién es dueño de cada
medida](docs/reglas-ui.md#2-quién-es-dueño-de-cada-medida): la landing las
escribía en `className`, que es lo que la regla manda resolver con una variante.

## `@calumet/elise-ui` 0.26.0

Suben también `elise-tables` 0.7.1, `elise-alerts` 0.3.10 y `elise-toasts`
0.4.11, que no cambian por dentro.

### Rompe

**`ValueField` recibe `lines` como objeto.** Era `React.ReactNode[]` y pasa a
`Record<string, React.ReactNode>`: la clave nombra el campo y el orden es el de
escritura. Así cada línea tiene identidad propia y deja de depender de su
posición.

```tsx
// antes
lines={direccion && [direccion.nombre, direccion.calle, direccion.ciudad, direccion.pais]}

// después, y si el registro es justo lo que se muestra, se pasa entero
lines={direccion}
```

### Corrige

**La fila vacía de `ValueField` se anunciaba con el nombre del campo** y no con
su acción: se veía «Agregar dirección» y se oía «Dirección comercial». Un
`<button>` es labelable, así que el `<label for>` de `Field` le ganaba a su
texto, que es un fallo de [WCAG 2.5.3 Label in
Name](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html). Ahora se
anuncia «Agregar dirección: Dirección comercial», como ya hacía el botón de
editar.

Los demás campos pasan `control` a un `<input>`, donde que el `<label>` lo
nombre es lo correcto. Este era el único componente que se lo daba a un botón
con texto.

## `@calumet/elise-forms` 0.2.0

### Rompe

**`zod` y `react-hook-form` pasan a ser peer dependencies.** Eran dependencias
normales, y con dos copias nada avisa: un esquema hecho con el Zod del
proyecto no es el que espera el resolver, y el contexto de react-hook-form
tampoco es el mismo. Es lo que ya hace `@hookform/resolvers`.

pnpm y npm las instalan solas. Con Yarn, o con `auto-install-peers=false`, hay
que declararlas.

`@hookform/resolvers` se queda como dependencia normal.

## `@calumet/elise-linter` 0.9.0

### Añade

**`elise()`**, un punto de entrada único que trae React, las clases validadas
contra el tema y las reglas de uso del catálogo:

```ts
export default defineConfig(elise({ theme: "src/index.css" }));
```

Antes había que extender `react` y esparcir `tailwind()`, y esparcir dos
piezas seguidas se pisa `jsPlugins`, `settings` y `rules`, porque Oxlint no
hereda `settings` por `extends`. Esa fusión la hace ahora el paquete.

**`designSystem()`**, que comprueba cómo se usan los componentes de Elise. Es
para quien consume el catálogo, no para el catálogo: cuando alguien pisa el
estilo de un componente, el error dice de quién es esa decisión y qué hacer en
su lugar. `elise()` ya la incluye; se llama suelta para bajar el nivel en un
`overrides`, con `severity`.

Lo que comprueba sale de [Reglas de interfaz](docs/reglas-ui.md), que es donde
ya estaba escrito quién es dueño de cada medida: el ancho de una pantalla es de
`Container`, el contorno de un marco sale de `SURFACE`, la tipografía es de
`Text`, y atenuar con `opacity` inventa un número que no responde al tema.
Cada hallazgo responde con la regla y con dónde leerla.

Vale para todo el catálogo: lo que no tiene contrato propio solo acepta
`layout`, así que un `<Badge className="bg-purple-600">` o un
`<Input className="rounded-none">` se reportan igual que un botón.

Lo implementa `@shadcn/lint`, del que enciende cinco de sus seis reglas:
`no-unknown-classes` la da ya `tailwind()`. Es un peer **opcional**, y el nombre
del plugin no sale en el del preset: quien lo use pide que se vigile el uso de
Elise, no una herramienta concreta.

`base`, `react`, `tailwind()` y `designSystem()` siguen exportándose sueltas.

## `@calumet/elise-ui` 0.25.0

Suben también `elise-tables` 0.7.0, `elise-i18n` 0.3.1, `elise-alerts` 0.3.9 y
`elise-toasts` 0.4.10.

### Rompe

**Todo el código pasa a inglés.** La API tenía nombres en español mezclados con
los ingleses; ahora es solo inglés. La documentación sigue en español.

Lo que cambia de nombre en `@calumet/elise-ui`:

| Antes                                                                         | Ahora                                                                 |
| ----------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `SUPERFICIE`, `SUPERFICIE_INVERSA`, `SUPERFICIE_SIDEBAR`                      | `SURFACE`, `INVERSE_SURFACE`, `SIDEBAR_SURFACE`                       |
| `ANCHOS_DIALOGO`, `CABECERA_DIALOGO`, `CUERPO_DIALOGO`, `DESCRIPCION_DIALOGO` | `DIALOG_WIDTHS`, `DIALOG_HEADER`, `DIALOG_BODY`, `DIALOG_DESCRIPTION` |
| `PANEL_DIALOGO`, `PIE_DIALOGO`, `TITULO_DIALOGO`, `VELO_DIALOGO`              | `DIALOG_PANEL`, `DIALOG_FOOTER`, `DIALOG_TITLE`, `DIALOG_OVERLAY`     |
| `CAJA_CAMPO`, `CAJA_CAMPO_COMPUESTA`, `CAMPO_DESNUDO`, `CAMPO_INVALIDO`       | `FIELD_BOX`, `COMPOSITE_FIELD_BOX`, `BARE_FIELD`, `INVALID_FIELD`     |
| `TAMANOS_CAMPO`, `TamanoCampo`                                                | `FIELD_SIZES`, `FieldSize`                                            |
| `CajaProps`, `clasesDeCaja`, `clasesToggle`                                   | `BoxStyleProps`, `boxClasses`, `toggleClasses`                        |
| `inicialesDe`, `formatearTamano`, `tipoAceptado`, `aTextoHora`, `aTextoISO`   | `initialsOf`, `formatSize`, `acceptedType`, `toTimeText`, `toISOText` |
| `TemaDeSeccion`, `DentroDeToggleGroup`                                        | `SectionTheme`, `InsideToggleGroup`                                   |
| El campo `alfa` de `Color`, y `aHex`, `aCss`, `rgbAHsv`, `hsvARgb`            | `alpha`, `toHex`, `toCss`, `rgbToHsv`, `hsvToRgb`                     |
| Lo que devuelve `useFieldIds`: `idDescripcion`                                | `descriptionId`                                                       |

En `@calumet/elise-tables`, el tipo `MetaDeColumna` pasa a `ColumnMeta`.

Ningún componente, prop ni valor de prop cambia de nombre: lo que cambia son
constantes de clases, utilidades y tipos. Si solo usás componentes, no hay nada
que tocar.

### Cambia

- **Los 1050 identificadores internos** pasan también a inglés, en los siete
  paquetes. No cambia el comportamiento: son renombres.

- **Cinco atributos `data-*`** pasan a inglés, y con ellos sus selectores:
  `data-fila`, `data-guia`, `data-respaldo`, `data-sin-medir` y `data-visibles`
  son ahora `data-row`, `data-guide`, `data-fallback`, `data-unmeasured` y
  `data-visible`. Solo importan si los mirabas desde fuera.

## `@calumet/elise-ui` 0.24.0

Suben también `elise-alerts` 0.3.8 y `elise-toasts` 0.4.9, que no cambian por
dentro: dependen por caret y `^0.23.0` no alcanza a la 0.24.0.

### Corrige

- **La variante `outline` de `SidebarMenuButton`** ya estaba arreglada; ahora
  van las que faltaban: `<nav role="navigation">` era redundante en
  `Pagination`, el `<input type="file">` de `FileUpload` no tenía nombre
  accesible, y el tramo actual de `Breadcrumb` decía `role="link"` cuando su
  propia documentación dice que no es un enlace.

- **Dos recorridos cuadráticos**, en `TagInput` al pegar varias etiquetas y en
  el filtro de selección de la tabla.

- **Claves por índice** en las filas en modo lista de `Table`.

### Cambia

- **`Chip`, `Table` y `Combobox` sueltan piezas internas.** El botón de quitar,
  la medición de ancho, la franja de paginado y la lista de opciones pasan a ser
  componentes propios. Sin cambios de API ni de aspecto.

## `@calumet/elise-tables` 0.6.0

### Corrige

- **El filtro de columna se parte en uno por variante.** Era un despachador de
  220 líneas; ahora cada variante es su propio componente y solo pide los hooks
  que usa. Mismas cinco variantes y misma API.

## `@calumet/elise-i18n` 0.3.0

### Corrige

- **Los formateadores de `Intl` se reutilizan.** Cada llamada a `formatDate`,
  `formatNumber`, `formatCurrency` y `formatPercent` construía uno nuevo, que es
  la parte cara, y se llaman una vez por celda de tabla.

## `@calumet/elise-ui` 0.23.0

Suben también `elise-alerts` 0.3.7 y `elise-toasts` 0.4.8, que no cambian por
dentro: dependen por caret y `^0.22.0` no alcanza a la 0.23.0.

### Rompe

- **`AppShellNavItem` exige `href`.** Sin destino renderizaba un `<a>` que no se
  enfoca ni se activa con teclado, así que una entrada de navegación quedaba
  fuera del alcance de quien no usa ratón.

## `@calumet/elise-tables` 0.5.0

### Corrige

- **El encabezado ordenable no se anunciaba como control.** Ahora lleva
  `role="button"`, y los que no ordenan dejan de traer manejadores y `tabIndex`.

- **El filtro de selección no decía qué lista abre.** Le faltaba el
  `aria-controls` que `role="combobox"` pide.

## `@calumet/elise-linter` 0.8.0

### Agrega

- **28 de las 35 reglas de `jsx-a11y` en el preset `react`.** Las siete que
  quedan fuera están en [docs/linter.md](docs/linter.md) con el motivo: sus
  hallazgos en un catálogo de componentes son falsos positivos.

## `@calumet/elise-ui` 0.22.1

### Corrige

- **La variante `outline` de `SidebarMenuButton` no dibujaba su contorno.** La
  sombra pedía `hsl(var(--sidebar-border))`, pero esa variable ya es un color
  `oklch`, así que la declaración era inválida y el navegador la descartaba.

- **Dos clases de Tailwind que no hacían nada.** `text-md` no existe, y en el
  calendario `w-full` le ganaba el ancho a `size-auto`.

### Cambia

- **`class-variance-authority` se va del paquete.** Estaba abandonada desde
  noviembre de 2024 y la usaba un solo archivo. `SidebarMenuButton` declara sus
  variantes como el resto del catálogo.

## `@calumet/elise-linter` 0.7.0

### Agrega

- **`tailwind(entryPoint)`**, que valida las clases contra el tema del proyecto
  con `oxlint-tailwindcss`. El orden no entra ahí: lo arregla `sortTailwindcss`
  de Oxfmt, y encender los dos reportaría lo mismo dos veces.

## `@calumet/elise-ui` 0.22.0

Suben también `elise-alerts` 0.3.6, `elise-tables` 0.4.5 y `elise-toasts` 0.4.7,
que no cambian por dentro: dependen por caret y `^0.21.0` no alcanza a la 0.22.0.

### Cambia

- **El bundler pasa de tsup a tsdown**, que es el sucesor que el propio tsup
  recomienda desde que dejó de mantenerse. La API publicada es la misma, nombre
  por nombre, y el paquete sale un 15% más chico comprimido.

## `@calumet/elise-linter` 0.6.0

### Rompe

- **`typescript/no-explicit-any` pasa de apagada a error.** Venía apagada del
  config de ESLint y este repositorio no tiene ni un `any`, así que estaba
  apagada sin nada que tapar. Quien extienda el preset y sí los tenga, los verá.

## `@calumet/elise-ui` 0.21.2

### Corrige

- **El cajón del `AppShell` ya no puede quedar abierto en escritorio.** Su
  apertura se deriva del ancho en vez de sincronizarse con un efecto, así que
  por encima del breakpoint no hay overlay ni montando ya ancho.

## `@calumet/elise-ui` 0.21.1

### Corrige

- **El hueco de carga del `Sidebar` rompía la hidratación.** Sorteaba su ancho
  con `Math.random()`, así que el servidor y el cliente pintaban distinto. Ahora
  sale del `useId`, que es estable en los dos lados.

- **`useIsMobile` daba `false` en el primer render.** El valor llegaba de un
  efecto, que en el servidor no corre, y la pantalla saltaba de escritorio a
  móvil ya hidratada. Pasa a `useSyncExternalStore`, que sí tiene un valor para
  el servidor.

- **El `Carousel` rehacía el valor de su contexto en cada render**, así que todas
  sus partes se repintaban aunque no cambiara nada.

- **`Table` tenía un hook con nombre que no empieza por `use`.** React no puede
  comprobar las reglas de hooks dentro de una función así.

## `@calumet/elise-linter` 0.5.0

### Agrega

- **Cinco reglas de React en el preset `react`:** `set-state-in-effect`, `refs`,
  `purity`, `rules-of-hooks` y `jsx-no-constructed-context-values`. Quien
  extienda el preset las hereda.

## `@calumet/elise-linter` 0.4.0

### Rompe

- **El formato pasa de Prettier a Oxfmt.** El export `./prettier` desaparece y
  en su lugar queda `./oxfmt`, que se esparce porque Oxfmt no tiene `extends`:

  ```ts
  import { defineConfig } from "oxfmt";

  import formato from "@calumet/elise-linter/oxfmt";

  export default defineConfig({ ...formato });
  ```

  Formatea lo mismo que Prettier: TypeScript, JSX, JSON, Markdown, CSS y YAML.
  Lo que iba en `.prettierignore` va en `ignorePatterns`.

### Agrega

- **El orden de imports vuelve, ahora con `sortImports` de Oxfmt.** Es lo que
  reemplaza a `import/order`, que se había perdido en la 0.3.0. Mueve líneas
  enteras entre grupos y no toca los nombres dentro de un import, ni borra uno
  sin usar, ni fusiona dos del mismo módulo.

## `@calumet/elise-linter` 0.3.0

### Rompe

- **La configuración pasa de ESLint a Oxlint.** ESLint 9 llegó al fin de su
  soporte el 6 de agosto de 2026. `configs.base`, `configs.react` y
  `configs.tailwind` desaparecen, y con ellos el export raíz del paquete; en su
  lugar salen dos objetos que se extienden desde `oxlint.config.ts`:

  ```ts
  import { defineConfig } from "oxlint";

  import { base } from "@calumet/elise-linter/oxlint";

  export default defineConfig({ extends: [base] });
  ```

  `react` es el otro. Va en `oxlint.config.ts` y no en `.oxlintrc.json` porque
  el formato JSON no resuelve imports de paquetes, así que pide Node 22.18 o 24
  en adelante. El preset de Tailwind no tiene reemplazo todavía.

- **`import/order` ya no se comprueba.** Oxlint no la va a implementar, porque
  ordenar imports es formato. Vuelve en la 0.4.0 con `sortImports` de Oxfmt.

## `@calumet/elise-ui` 0.21.0

Suben también `elise-alerts` 0.3.5, `elise-tables` 0.4.4 y `elise-toasts` 0.4.6,
que no cambian por dentro: dependen de `elise-ui` por rango de caret y `^0.20.0`
no alcanza a la 0.21.0.

### Agrega

- **`FileField`, el campo de un archivo para un formulario de ajustes.** Ocupa
  una fila: miniatura, nombre, peso y el botón de subir o reemplazar, con
  «Quitar» junto al rótulo. Entrega el `File` por `onChange` y nada más; subirlo
  es de la app, y `progress` es por dónde vuelve ese estado. Soltar encima
  funciona, y se marca solo cuando ya hay algo encima.

  `FileUpload` se queda donde estaba, para adjuntar varios de una. Este es para
  cuando el archivo es un ajuste: el logo de un portal entre el nombre y el
  color, donde una zona de arrastre de 130px se lleva la sección.

## `@calumet/elise-ui` 0.20.0

Suben también `elise-alerts` 0.3.4, `elise-tables` 0.4.3 y `elise-toasts` 0.4.5,
que no cambian por dentro: dependen de `elise-ui` por rango de caret y `^0.19.0`
no alcanza a la 0.20.0.

### Agrega

- **`ValueField`, el campo cuyo valor es un registro.** Lo resume en sitio, en
  varias líneas con un lápiz al costado, y lo edita en un `Dialog` aparte; sin
  valor es una fila que lo abre. El resumen llega en `lines`, ya formateado, y
  los campos del registro van como hijos. Con `onClear` aparece «Vaciar» junto
  al rótulo.

  Es para lo que aplanado no se lee: una dirección son cuatro campos y un banner
  siete, y una lista de tres deja veintiún controles seguidos.

- **`Field` acepta una `action` a la altura del rótulo,** para lo que actúa
  sobre ese campo y no cabe dentro del control. Lo que actúa sobre el grupo
  sigue en las `actions` de `Section`.

## `@calumet/elise-ui` 0.19.0

Suben también `elise-alerts` 0.3.3, `elise-tables` 0.4.2 y `elise-toasts` 0.4.4,
que no cambian por dentro: dependen de `elise-ui` por rango de caret y `^0.18.0`
no alcanza a la 0.19.0.

### Agrega

- **Una pantalla de ajustes no tenía cómo avisar de cambios sin guardar.** El
  guardado vivía en un botón al pie, y con cinco secciones ese pie queda varias
  pantallas por debajo del primer campo: quien cambia el color primario arriba
  pierde de vista el único control que lo aplica, y nada en la pantalla le dice
  que el cambio sigue sin guardarse. Deshacer tampoco tenía vía, salvo recargar
  y llevarse por delante todo lo demás que se hubiera editado.

  `SaveBar` aparece mientras `dirty` y se lleva las dos salidas a una franja
  fija arriba. Va sobre la superficie invertida, la misma del toast, porque es
  una capa encima de la pantalla y no una sección suya. El botón del pie se
  queda donde estaba: la barra avisa, no lo sustituye.

  ```tsx
  const form = useZodForm(esquema);

  <SaveBar
    dirty={form.formState.isDirty}
    saving={form.formState.isSubmitting}
    onSave={form.handleSubmit(guardar)}
    onDiscard={() => form.reset()}
  />;
  ```

  **Lo sucio entra como booleano y no sale de un contexto de formulario.** Con
  un contexto, la barra tendría que depender de `react-hook-form`, que no es
  dependencia de este paquete, y quedaría inservible en un formulario que no use
  `useZodForm`. Con el booleano no hace falta nada: `useZodForm` devuelve el
  `UseFormReturn` de react-hook-form, así que `formState.isDirty` ya está ahí.

  **Descartar destruye lo editado, así que pasa por `AlertDialog`** y no por el
  botón a secas, como fija `reglas-ui.md#14-contarle-algo-al-usuario`.

  **Dentro del marco va `AppShellSaveBar`,** que ocupa el sitio del buscador y
  deja a los lados el botón del cajón y las acciones, que siguen haciendo falta
  mientras se edita. No se lleva la fila entera: con la fila la barra tapaba la
  cuenta y los avisos, y en estrecho se comía el ancho completo.

  Lleva la misma receta que el resto de las piezas de la cabecera, `bg-card`
  bajo el tema oscuro más el contorno, porque contra un fondo casi negro la
  diferencia de luminosidad no alcanza a dibujar la caja y lo que la define es
  el borde. Al apretar el ancho el rótulo cede y se recorta, y los
  botones no: lo que decide si cabe es lo que quede entre el botón del cajón y
  las acciones, no el ancho de la ventana, así que no hay breakpoint de por
  medio.

  **`retain` cubre la mitad que es del navegador**: cerrar la pestaña, recargar
  o escribir otra dirección. Ahí manda `beforeunload`, que pinta su propio
  diálogo con su propio texto y no se puede sustituir. Se engancha solo mientras
  haya algo que perder, porque un `beforeunload` puesto siempre le quita a la
  pestaña el bfcache. Viene apagado.

  La otra mitad, navegar dentro de la aplicación, no tiene evento que valga
  porque el enrutado es de cada app: esa la conecta la pantalla con su propio
  enrutador, leyendo el mismo `dirty` que ya le pasa a la barra.

## `@calumet/elise-ui` 0.18.0 y `elise-alerts` 0.3.2

Suben también `elise-tables` 0.4.1 y `elise-toasts` 0.4.3, que no cambian por
dentro: dependen de `elise-ui` por rango de caret y `^0.17.0` no alcanza a la
0.18.0.

### Rompe

- **`AlertDialogAction` y `AlertDialogCancel` traen el aspecto de `Button`
  puesto,** sólido el que confirma y `outline` el que descarta, y aceptan
  `variant`, `size` y `tone`. Eran el primitivo de Radix sin una sola clase, así
  que sueltos salían como texto pelado. Con `asChild` no cambia nada: ahí las
  clases no se ponen y el aspecto lo sigue poniendo el hijo.

### Cambia

- **`buttonVariants` acepta `tone`.** Sin él, reusar el aspecto del botón fuera
  de `Button` daba siempre el primario.

### Corrige

- **Un diálogo sin cuerpo pintaba dos filetes.** Con la cabecera y el pie
  pegados, cada uno dejaba el suyo. El pie se queda sin el de arriba cuando va
  justo después de una cabecera. Vale para `Dialog`, `AlertDialog` y `Sheet`.

## `@calumet/elise-ui` 0.17.0 y `elise-tables` 0.4.0

Suben también `elise-icons` 0.2.2, `elise-forms` 0.1.4, `elise-linter` 0.2.1,
`elise-alerts` 0.3.1 y `elise-toasts` 0.4.2. Las dos últimas no cambian por
dentro: dependen de `elise-ui` por rango de caret, y `^0.16.2` no alcanza a la
0.17.0, así que sin republicarlas quedarían pidiendo una versión que ya no es la
última y un consumidor se instalaría dos copias del design system.

### Rompe

- **`DataTable` pasa a TanStack Table v9.** Lo que cambia está en las columnas,
  que las escribe quien consume el paquete:

  | antes                       | ahora                    |
  | --------------------------- | ------------------------ |
  | `sortingFn: "alphanumeric"` | `sortFn: "alphanumeric"` |
  | `ColumnDef<Fila, string>[]` | `ColumnDef<Fila>[]`      |
  | `<DataTable<Fila, string>>` | `<DataTable<Fila>>`      |

  **El valor de celda sale del arreglo de columnas.** La v8 lo llevaba como
  segundo genérico y por dentro lo resolvía a `any`, porque un arreglo de
  columnas tiene tantos tipos de valor como columnas y uno solo nunca describió
  ninguno. En la v9 el arreglo se tipa sin él y cada columna conserva el suyo en
  su `accessorFn`, que es donde siempre estuvo. Una columna suelta lo sigue
  aceptando: `ColumnDef<Fila, string>` vale para tipar una, no para el arreglo.

  **La fila tiene que ser un objeto.** El `RowData` de la v9 es
  `Record<string, any> | Array<any>`, donde el de la v8 era `unknown`. Una tabla
  de primitivas no compila.

  **Solo se registran las funciones de orden y filtro que el `auto` puede
  elegir**, que son las que deciden una columna que no pide ninguna: `datetime`,
  `alphanumeric` y `text` para ordenar, y seis para filtrar según el valor sea
  texto, número, booleano, arreglo, fecha u objeto. La v9 deprecó los registros
  completos, y un nombre solo resuelve si su función está registrada. Una
  columna que quiera otra de las incorporadas pasa la función por referencia en
  su `filterFn` o su `sortFn`, que la v9 acepta sin registro de por medio; el
  registro existe solo para poder nombrarla con un string.

  No cambia nada del marcado ni de `meta.filterVariant`, que es lo que decide
  qué filtro dibuja la barra.

- **`Calendar` sigue a react-day-picker 10.** Sus props son las de `DayPicker`,
  así que lo que la 10 retira viaja hasta acá. La 10 quita lo que la 9 dejó
  deprecado, y lo que Elise usa por dentro ya estaba en la forma nueva, así que
  esto solo alcanza a quien le pasara una de las viejas:

  | antes                   | ahora                                     |
  | ----------------------- | ----------------------------------------- |
  | `fromMonth`, `fromYear` | `startMonth`                              |
  | `toMonth`, `toYear`     | `endMonth`                                |
  | `fromDate`, `toDate`    | `hidden` con `before` / `after`           |
  | `initialFocus`          | `autoFocus`                               |
  | `components.Button`     | `PreviousMonthButton` / `NextMonthButton` |

  En `classNames` también se fueron las claves viejas: `table` es `month_grid`,
  `nav_button` se parte en `button_previous` y `button_next`, `day_selected` es
  `selected` y `day_disabled` es `disabled`.

### Cambia

- **Sube el piso de las dependencias.** Radix al día en veinte de las veintiocho que
  usa el paquete, `react-day-picker` a la 10, `lucide-react` a la 1.46,
  `tailwind-merge` a la 3.7, y en `elise-forms` `zod` a la 4.6 con
  `react-hook-form` a la 7.88. Son dependencias normales y no peers, así que no
  hay nada que instalar a mano.

- **El `meta` de una columna ya no necesita ampliar un módulo ajeno.** La v9
  trae una ranura de solo tipo por tabla, así que `MetaDeColumna` se declara
  donde se arma la tabla en vez de con un `declare module` sobre `ColumnMeta` de
  TanStack, que es lo que JSR rechaza. Para quien consume el paquete no cambia
  nada: el `meta` sigue llegando tipado al importar `ColumnDef` desde acá.

### Corrige

- **`useZodForm` dejó de compilar sus tipos al subir `@hookform/resolvers`.** De
  la 5.4 a la 5.9 el resolver cambió su sobrecarga de Zod 4 por una que encaja
  por forma, y un `ZodType` de Zod 4 encaja también en la de Zod 3, que está
  declarada antes y devuelve el tipo de la restricción en vez del del esquema.
  El hook acota ahora contra el `$ZodType` de `zod/v4/core`, que es la
  interfaz que Zod 4 publica para quien escribe librerías y no lleva las
  propiedades por las que encajaba en la sobrecarga vieja. Se importa de ese
  subpath y no de `zod` porque Zod lo pide así: `zod` apunta al major que tenga
  instalado la aplicación, y `zod/v4/core` es un enlace fijo a la 4 que
  sobrevive al siguiente. La entrada y la salida del esquema se siguen
  distinguiendo igual.

## `@calumet/elise-ui` 0.16.2

### Corrige

- **Un panel con varios grupos de enlaces había que armarlo por fuera.** El
  rótulo, la caja de cada columna, el reparto en rejilla y los huecos salían del
  código de quien montaba el menú, y con eso el rótulo terminaba leyéndose como
  un enlace apagado. Lo resuelve `NavigationMenuGroup`, que toma el rótulo en
  `label` y deja al panel repartir: en columnas donde es ancho, apilado donde
  no. `NavigationMenuLabel` sigue disponible suelto.

- **En el cajón de móvil no había forma de decir a dónde lleva un enlace.**
  `NavigationMenuLink` acepta ahora `description`, una segunda línea en tono
  atenuado y un escalón por debajo del rótulo, como la de `Checkbox`. Es lo que
  convierte una lista de enlaces sueltos en algo con jerarquía.

- **Una sección desplegada de `NavigationMenu` no se cerraba pulsando su propio
  disparador.** Solo la cerraba abrir otra, así que el cajón de móvil se quedaba
  abierto sin forma de volver a la lista de secciones. Radix alterna en la raíz,
  pero el `onItemSelect` de un `Sub` asigna el valor sin compararlo con el que
  había, y las dos secuencias verticales del componente cuelgan de un `Sub`: el
  cajón de móvil y el grupo «Más» del escritorio. Ahora el disparador corta ese
  `onItemSelect` y vacía la secuencia él mismo. Pasaba también en el grupo de
  escritorio, que la incidencia no mencionaba.

- **`NavigationMenuToggle` no caía a plomo con la marca de su cabecera.** Su
  caja mide 36px alrededor de un glifo de 20, así que el icono cerraba 8px por
  dentro de donde abría la marca, y el descuento lo tenía que poner quien lo
  montaba. Ahora lo trae puesto; `className="me-0"` lo anula donde el botón no
  quede contra el borde.

- **El botón de navegación de `AppShellHeader` no caía a plomo con el resto de
  la cabecera.** Su caja mide 32px alrededor de un glifo de 20, así que el icono
  abría a 22px mientras la marca y las demás bandas abrían a 16. La cabecera le
  baja ahora esos 6px al relleno de ese lado mientras el botón está, y el glifo
  cae en la línea de las otras bandas.

- **En el cajón de móvil el fondo de hover salía pegado al rótulo y con las
  esquinas cortadas.** Las filas llevaban el relleno a cero para que el rótulo
  cayera a plomo con la marca de la cabecera. Ahora lo recuperan y el cajón
  sangra lo mismo, así que el rótulo sigue en su línea y la pastilla lo rodea.
  La sangría va en el cajón y no en su lista: el cajón recorta para poder
  animarse, y desde dentro le comía las esquinas a la pastilla. En lugar de los
  filetes va un hueco entre filas, que un filete cruzando una pastilla la
  convierte en una banda.

- **En el cajón, una sección y sus hijos se veían iguales.** Los dos iban al
  mismo cuerpo y al mismo peso, así que el despliegue se leía como una lista
  plana. La sección pasa a semibold, su caret de 12 a 16px, y las filas de
  segundo nivel se aprietan de 44 a 36px de alto.

- **El cierre de `Alert` pintaba su fondo de hover fuera del relleno de la
  barra.** Alineaba el glifo con un margen negativo, que le sacaba la caja 6px
  por fuera del canto. Ahora es la barra la que se acomoda cuando el cierre
  está: el glifo queda en el mismo sitio y la caja, dentro.

Un botón de icono que pongas vos contra el borde de un contenedor con relleno
se acomoda igual, bajándole al relleno de ese lado la holgura de la caja. La
regla, con el porqué de no hacerlo con un margen negativo, está en
[reglas-ui.md](docs/reglas-ui.md).

## `@calumet/elise-ui` 0.16.1

### Corrige

- **Un `Separator` dentro de la franja invertida salía como una raya blanca.**
  Un divisor de este sistema vive entre 1.15 y 1.35 de contraste contra su
  superficie; dentro de la franja estaba en 14.07 en el tema claro, porque la
  línea sale de `--border` y la rampa de líneas de la raíz está calibrada contra
  superficies claras. Ahora la franja declara también su rampa, con los mismos
  pasos espejados: el divisor queda en 1.30, donde `--border` queda sobre
  `--card`. Los tokens son `--inverse-border-subtle`, `--inverse-border`,
  `--inverse-input` e `--inverse-border-strong`.

- **En el riel de navegación, un `Separator` corriente era casi invisible.**
  Dibujaba con `--border`, que sobre el riel mide 1.06. El riel reapunta ahora
  `--border` a `--sidebar-border`, la línea que ya tenía: 1.15.

## `@calumet/elise-ui` 0.16.0 y `elise-toasts` 0.4.1

### Agrega

- **La franja invertida y el riel de navegación llevan su propia escala de
  texto.** `--muted-foreground` está calibrado contra las superficies de la raíz
  y encima de esas dos se sale de la escala. Ahora cada una declara su par en el
  propio elemento, así que `Text tone="muted"` y `text-muted-foreground`
  resuelven contra la superficie sin que el componente sepa dónde está, igual
  que dentro de `data-theme="dark"`. Los tokens nuevos son
  `--inverse-muted-foreground` y `--sidebar-muted-foreground`, y las listas de
  clases salen como `SUPERFICIE_INVERSA` y `SUPERFICIE_SIDEBAR` desde
  `@calumet/elise-ui/box`.

  | texto secundario sobre   | antes | ahora |
  | ------------------------ | ----- | ----- |
  | `--inverse`, tema claro  | 3.29  | 5.48  |
  | `--inverse`, tema oscuro | 5.43  | 5.43  |
  | `--sidebar`, tema claro  | 4.52  | 5.28  |
  | `--sidebar`, tema oscuro | 6.46  | 6.46  |

- **`Box background="inverse"`,** que faltaba en la lista de superficies.

- **La franja lleva también la tinta de estado.** Un icono de éxito o de error
  encima se pintaba con el relleno sólido, que está hecho para llevar texto
  blanco encima y no para ser tinta: ninguno de los cuatro llegaba al 3:1 de un
  gráfico, y el de información quedaba en 1.07 en el tema claro. La superficie
  reapunta los `--*-subtle-foreground` a `--inverse-info`, `--inverse-success`,
  `--inverse-warning` e `--inverse-danger`, que son los valores con los que el
  tema oscuro pinta la tinta de estado. Los cuatro quedan entre 9.3 y 12.0.

### Corrige

- **El riel de navegación tenía el texto tenue a dos centésimas del mínimo.** Es
  la más oscura de las superficies claras, así que era la que marcaba el techo
  de `--muted-foreground`: 4.52 sobre 4.5. El rótulo de sección, la entrada no
  activa, el contador y la acción de una entrada usan ese tono.

- **La descripción de un toast se atenuaba con una opacidad inventada.** Estaba
  en `text-inverse-foreground/75`, que mide 9.87 de contraste: casi lo mismo que
  el título, así que los dos niveles de texto se leían igual. Ahora sale del
  token y queda en 5.48. Lo mismo con el aspa, que estaba en `/70`.

- **El icono de un toast de información era invisible en el tema claro.** Se
  pintaba con `--primary`, que sobre la franja mide 1.07.

## `@calumet/elise-ui` 0.15.2

### Corrige

- **El panel entraba desde fuera de la pantalla.** El sitio del panel se pone
  desde JS, en `left`, pero el panel llevaba una duración de animación sin decir
  qué propiedad transicionar, y el valor por defecto de `transition-property` es
  `all`: `left` también se transicionaba, desde 0, así que el panel arrancaba en
  el borde de su sección y se arrastraba hasta su sitio durante 140ms. En una
  sección pegada al canto eso son 123px fuera de la pantalla y barra de
  desplazamiento, cada vez que se abre. Es lo que la 0.14.5 tapaba con
  `overflow-x: clip`, lo que la 0.15.1 no arregló, y por lo que se veía tanto al
  pararse en la última sección como al pasar entre dos. Ahora el panel no
  transiciona nada; su animación de entrada conserva la misma duración.

  Medido en WebKit y en Chromium, parándose en cada sección y cambiando entre
  todas las vecinas en los dos sentidos, a 1180 y a 1040: 0 cuadros con barra de
  desplazamiento de 1923, y el panel nunca cruza el borde.

- **El panel se pegaba al canto de la barra.** Cuando se arrima para caber, se
  detiene 6px antes, el mismo hueco que lo separa de la barra por arriba.

## `@calumet/elise-ui` 0.15.1

### Corrige

- **El recorte de la 0.14.5 se llevaba por delante los paneles.** El
  `overflow-x: clip` de la raíz cortaba la sombra y las esquinas del panel de
  una sección pegada al borde, y en Safari los menús se abrían un instante y se
  cerraban. Se quita el recorte: en vez de tapar lo que se sale, los paneles ya no se
  deslizan de lado al cambiar de sección, así que ninguno cruza el borde.
  Siguen con su fundido, su escala y su entrada desde arriba. Medido en WebKit
  y en Chromium, cambiando entre las ocho secciones una a una: 0 desborde de
  página, que es lo que arreglaba la 0.14.5.

- **El grupo se colocaba al revés que el resto.** Abría anclado por su derecha
  y se iba hacia la izquierda, en vez de arrimarse hacia dentro solo lo que
  hiciera falta, como hace cualquier sección cerca del borde. Ahora usa la
  misma alineación que las demás.

## `@calumet/elise-ui` 0.15.0

### Rompe

- **`ThemeScope` lleva al panel lo que va en `theme`, y ya no su `className`.**
  La caja se queda en `className` y el tema pasa a `theme`. Repintado entero, el
  `className` metía en el panel lo que era de la sección: un `p-5` corría las
  bandas de la cabecera y del pie 20px hacia adentro, y ahí ya no llegaban al
  borde. Quien tenga el tema en `className` lo mueve a `theme`.

- **El disparador de la cuenta marca `data-slot="user-menu"`,** que antes era
  `app-shell-user-menu`.

### Agrega

- **`UserMenu`, en `@calumet/elise-ui/user-menu`.** El menú de la cuenta no
  depende de ningún contexto, así que la cabecera de un portal lo monta sin un
  `AppShell` alrededor. `AppShellUserMenu` es este mismo componente y sigue
  exportándose desde `app-shell`.

- **`variant="avatar"` deja el avatar suelto en cualquier ancho,** para una
  cabecera que decida su propio corte. Por defecto, `variant="name"` dibuja la
  píldora con el nombre y la pliega al avatar donde no cabe, como hasta ahora.

- **Las iniciales salen del nombre.** `initials` pasa a ser el respaldo para
  cuando las que salen no sirven. El helper está suelto como `inicialesDe` en
  `@calumet/elise-ui/avatar`: se salta las partículas y los espacios de más, así
  que «María de los Ángeles Pérez» da «MP» y «Juan» da «J».

### Corrige

- **El cierre del `Collapsible` frenaba y terminaba de un salto.** La animación
  lleva la altura a cero, pero en `border-box` una caja no mide menos que su
  relleno: con `pt-3` se quedaba en 12px hasta que el primitivo la escondía.
  Ahora el relleno vertical va con la altura, en el `Collapsible` y en el
  `Accordion`. Medido, el cierre pasa de 65px a 0 sin escalón.

- **El disparador del `MultiComboboxField` medía distinto con fichas y sin
  ellas:** 40px puestas y 36px vacío, en un `size="md"` que es de 36. Traía un
  alto propio que ya no hacía falta, porque la fila de fichas no envuelve. Ahora
  mide lo que su tamaño en los dos estados.

## `@calumet/elise-ui` 0.14.5

### Corrige

- **Un panel a ras del borde sacaba barra de desplazamiento al cambiar de
  sección.** Los paneles entran y salen deslizando 2rem de lado, y el de una
  sección pegada al borde derecho cruzaba el viewport durante la animación: la
  página ganaba barra horizontal, y con barras clásicas también vertical, por
  unos cuadros. `NavigationMenu` lleva ahora `overflow-x: clip`, que recorta de
  lado sin tocar lo vertical. Medido con un panel 26px fuera del borde: el
  desborde de la página pasa de 26 a 0 y el panel sigue a la vista debajo de la
  barra.

## `@calumet/elise-ui` 0.14.4

### Corrige

- **Con HTML del servidor, la fila se veía entera hasta hidratar.** La cuenta
  de secciones que caben solo existe en el cliente. Ahora `NavigationMenu` deja
  al final un `<script>` inline que reparte la fila al parsear, antes de pintar,
  y `NavigationMenuList` arranca de esa cuenta: el DOM tras el script y tras
  hidratar es el mismo, píxel a píxel. Para eso lo agrupado queda en la fila con
  `hidden` en vez de desmontarse, y el grupo es siempre el último `li`. Lo que
  comparta línea con la fila va dentro de `NavigationMenu`; con CSP, pasale
  `nonce`.

## `@calumet/elise-ui` 0.14.3

### Corrige

- **Dentro de una fila flex, la fila medía el sitio sobre la caja de Radix y se
  desbordaba.** El sitio salía de la caja que Radix pone alrededor de la fila, y
  esa caja, como item de una fila flex, no se encoge por debajo de su contenido
  ni crece más allá de él: mide lo que la fila ocupa y nunca lo que le queda.
  Medido en una cabecera con la marca a un lado y los accesos al otro, la caja
  se quedaba en 893px mientras la fila iba de 1050 a 650: con 87px libres no
  reabría nunca, y a lo estrecho se salía hasta 313px. Es la forma que obliga a
  poner la fila en una fila flex, y es la que se ve en un portal de verdad.

  La caja no sale en el árbol de quien la usa, así que la estila la raíz con
  `:has()`: toma el sitio que le queda y se deja encoger. Barrida de 1150 a 500
  y de vuelta en pasos de 4px: la cuenta sigue al ancho en los dos sentidos, de
  7 secciones a 2 y de 2 a 7, y nada sobresale más de los 10px del `-mx-2.5`.

- **Los anchos guardados no se rehacían al cambiar los rótulos.** Se medían una
  vez, así que un cambio de idioma con el grupo puesto contaba con los anchos
  del idioma anterior, y lo mismo pasaba con la tipografía que llega tarde.
  Ahora, si a las secciones a la vista les cambió el ancho, se muestran todas y
  se vuelven a medir. Medido: con rótulos más largos la fila pasa de 7 a 4 y al
  volver, a 7.

- **Antes de hidratar se veía la fila entera.** El recorte de la fila sin medir
  solo servía si la caja la recortaba, y en una fila flex no lo hacía. Ahora,
  sin medir, las secciones que no caben pasan a una segunda línea que no se ve:
  el primer pintado muestra enteras las que caben, y la hidratación solo añade
  el grupo y quita, como mucho, una.

- **El reparto tiene un tope de verdad.** Tres reaperturas seguidas sin que
  pase nada por fuera son la fila mordiéndose la cola, y ahí se para. Con una
  transición al lado que no cruza ningún umbral, 0 filas rehechas; antes, 8.

- **El despliegue de móvil cae debajo en una fila flex con `flex-wrap`.** Lleva
  `order-last basis-full`, que en un bloque no cambia nada. Sin `flex-wrap`, se
  queda en la línea, como antes.

La cabecera de la vitrina tiene ahora la marca, la fila y los accesos en una
misma línea, que es la forma que fallaba.

## `@calumet/elise-ui` 0.14.2

### Corrige

- **La fila no contaba el relleno que no estuviera en la raíz.** El sitio salía
  de `NavigationMenu`, así que un relleno puesto en un contenedor de en medio,
  que es como se arma cualquier cabecera, no se le descontaba: medido en una
  cabecera con `px-10` por dentro, contaba 1100px de sitio cuando los reales eran
  1020, no agrupaba nunca y la fila se salía por la derecha con barra de
  desplazamiento en la página. En un barrido de 226 anchos, 51 con barra. Ahora
  el sitio sale de la caja contra la que se resuelve el ancho de la fila, que
  incluye cualquier relleno de por medio.

  La cabecera de la vitrina tenía el relleno en la raíz, que es el único caso en
  el que esto no se veía; ahora lo lleva por dentro, como una de verdad. Con ese
  cambio, la versión anterior se sale en 44 de 61 anchos y esta en ninguno.

## `@calumet/elise-ui` 0.14.1

### Corrige

- **El reparto de secciones de la fila no tenía tope.** Cada cuenta pedía otra
  para medir el ancho del grupo, y nada cortaba la cadena: con cualquier cosa
  animada al lado de la barra la fila se rehacía entera cuadro a cuadro, y la
  cadena podía llegar al «Maximum update depth» de React. Medido, con una
  transición al lado: 58 filas rehechas en 6s, ahora 2. La cuenta se rehace solo
  cuando la anterior se hizo a ciegas (sin el ancho del grupo, o con todas
  mostradas para medirlas), y las dos condiciones se apagan solas.

- **El sitio disponible dependía de la propia cuenta.** Puesta como item
  flexible, la barra crecía con lo que llevaba dentro: medido, 1004px con las
  nueve secciones a la vista y 940 con el grupo, así que la decisión se mordía la
  cola. La raíz lleva ahora `min-w-0` y no la estira su contenido.

- **El ancho del grupo ya no se estima.** Arrancaba en 96 cuando el real son 65,
  y esa estimación solo se corregía con la pasada que ahora tiene tope.

- **En móvil se veía la fila de escritorio hasta que hidrataba.** Qué rama se
  pintaba lo decidía `useIsMobile`, que en el servidor no puede saber el ancho y
  devuelve `false`: medido con el HTML del servidor y sin JS a 390px, el teléfono
  pintaba la fila con los nueve rótulos, 36px de alto, y la cabecera medía 105px
  en vez de 69. Ahora las dos ramas se pintan siempre y decide el CSS, que es lo
  que hace falta para que el primer pintado ya sea el bueno.

  El disparador de respaldo, el que dibuja la fila cuando no pusiste un
  `NavigationMenuToggle`, se esconde por la misma razón con `:has()` y no
  contando disparadores en un contexto: en el servidor tampoco se sabe todavía
  cuántos hay. `NavigationMenu` deja de exponer ese contexto.

## `@calumet/elise-ui` 0.14.0

`ThemeScope` solo llevaba clases al panel, así que un tema declarado en
variables se quedaba en la sección. Un color de marca que sale de la base de
datos no se conoce cuando se compila el CSS y no se puede escribir como clase,
que es justo el caso para el que se hizo `ThemeScope`.

### Rompe

- **`useThemeScope` devuelve `{ clases, variables }` y ya no un `string`.** Quien
  lo use para llevar el tema a un panel propio pasa de `cn(tema, …)` a
  `cn(tema.clases, …)` más `style={{ ...tema.variables, ...style }}`.

### Cambia

- **`ThemeScope` lleva al panel también las variables escritas en el elemento,**
  vengan por `style` o por `applyTheme(tema, elemento)`. Las lee del elemento y
  no del `style` que recibe, así que da igual cuándo se escriban: si el color
  llega tarde, los paneles ya abiertos se repintan.

## `@calumet/elise-ui` 0.13.0

### Cambia

- **Nuevo `ThemeScope`, para que un tema por sección alcance a sus overlays.**
  Un `Dialog`, un `Popover` o un menú se monta en `body` por un portal, así que
  salía de la sección y se pintaba con el tema de la página. Lo que hay dentro de
  un `ThemeScope` se lleva el tema al panel sin mover el portal, que moverlo lo
  dejaría a merced del `overflow` y del `transform` de la sección.

  Alcanza a los trece paneles que salen por portal: `Dialog`, `AlertDialog` y
  `Sheet` con sus velos, `Popover`, `Select`, `Tooltip`, `DropdownMenu`,
  `Menubar` y `ContextMenu` con sus submenús. Sin `ThemeScope` alrededor no
  cambia nada.

## `@calumet/elise-ui` 0.12.2

### Corrige

- **La fila se quedaba compactada con sitio de sobra.** Los anchos de las
  secciones se medían una sola vez y quedaban congelados en cuanto aparecía el
  grupo, así que una medida tomada en mal momento (antes de que cargara la
  tipografía, o con la cabecera todavía estrecha) no se corregía nunca. Ahora se
  vuelven a medir cuando `document.fonts.ready` resuelve y cuando aparece más
  sitio que en la cuenta anterior.

  El sitio, además, vuelve a salir de la barra y no de la fila: a la fila la
  encoge su propio contenido cuando algo de arriba se ajusta a ella, y entonces
  la cuenta se muerde la cola.

- **Con render en servidor, la fila ya no asoma una barra de desplazamiento**
  hasta que hidrata: hasta la primera medida recorta en vez de desbordarse.

- **El grupo cambiaba de ancho según la sección que se abriera.** El panel de
  una sección desplegada contaba para el ancho de su contenedor, así que abrir
  una con un rótulo largo ensanchaba el grupo entero y el salto se veía: medido,
  de 256 a 275 en la vitrina. Ahora ese panel se mide a lo ancho por su
  contenedor y no por lo que lleva dentro, así que el grupo no se mueve.

  Como consecuencia, un rótulo largo dentro del grupo o del despliegue de móvil
  se parte en dos renglones en vez de estirar el panel.

## `@calumet/elise-ui` 0.12.1

### Corrige

- **El despliegue de móvil se encogía a su contenido.** `NavigationMenuList` le
  pasaba al panel el `className` de la fila, y un `flex` ahí dentro deja el
  submenú al ancho de su rótulo más largo: medido, 134px dentro de una barra que
  medía 352px. El panel ya no toma ese `className`, que describe una fila y no
  una columna.

  Con eso, **el relleno horizontal va en `NavigationMenu` y no en la fila**: el
  despliegue lo hereda, y así sus rótulos caen a plomo con los de la fila.

## `@calumet/elise-ui` 0.12.0

El realce al apuntar salía de un color fijo, y un color fijo da un salto
distinto en cada superficie: una tarjeta de KPI saltaba 0.114 de luminosidad y
un botón fantasma sobre el lienzo, 0.008. Ahora es una capa, y el salto es el
mismo en todas partes.

### Cambia

- **Nuevos `--state-hover` y `--state-active`,** que no son un fondo sino un
  velo encima de lo que haya debajo: negro al 3% y 6% en claro, blanco al 5% y
  9% en oscuro. Los porcentajes salen de reproducir el salto que ya daba la fila
  de tabla apuntada.

- **Pasan a usarlo los 159 elementos que se realzaban con un color fijo:** lo
  que usaba `--muted` como apuntado, pulsado, resaltado de menú o marca de
  desplegable abierto; la X de un `Chip`, que iba a `--border`; los botones de
  paginar, que iban al relleno terciario; y `Clickable`, que era el caso más
  llamativo.

  Medido en el catálogo, en luminosidad OKLCH:

  |                                | apuntado claro | apuntado oscuro | pulsado claro | pulsado oscuro |
  | ------------------------------ | -------------- | --------------- | ------------- | -------------- |
  | `Clickable` antes              | 0.114 a 0.130  | 0.139 a 0.183   | ~0.15         | ~0.21          |
  | `--muted` como apuntado, antes | 0.008 a 0.024  | 0.046 a 0.092   | igual         | igual          |
  | paginación antes               | 0.071          | 0.067           | 0.095         | 0.101          |
  | ahora, los tres                | 0.024          | 0.053           | 0.045         | 0.091          |

  El mismo token daba once veces más contraste en oscuro que en claro. El velo
  además se comporta igual sobre cualquier superficie: sobre la tarjeta 0.023,
  sobre el lienzo 0.022 y sobre una superficie tenue 0.022, donde el color fijo
  daba 0.024, 0.008 y 0.

Se quedan como estaban los realces con color propio, que son otra cosa: el
relleno de un botón de tono va a su `-hover` (0.038 a 0.048 en los dos temas),
la barra lateral tiene su propia escala porque es una región con su tema, y la
zona de soltar ficheros se tiñe de `--accent`.

## `@calumet/elise-ui` 0.11.0

`NavigationMenu` se rehace para la barra principal de un sitio. La del portal de
escuelas de COMA, con nueve secciones, se salía 305px del viewport a 768.

### Rompe

- **La fila deja de ser una caja.** Traía `border`, `bg-background` y `p-1`, que
  en una cabecera se ve como un control metido dentro de otro.

- **El disparador arranca en `foreground` y no en `muted-foreground`,** que es
  el trato de un enlace secundario y no el de la navegación principal.

- **El panel pierde el tope de 384px,** contra el que se apretaba cualquier
  megamenú de más de una columna. Ahora el tope es la barra.

- **La fila se sale 10px por lado** con un margen negativo, para que lo que caiga
  a plomo con la marca sea el rótulo y no la pastilla del hover. En una barra sin
  relleno, esa pastilla se sale.

- **`NavigationMenuItem` pasa a ser `relative`,** porque es el marco contra el
  que se coloca el panel.

### Cambia

- **Lo que no cabe se agrupa al final.** Los anchos se miden del layout ya
  pintado y no se estiman, porque el rótulo lo escribe quien usa el componente.
  Lo que se desborda no se desmonta, se vuelve a montar como submenú vertical,
  así que cada sección conserva su panel. Con las nueve del portal: 8 en la fila
  con 1056 de sitio, 7 con 1004, 5 con 804 y 4 con 672.

- **Por debajo de 768px la fila se cambia por un botón,** que abre las secciones
  en el sitio, debajo de la barra y empujando lo que siga, no en un panel encima
  de la página. Es el mismo corte que usa `AppShell`.

- **Nuevo `NavigationMenuToggle`,** para poner ese botón donde vayan el resto de
  acciones de la cabecera. Si no hay ninguno, la fila dibuja el suyo.

- **Nuevo `align` en `NavigationMenuContent`:** `start` (por defecto) y `end`
  abren bajo el disparador, `full` estira al ancho de la barra. Un `start` que se
  pasara del borde derecho se corre hacia adentro lo que se sale.

- **Nuevo `overflowLabel` en `NavigationMenuList`,** el rótulo del grupo. Por
  defecto «Más», o la clave `ui.more` si hay Provider de i18n montado.

- **Las animaciones pasan a los tiempos del sistema,** con dos fotogramas nuevos,
  `nav-down` y `nav-up`, para lo que se abre en el flujo.

## `@calumet/elise-ui` 0.10.1

Dos correcciones sobre botones de solo icono, las dos salidas de medir la
misma esquina.

### Corrige

- **El botón de cerrar no alineaba con lo que tiene enfrente.** Centrar un glifo
  de 16 en una caja pulsable más grande lo deja hundido por el colchón, así que
  el icono del tono de un `Alert` arrancaba a 13px del borde y su × acababa a 19. Medido: 6px de desfase en `Alert` y 4px en `Dialog`. Ahora los dos llevan
  un margen negativo del tamaño del colchón, que es la misma corrección que
  `Alert` ya aplicaba en el eje vertical y que había quedado a medias.

  `Sheet` tenía el defecto contrario: su × alineaba bien porque no tenía caja
  ninguna, y el área pulsable eran los 16×16 del propio glifo. Ahora son 28×28 y
  el glifo no se movió.

  El área pulsable de `Alert` y `Dialog` no cambia, y la posición del glifo de
  `Sheet` tampoco. Cierra [#42](https://github.com/calumet/elise/issues/42).

- **Los botones de solo icono llegan a 24px de área pulsable.** La × de `Chip`
  medía 16×16 y `AppShellNavAction` y el «limpiar» del `Combobox` 20×20, por
  debajo del mínimo de WCAG 2.2. Lo que crece es solo el área: la caja que se ve
  sigue midiendo lo mismo y no se mueve nada de sitio, porque la zona extra la
  pone un pseudo-elemento posicionado. Medido con `elementFromPoint`: los tres
  reciben el clic en 24×24.
  Cierra [#43](https://github.com/calumet/elise/issues/43).

## `@calumet/elise-ui` 0.10.0

La paleta pasa a salir del logo de Calumet. Sube la minor porque cambia el
aspecto de todo lo que consume el catálogo, y porque un relleno cambia de claro
a oscuro.

### Rompe

- **`--warning` era ámbar claro con texto oscuro y ahora es ocre con texto
  blanco.** Quien pintara su propio texto sobre `bg-warning` se queda con texto
  oscuro sobre un relleno oscuro. Lo que use `text-warning-foreground` no tiene
  que hacer nada.

- **Lo que usaba `--primary` como tinta pasa a otros tokens.** `Link` va a
  `--link`, y el icono de elegido del `Combobox`, el número del paso actual del
  `Stepper` y `Text tone="primary"` van a `--accent-foreground`. Un consumidor
  que escribiera `text-primary` a mano sigue teniendo el token, pero sobre fondo
  oscuro ya no se lee: ahí `--primary` es un navy de relleno.

### Cambia

- **El primario es el navy del logo, sin retocar:** `oklch(0.252 0.156 265)`,
  que es `#020b6b`. El que había, `oklch(0.55 0.19 262)`, estaba a 0.004 de
  luminosidad y 0.9° de tono del azul por defecto de shadcn y de Tailwind
  blue-600. Era, literalmente, el azul de todo el mundo.

  En claro entra entero: 16.63:1 con texto blanco y 15.93:1 como anillo de foco.
  Como es casi negro, `hover` y `active` aclaran en vez de oscurecer, que es lo
  que hace cualquier botón de ese peso; oscureciendo, los tres estados quedaban
  a menos de dos niveles de distancia entre sí.

- **`--destructive` es el rojo de las plumas** (`oklch(0.479 0.175 27)`,
  `#aa1f1e`) y **`--warning` el ocre del amarre** (`oklch(0.532 0.112 56)`,
  `#9c5921`), los dos tal cual salen del logo. El tono ya coincidía casi exacto
  en los dos casos; lo que sobraba era saturación: el rojo estaba 29% por encima
  y el aviso al doble.

- **Nuevos `--link`, `--link-hover` y `--link-active`.** Un color de relleno y
  uno de texto no pueden ser el mismo token: sobre fondo oscuro el navy necesita
  llegar a L 0.60 para leerse como texto, y a esa altura el relleno vuelve a ser
  un azul cualquiera. Lo encontró la auditoría, con diecisiete enlaces a 2:1.

- **En oscuro `--ring` se separa de `--primary`.** El relleno se queda navy
  (`oklch(0.42 0.156 265)`, lo más profundo que sigue leyéndose como plancha
  contra el fondo) y el anillo sube a `oklch(0.65 0.15 265)` para cumplir sus
  3:1. El navy puro no sirve allá: da 1.15:1 contra el fondo y el botón se
  disuelve en la página.

- **`--warning` y `--success` son el mismo valor en los dos temas.** Contra el
  fondo oscuro dan 3.51:1 y 3.67:1, así que no necesitan una versión por tema.

Los grises no se tocan: el gris del logo es neutro (croma 0.004) y el del
catálogo ya lo era.

## `@calumet/elise-linter` 0.2.0

### Agrega

- **`react/jsx-pascal-case` en `error`.** El preset `react` aplica el
  `recommended` de `eslint-plugin-react`, que la deja apagada, así que los
  nombres de componente no los comprobaba nadie. Quien consume el preset la
  hereda, `tailwind` incluido; `base` no cambia. Medida sobre este repositorio
  no marca ni un archivo.

  `react/no-multi-comp`, un componente por archivo, se evaluó junto con ella y
  queda fuera del preset: marca 224 avisos, 202 de ellos en `elise-ui`, donde un
  archivo publica el componente compuesto entero. El anfitrión que la quiera la
  añade en su propia config, y el cómo está en
  [docs/linter.md](docs/linter.md).

  Cierra [#39](https://github.com/calumet/elise/issues/39).

## `@calumet/elise-ui` 0.9.0, `elise-tables` 0.3.0, `elise-toasts` 0.4.0 y `elise-alerts` 0.3.0

### Agrega

- **Cada hoja dice dónde está su código.** Montar Elise pedía una ruta escrita a
  mano por paquete instalado, y otra distinta según el registro: el código
  compilado vive en `dist` desde GitHub Packages y en `jsr` desde JSR. Tailwind
  resuelve cada `@source` contra el archivo que lo declara, no contra el CSS de
  la app, así que ahora los declaran `elise.css` y el `tailwind.css` nuevo de
  `elise-tables`, `elise-toasts` y `elise-alerts`, y siguen siendo válidos desde
  dentro de `node_modules`. Un `@source` que apunta a una carpeta inexistente se
  ignora sin error, así que las dos rutas conviven en la misma hoja y el snippet
  es el mismo en los dos registros. Tampoco hay que repetir
  `@import "tailwindcss"`: la hoja ya lo trae, y la detección automática de
  Tailwind sigue anclada al CSS de la app, no al de la librería.

  ```
  antes   @import "tailwindcss";
          @import "@calumet/elise-ui/tailwind/elise.css";
          @source "../node_modules/@calumet/elise-ui/dist";
          @source "../node_modules/@calumet/elise-tables/dist";

  ahora   @import "@calumet/elise-ui/tailwind/elise.css";
          @import "@calumet/elise-tables/tailwind.css";
  ```

  Sigue habiendo una línea por paquete instalado, y ese es el piso: Tailwind
  resuelve los enlaces de pnpm al directorio real del store, donde una hoja no
  ve a sus hermanas. El montaje viejo no se rompe; un `@source` repetido solo
  escanea dos veces.

- **`@calumet/elise-ui/styles.css`, el sistema ya compilado.** Un import en el
  punto de entrada de la app y no hay nada que configurar: ni Tailwind, ni
  plugin de Vite, ni `@source`. Son 105 KB minificados que el `build` del
  paquete arma con el CLI de Tailwind desde `src/tailwind/standalone.css`, y
  cubren también `elise-tables`, `elise-toasts` y `elise-alerts`.

  A cambio, los tokens del sistema no quedan disponibles para el marcado propio
  de la app; para eso está la vía con Tailwind. Las tipografías siguen aparte en
  `fonts.css`, porque sus `url()` apuntan a los archivos de Fontsource dentro
  de `node_modules` y esas rutas no sobreviven al publicado.

## `@calumet/elise-ui` 0.8.1

Tres correcciones, todas del mismo tipo: cosas que el componente no resolvía y
cada pantalla tenía que acordarse de hacer bien.

### Corrige

- **El rótulo de una pestaña se partía en dos renglones.** `TabsTrigger` no
  llevaba `whitespace-nowrap`, así que dentro de la fila flex encogía hasta su
  ancho de contenido mínimo, que en una etiqueta de dos palabras es la palabra
  más larga. Medido a 320, 360 y 414: «Actas y decisiones» pasaba de 157px a 105,
  el ancho de «decisiones», y se partía dentro de una caja de 40px de alto. Es el
  mismo defecto que se corrigió en `Button` y la misma pareja que ya llevan
  `Badge` y `SegmentedControl`.

- **La fila de pestañas se desborda donde no cabe.** Cuatro pestañas piden 514px
  y el área de contenido de un móvil de 360 da 320, así que dos quedaban fuera de
  la pantalla, sin desplazamiento ni nada que lo indicara. Ahora se desplaza a lo
  ancho, como ya hacían `Table` y el `Stepper` horizontal. El recorte vive en una
  envoltura nueva, `data-slot="tabs-list-scroll"`, y no en la propia lista,
  porque `overflow-x` arrastra a `overflow-y` y ahí el anillo de foco de una
  pestaña salía cortado por los cuatro lados. La lista sigue siendo el mismo
  elemento con las mismas clases; lo único que cambia para quien ya la usaba es
  que deja de ser hija directa de su contenedor. De 768 para arriba la fila se
  dibuja idéntica píxel a píxel.

- **Sin navegación, el botón del cajón dejaba la pantalla muerta.** Un marco de
  un solo registro no lleva `AppShellNav`, y ahí el botón se dibujaba igual por
  debajo del breakpoint. Pulsarlo no era inocuo: `AppShellMain` mira
  `cajonAbierto` para volverse inerte, así que el contenido dejaba de responder
  sin velo ni cajón que explicaran por qué, y en un teléfono no hay Escape que lo
  recupere. Ahora `AppShellNav` se anuncia al marco al montarse: sin ninguna, el
  botón no se dibuja y el contenido no puede quedar inerte. Con navegación, el
  cajón, el velo y el estado inerte se comportan igual que antes.

## `@calumet/elise-ui` 0.8.0

Sube la minor porque cambia la forma del marco y con ella lo que `AppShell`
acepta como hijo.

### Rompe

- **`AppShell` es una rejilla y cada parte declara su celda.** Era una columna
  flex con un nodo intermedio, `data-slot="app-shell-body"`, que ya no existe:
  una regla que lo apuntara se queda sin blanco. Un hijo que no sea una de las
  partes tampoco cae solo en su sitio; para ocupar el área de contenido necesita
  `col-start-2 row-start-2`, que es lo que ya trae `AppShellMain`.

### Corrige

- **La cabecera se puede envolver.** `AppShell` la buscaba entre sus hijos por
  `displayName` para dejarla fuera de la fila de contenido, así que una
  `<CabeceraDeLaApp />` propia que por dentro emitiera un `AppShellHeader` caía
  dentro de esa fila, al lado de la navegación y encogida a lo que sobrara.
  Ahora cada parte lleva su celda escrita y el marco no mira a sus hijos.
  Medido con la cabecera, la navegación y el contenido envueltos cada uno en dos
  componentes: las cuatro cajas dan lo mismo que sin envolver a 360, 768 y 1280,
  en LTR y en RTL, con el cajón abierto y cerrado, y sin envolver la captura es
  idéntica píxel a píxel a la de 0.7.1.
  Cierra [#25](https://github.com/calumet/elise/issues/25).

## `@calumet/elise-ui` 0.7.1

### Corrige

- **Las bandas de la cabecera y el pie de la navegación se pueden envolver.**
  `AppShellHeader` repartía sus hijos mirándoles el `displayName`, así que una
  banda sacada a un componente propio no caía en su columna sino junto a la
  marca. `AppShellNav` hacía lo mismo con su pie. Ahora la cabecera es una
  rejilla y cada banda declara su columna, y el pie se ancla con `sticky`; un
  componente de React no agrega nodo al DOM, de modo que envolver deja de
  importar. Medido: envuelta o no, la marca cae en la columna 1, el buscador en
  la 2 y las acciones en la 3, con la misma geometría que antes a 360, 768 y 1280.

  Queda fuera el tercer sitio, `AppShell` buscando su cabecera entre los hijos:
  la fila de contenido es un nodo real del que cuelgan el cajón y su velo, y
  moverla pide rehacer el marco en rejilla.
  Adelanta [#25](https://github.com/calumet/elise/issues/25).

## `@calumet/elise-ui` 0.7.0

Sube la minor porque hay dos cambios que rompen: por debajo de la 1.0 es ahí
donde van.

### Rompe

- **`Input` deja de aceptar el `size` nativo del HTML.** Ahora `size` es el paso
  de la escala y no el ancho en caracteres. Quien usara el atributo tiene que
  pasar a `className` con el ancho que quiera, que además es lo que ya hacía
  falta: `CAMPO_DESNUDO` existe justamente para anular el ancho por defecto de
  veinte caracteres que el atributo impone.

- **`Sheet` toma las tres zonas de `Dialog`.** Cabecera y pie sobre banda tenue
  con su filete, cuerpo en blanco. El panel pierde el hueco de 16px que separaba
  sus partes y pasa de `bg-background` a `bg-card`, que es la superficie sobre
  la que esas zonas están calibradas. Un panel que arme su cuerpo a mano se ve
  distinto hasta que se mude a `SheetBody`.
  Cierra [#27](https://github.com/calumet/elise/issues/27).

### Agrega

- **`Input` y `SelectTrigger` aceptan `size`**, con la misma escala que
  `ComboboxTrigger` y `Button`. Un campo y un botón `sm` en la misma barra de
  herramientas medían 36 contra 32; ahora los cuatro controles miden lo mismo en
  los cuatro pasos, medido: 32, 36, 40 y 44.
  Cierra [#23](https://github.com/calumet/elise/issues/23).

- **La escala gana el paso táctil, `xl`,** 44px, que es el mínimo de área de
  toque y al que no llegaba ninguno de los otros tres. Sale en los cuatro
  controles, `Button` incluido.

- **`SheetBody`.** El cuerpo desplazable del panel, que antes armaba cada
  pantalla.

- **`TAMANOS_CAMPO` y `TamanoCampo`**, exportados desde `input`. Es la escala,
  en un solo sitio, y de ahí la toman `SelectTrigger` y `ComboboxTrigger`.

### Corrige

- **`SelectTrigger` tenía su propia copia de la caja de campo.** Repetía el
  literal en vez de usar `CAJA_CAMPO`, que es de donde salen el borde, el radio,
  el foco y el apagado del resto de los campos.

## `@calumet/elise-ui` 0.6.2, `elise-toasts` 0.3.2, `elise-alerts` 0.2.3 y `elise-tables` 0.2.3

### Corrige

- **El enlace entre paquetes se publicaba clavado a una versión exacta.** Los
  cuatro declaraban sus dependencias del monorepo con `workspace:*`, que al
  publicar se traduce a la versión que tuviera el otro en ese momento. Así,
  `elise-toasts@0.3.1` salió pidiendo `elise-ui@0.6.1` clavado, y cualquier
  parche de `elise-ui` dejaba un aviso de peer sin cumplir en cada
  `pnpm install`. Con `workspace:^` la traducción pasa a `^0.6.1`, que es el
  rango que el propio CHANGELOG venía anotando en prosa.

  Comprobado sobre el tarball, antes y después:

  ```
  antes   "@calumet/elise-ui": "0.6.1"
  ahora   "@calumet/elise-ui": "^0.6.1"
  ```

  Alcanza a `dependencies` y a `peerDependencies`. Ninguna API cambia; lo que
  cambia es lo que va dentro del paquete publicado.
  Cierra [#28](https://github.com/calumet/elise/issues/28).

## `@calumet/elise-ui` 0.6.1

### Corrige

- **`Button` partía y recortaba su rótulo dentro de una fila flex.** Llevaba
  `overflow-hidden` sin `whitespace-nowrap`, y las dos se necesitan juntas: sin
  recorte el rótulo desborda, y sin `nowrap` se parte antes de desbordar.
  Medido a 360px con un rótulo de dos palabras: el botón bajaba de 105px a 82,
  el rótulo pasaba a dos renglones y el bloque de texto llegaba a 37px de alto
  dentro de una caja de 32, así que el segundo renglón se cortaba. Es la misma
  pareja que ya llevaban `Badge` y `SegmentedControl`.
  Cierra [#24](https://github.com/calumet/elise/issues/24).

- **El ejemplo de `AppShellHeader` escondía el botón del cajón.** Lo ponía
  dentro de `AppShellHeaderBrand`, que no se pinta por debajo del breakpoint,
  que es justo donde el cajón existe; por encima se esconde el botón. Medido:
  invisible a 360px y a 1280. El ejemplo pasa a ponerlo suelto, como ya hacían
  el docstring de la marca, la vitrina y `docs/componentes.md`.
  Cierra [#26](https://github.com/calumet/elise/issues/26).

## `@calumet/elise-ui` 0.6.0

### Agrega

- **`Combobox` acepta `modal` y lo reenvía al `Popover`.** También lo aceptan
  `MultiCombobox`, `ComboboxField` y `MultiComboboxField`. Dentro de un
  `Dialog`, el bloqueo de scroll del diálogo cancelaba la rueda sobre la lista,
  que solo se recorría con las flechas o arrastrando la barra. Medido sobre una
  lista que desborda: sin `modal` el desplazamiento se queda en 0 tras una
  rueda de 200px; con `modal` llega a 200. Fuera de un diálogo no cambia nada.
  Cierra [#21](https://github.com/calumet/elise/issues/21).

- **`ComboboxItem` y `ComboboxOption` aceptan `level`.** Para una lista que
  aplana un árbol. La raíz es 0 y cada nivel sangra 16px, la misma medida que
  `Tree`. `group` no cubría el caso: agrupa en un solo escalón y con encabezado,
  y un árbol tiene profundidad arbitraria y padres que también se eligen. La
  sangría va en el contenido de la fila, así que el resaltado del teclado sigue
  midiendo lo mismo a cualquier profundidad.
  Cierra [#22](https://github.com/calumet/elise/issues/22).

## `@calumet/elise-ui` 0.5.3

### Corrige

- **La superficie invertida se daba vuelta en el tema oscuro.** `--inverse` era
  `var(--foreground)`, de modo que en oscuro salía casi blanca y el toast
  aparecía como un panel claro encima de una pantalla oscura. El tema oscuro
  declara ahora la suya, un escalón por encima de `--popover`, que es la capa
  que le corresponde a lo que va encima de todo. En claro no cambia nada.

  De paso, los iconos teñidos del toast dejan de estar calibrados contra el
  fondo equivocado en oscuro. Contra el disco que llevan detrás: info 2.51 →
  3.85, advertencia 1.57 → 5.96, éxito 2.13 → 4.49. El de error baja de 3.42 a
  2.94, que es el único que queda por debajo de 3:1.

## `@calumet/elise-ui` 0.5.1

### Corrige

- **`Button` con `asChild` fallaba siempre al renderizar.** El estado de carga
  emitía dos hijos, el hueco del spinner y el contenido, con un `null` en medio
  cuando no había carga. `Slot` de Radix cuenta ese `null` como un hijo más y su
  `Children.only` rechaza el conjunto, así que cualquier `<Button asChild>`
  reventaba. Nadie lo usaba dentro del repo, así que el camino no se había
  ejecutado nunca. Ahora las dos capas van dentro de una sola expresión y, sin
  carga, el hijo pasa solo.

- **Los iconos dentro de `Button` no llevaban tamaño acotado.** Los de Lucide
  vienen a 24px y al lado de un rótulo de 13–14px se leen como otra jerarquía.
  Se agrega la regla que ya llevaban `Badge`, `Alert`, `DropdownMenu`, `Command`
  y `Sidebar`: `[&_svg:not([class*='size-'])]:size-4`. El `:not` deja pasar un
  tamaño explícito para quien lo necesite.

## `@calumet/elise-ui` 0.5.0

### Rompe

- **La tarjeta pasa a 16px de relleno y 12px entre su cabecera y su cuerpo.**
  Antes eran 24 y 24. Los 12px son los que `FormRow`, `RadioGroup` y
  `CheckboxGroup` ya usan entre campos, así que una tarjeta de formulario queda
  con un solo ritmo vertical. Alcanza a `Card`, `Section` y a todo lo que se
  apoye en ellos. Una pantalla que compensara el relleno viejo con márgenes
  propios queda apretada.

### Agrega

- **`Clickable`.** Una caja entera que se pulsa, con lo mismo que acepta `Box`.
  Con `href` sale un `<a>` y sin él un `<button>`.
- **`Image` y `Thumbnail`.** La imagen exige `alt`, difiere la carga y reserva
  el hueco con `aspectRatio`. La miniatura es cuadrada en 24, 40, 60 y 80.
- **`Section`.** Un grupo con rótulo, como `<section>` con nombre accesible.
  Es el envoltorio opinado sobre `Card`.
- **`CheckboxGroup`.** El rótulo, la ayuda y el error de un grupo de casillas.
- **`ButtonGroup`**, con `attached` para juntar los botones en una pieza.
- **`List` y `ListItem`**, con marcador y sangría propios.
- **`Table` gana `empty`**, lo que ocupa el sitio de las filas cuando no hay
  ninguna. La barra de filtros se queda en pie y la franja de paginar no se
  pinta.
- **`Button` gana `size="icon-sm"`**, el cuadrado de 32px que iguala el alto de
  `sm`.
- **`Card` y `CardTitle` ganan `as`**, para que una tarjeta pueda salir como
  `<section>` con su `<h2>`.

### Arregla

- **La tarjeta y la tabla tenían contornos distintos.** La tabla usaba el bisel
  de cuatro capas y la tarjeta un borde plano con `shadow-sm`. Las dos comparten
  ahora `SUPERFICIE`, que se muda a `lib`.
- **El cuerpo del `Alert` partía las frases.** Era una columna flex, así que un
  texto con un enlace dentro salía en un renglón por trozo.
- **La cabecera de la tarjeta dejaba una fila vacía.** Declaraba dos filas
  siempre, así que una tarjeta con título y sin descripción sumaba el hueco de
  la fila que no existía debajo del rótulo.
- **`Section` con `padding="none"` reescribía el hueco de la tarjeta.** Fijaba
  el suyo en 16px, y con eso una sección sin relleno separaba distinto que una
  con relleno.

## `@calumet/elise-toasts` 0.3.0

### Rompe

- **`title` y `description` pasan a ser obligatorios en `toast()`.** El icono va
  en un disco de 28px y cada renglón de texto mide 20, así que un aviso de una
  sola línea dejaba el disco por debajo del titular. Un `toast({ title })` a
  secas deja de compilar.

  ```ts
  // antes
  toast({ title: "Guardado" });

  // ahora
  toast({ title: "Guardado", description: "Cambios sincronizados." });
  ```

No necesita nada nuevo de `@calumet/elise-ui`.

## `@calumet/elise-ui` 0.4.0

Sube la minor y no la patch porque hay cinco cambios que rompen: por debajo de
la 1.0 es ahí donde van.

### Rompe

- **Los tres controles marcables son campos.** `Switch`, `Checkbox`,
  `RadioGroup` y `RadioGroupItem` traen su propio rótulo, ayuda y error, con el
  enlace de accesibilidad resuelto. `label` es obligatorio, y dejan de aceptar
  las props crudas del primitivo de Radix. `RadioGroupItem` tampoco acepta ya
  hijos sueltos: el texto va en `label`.

  ```tsx
  // antes
  <div className="flex items-center gap-2">
    <Checkbox id="acepta" />
    <Label htmlFor="acepta">Acepto</Label>
  </div>

  // ahora
  <Checkbox label="Acepto" />
  ```

  En los radios, el rótulo, la ayuda y el error pasan al **grupo**, porque la
  pregunta se hace una vez y las opciones son las respuestas. Cada opción
  conserva su `description` y puede señalarse con `invalid`.

- **`AlertDialog` usa el marco de `Dialog`.** Cabecera y pie sobre banda tenue,
  cuerpo en blanco. Entra `AlertDialogBody`, y la descripción tiene que mudarse
  ahí: dentro de `AlertDialogHeader` quedaría sobre el gris. El ancho por
  defecto baja de 480px al estrecho de la escala, 380px.

- **`ScrollArea` deja de dibujar su barra.** Es un `div` con `overflow-auto`,
  así que sus props pasan de las del primitivo de Radix (`type`,
  `scrollHideDelay`, `dir`) a las de un `div`. Sale la dependencia
  `@radix-ui/react-scroll-area`.

- **Las entradas de navegación con hijas van dentro de `AppShellNavGroup`.**
  Escritas como hermanas, un `<ul>` colgaba directamente de otro `<ul>`. El
  grupo es el dueño del `<li>` y recibe la fila y la lista.

  ```tsx
  // antes
  <AppShellNavItem …>Clientes</AppShellNavItem>
  <AppShellNavSubList>…</AppShellNavSubList>

  // ahora
  <AppShellNavGroup defaultOpen>
    <AppShellNavItem …>Clientes</AppShellNavItem>
    <AppShellNavSubList>…</AppShellNavSubList>
  </AppShellNavGroup>
  ```

- **`AvatarFallback` hereda el tamaño de texto del `Avatar`** en vez de fijar el
  suyo. Un fallback con tipografía propia tiene que declararla.

- **Cambia el aspecto, no la API.** El valor de `--muted` sube y con él el
  encabezado de las tablas y las filas apuntadas. Las tres zonas del diálogo
  pasan a 16px de relleno a los costados, antes 20. Las fichas del
  `MultiCombobox` dejan de ser un `Badge` y toman la forma de `Chip`. El
  deslizador y el interruptor apagado usan `--track` y ya no un gris de
  superficie.

### Agrega

- **Primitivas.** `Link`, `Code` y `Kbd`.
- **Marco de aplicación.** `AppShell` y sus diecisiete partes, incluidas
  `AppShellNavGroup`, `AppShellNavAction`, `AppShellNavFooter`,
  `AppShellHeaderBrand`, `AppShellHeaderSearch`, `AppShellHeaderActions`,
  `AppShellHeaderAction` y `AppShellUserMenu`.
- **Campos.** `DateField`, `TimePicker`, `NumberField`, `SearchField`,
  `TagInput`, `Rating`, `SegmentedControl`, `ColorPicker` e `InlineError`.
- **Datos.** `Stat`, `DescriptionList`, `Timeline`, `Tree` y `AvatarGroup`.
- **`Chip`**, separado de `Badge`: el badge es un estado que el sistema afirma y
  el chip un dato que alguien puso y puede quitar. No existe un `Tag`.
- **`Table` cierra su contrato**: `variant` con los tres modos, `listSlot` y
  `format` por columna, `paginate`, `loading`, `clickDelegate` y la ranura
  `filters`. `DataTable` de `@calumet/elise-tables` pasa por ellos y ya no
  duplica la tarjeta ni la paginación.
- **`Pagination`** gana `variant="table"` y `end`, más `PaginationFirst`,
  `PaginationLast`, `PaginationStep` y `PaginationLabel`.
- **`Field`** gana `labelHidden`, y exporta `useFieldIds` y `FieldRequiredMark`
  para que otro campo con su propia maquetación no copie el cableado.
- **`Avatar`** gana `size` en cuatro pasos y `shape` en redondo o cuadrado, con
  el radio emparejado al tamaño. El 40 redondo sigue siendo el de por defecto.
- **Tokens.** Seis capas de apilado con nombre (`z-sticky`, `z-overlay`,
  `z-modal`, `z-popover`, `z-tooltip`, `z-toast`) y `--track`, el tramo sin
  llenar de un control que muestra un estado o un recorrido.
- **`DropdownMenuItem` mide sus iconos**, que antes salían a su tamaño natural y
  estiraban la fila.

### Arregla

- **El interruptor apagado y el deslizador sin llenar eran invisibles.** Medían
  1.07:1 contra la tarjeta en claro y 1.14:1 en oscuro. Con `--track` suben a
  3.11:1 y 3.60:1, por encima del 3:1 que pide un control.
- **`AppShell` montaba el mismo `<nav>` dos veces**, así que cualquier `id` que
  se le pasara salía duplicado y había dos landmarks de navegación. Ahora es uno
  y lleva nombre accesible.
- **`AppShellMain` podía quedar inerte para siempre.** El guardia de ancho solo
  escuchaba el cambio de breakpoint y no miraba el ancho al montar, de modo que
  montar con el cajón abierto por encima de 768px dejaba el contenido
  inalcanzable a la vista.
- **La lista de hijas plegada seguía en el tabulador**, así que se llegaba a
  enlaces invisibles.
- **La guía de continuidad no se reflejaba en RTL**: el codo nacía del lado
  equivocado y la punta señalaba fuera de la barra.
- **Las bandas de la cabecera colapsaban por debajo de 600px** y su contenido se
  salía por encima del buscador.
- **El error de un campo no llevaba icono** salvo dentro de `Field`. Ahora todos
  usan `InlineError`.
- **Una fila de la tabla parpadeaba con un filete casi negro** al reordenar.
- **El desplazamiento no era el mismo en toda la página.** La lista del
  `TimePicker` y `ScrollArea` dibujaban una barra propia que se escondía en
  reposo, mientras la página y los desplegables usan la nativa.
- **Cinco componentes no cabían en una columna estrecha** y su contenido se
  pintaba encima de lo de al lado. Los campos compuestos (`NumberField`,
  `SearchField`, `TimePicker`) no bajaban de 305px, porque el ancho por defecto
  de un `<input>` son veinte caracteres y ese era el mínimo de la caja entera.
  El `SegmentedControl` pedía la suma de sus rótulos, y siendo la pieza más
  ancha de una rejilla se llevaba consigo el ancho de todas las columnas; ahora
  sus opciones encogen. El `OTPField` se envuelve, el `Stepper` horizontal se
  desplaza, y la franja de paginar reparte en dos renglones antes de sacar el
  «filas por página» fuera de la tabla.

## `@calumet/elise-tables` 0.2.0

Ninguna prop cambia; lo que cambia es lo que se ve, y por eso sube la minor.

- **`DataTable` deja de armar su propia tarjeta.** Pasa por `variant`, `paginate`
  y `loading` de `Table`, que antes duplicaba con su propio marco y su propia
  franja de paginación. Dos tablas seguidas ya no se ven de sistemas distintos.
- **El «filas por página» se muda dentro del pie**, junto a los pasos, en vez de
  quedar suelto encima de la tabla.
- Requiere `@calumet/elise-ui` 0.4.

## `@calumet/elise-alerts` 0.2.0

`openAlert`, `closeAlert` y `AlertHost` no cambian de firma.

- **El diálogo toma las tres zonas de `AlertDialog`**: el título en la banda de
  arriba y la pregunta, con su icono, en el cuerpo. Antes iban los dos juntos.
- Se estrecha, porque el ancho por defecto de `AlertDialog` baja a 380px.
- Requiere `@calumet/elise-ui` 0.4.

## `@calumet/elise-toasts` 0.2.0

- **El aviso va invertido.** Llega encima de una pantalla llena de tarjetas, y
  otra tarjeta blanca más se confunde con ellas; invertirlo lo despega sin
  recurrir a un color de estado, que ahí significaría otra cosa. Cambian también
  el radio, el relleno y el ancho máximo.
- Requiere `@calumet/elise-ui` 0.4.

## `@calumet/elise-ui` 0.3.0

`Accordion`, `Checkbox`, `RadioGroup`, `Switch`, `Toggle`, `ToggleGroup`,
`Progress` y `Separator` pasan de una implementación propia al primitive de
Radix que la documentación ya les atribuía.

### Rompe

- **`Dropdown` y su familia se retiran.** La variante basada en `<details>`
  duplicaba lo que hace `DropdownMenu` sin llegar a su comportamiento: sin foco
  itinerante, sin cierre al pulsar fuera y sin `data-state`. `DropdownMenu`
  cubre los mismos casos, incluidos encabezado y separador. El subpath
  `@calumet/elise-ui/dropdown-native` deja de existir.
- **`Checkbox` y `Switch` dejan de ser un `input`.** Son un `button` con
  `role="checkbox"` o `role="switch"`. `checked`, `defaultChecked`,
  `onCheckedChange`, `name`, `value`, `disabled` y `required` siguen igual, y
  con `name` se emite un input oculto para que un formulario nativo los envíe.
  `onChange` ya no llega.
- **Un rótulo envolvente deja de activarlos.** `<label><Checkbox />Texto</label>`
  funcionaba porque el input estaba dentro. Con un `button` hay que enlazarlo,
  con `<Checkbox id="x" />` junto a `<Label htmlFor="x">`.
- **`RadioGroupItem` ya no acepta props de `input`.** Recibe `value`,
  `disabled`, `required` e `id`.

### Agrega

- `Accordion` respeta `collapsible`, que antes se aceptaba sin efecto.
- `Checkbox` acepta `checked="indeterminate"`.
- `RadioGroup`, `ToggleGroup`, `Switch` y `Toggle` aceptan modo controlado.
- `ToggleGroup` y `RadioGroup` son una sola parada de tabulación, y las flechas
  recorren las opciones.
- `Progress` acepta `value={null}` para una espera de duración desconocida.
- Los ocho aceptan `asChild` y publican su `data-state`.
- `data-slot` en los 109 sub-componentes que no lo tenían, de modo que
  `has-data-[slot=…]` sirve en todo el catálogo.
