# Patrones de pantalla

Un panel de administración tiene cuatro clases de pantalla. Cada una se
reconoce por lo que el usuario viene a hacer, y todo lo demás que aparece en
ella es un bloque de [Patrones de bloque](patrones-bloque.md). Las páginas de un
sitio público, que no viven dentro de `AppShellMain`, están en
[Patrones del sitio](patrones-sitio.md).

Ninguna de las cuatro es un componente. Son composiciones del catálogo, y por
eso se documentan acá en vez de exportarse. Un componente-pantalla obliga a
discutir props para cada variante que aparece; una composición se copia y se
ajusta.

Las reglas transversales están en [Reglas de interfaz](reglas-ui.md).

## 1. El marco común

Las cuatro comparten el mismo esqueleto.

```tsx
<AppShellMain>
  <Container size="lg" className="flex flex-col gap-5">
    <InlineStack as="header" align="start" justify="between" gapX={4} gapY={2}>
      <BlockStack gap={1} className="min-w-0">
        <Heading level={1} size="xl">
          Pedidos
        </Heading>
        <Text as="p" size="sm" tone="muted">
          Los últimos treinta días
        </Text>
      </BlockStack>
      <ButtonGroup>
        <Button variant="outline" className="max-sm:hidden">
          Exportar
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" aria-label="Más acciones" className="sm:hidden">
              <Ellipsis aria-hidden />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Exportar</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Button>Crear pedido</Button>
      </ButtonGroup>
    </InlineStack>

    {/* las secciones de la pantalla */}
  </Container>
</AppShellMain>
```

| Pieza                  | Regla                                                                                     |
| ---------------------- | ----------------------------------------------------------------------------------------- |
| Título                 | `Heading level={1}`, uno por documento. El tamaño va aparte de la semántica               |
| Ancho                  | Sale de `Container`. La pantalla no declara `max-w-*`                                     |
| Margen lateral         | Lo pone `AppShellMain`. `Container` no suma el suyo ahí dentro: no pases `gutter={false}` |
| Acciones               | Una sólida como mucho y hasta tres en `outline`. Las demás, en «Más acciones»             |
| `flex-wrap` y `gap-y`  | Con un título largo, las acciones bajan a su propia fila en vez de apretarlo              |
| `min-w-0` en el título | Sin él, un título largo empuja las acciones fuera del contenedor                          |

**La acción sólida es la tarea a la que se viene.** Crear en un listado.
Guardar no es una de ellas: va en la `SaveBar`, como
dice [Ajustes](#5-ajustes). Una pantalla que solo se lee, sin una tarea única,
no lleva ninguna sólida: todas sus acciones van en `outline`. El tope de una
sólida y tres secundarias es el de la página de Polaris.

**En estrecho, las secundarias se juntan en un menú.** Por debajo de `sm`
(640px) queda a la vista la sólida, y las demás pasan a un único `DropdownMenu`
abierto desde un botón de icono, como en el ejemplo. Polaris las enrolla igual
en pantallas estrechas. En la cabecera de una pantalla esto manda sobre el
`ButtonGroup` que baja los botones de renglón.

El contenido de las cuatro se reparte en `Section`, una por grupo. Un grupo es
lo que se entiende bajo un solo título. Una pantalla que ponga contenido suelto
entre secciones pierde el ritmo vertical y deja huérfano lo que no está en
ninguna.

**Un grupo pasa a su propia pantalla cuando tiene su propio guardar.** Si sus
cambios se guardan con una barra propia, aparte de los del resto, deja de ser
una sección y queda detrás de un
[Menú de subpantallas](patrones-bloque.md#4-menú-de-subpantallas). Un listado
dentro de la ficha, como las variantes de un producto, sigue siendo una sección
mientras se guarde con ella. Lo que aplica al instante no tiene guardar y se
queda en la misma pantalla, en su propia sección. Cada pantalla sirve a un solo
propósito, como pide la guía de apps de Shopify.

**La navegación depende de cuántos destinos hay.** Hasta cinco, en la segunda
fila de la cabecera con `AppShellHeaderNav`; desde seis, en la barra lateral con
`AppShellNav`. Ninguno de los dos casos va en `Tabs` dentro de
la página: ver [Pocos destinos](componentes.md#pocos-destinos-la-segunda-fila).

**La pantalla que no fluye hacia abajo lleva `AppShellMain fill`.** Un editor
con su panel de resultados, una consola, un maestro-detalle de dos paneles: no
son ninguna de las cuatro, porque el usuario no viene a recorrerlas sino a
trabajar dentro. Ahí no hay `Container` que tope el ancho, las franjas van de
canto a canto y lo que se desplaza es cada panel.

## 2. Inicio

El usuario viene a enterarse del estado general y a seguir a otra pantalla.

| Parte                | Bloque                                                                    |
| -------------------- | ------------------------------------------------------------------------- |
| Algo que atender ya  | `Alert`, encima de todas las secciones                                    |
| Qué falta configurar | [Guía de puesta en marcha](patrones-bloque.md#8-guía-de-puesta-en-marcha) |
| Números del negocio  | [Tarjeta de métricas](patrones-bloque.md#5-tarjeta-de-métricas)           |
| Algo que ofrecer     | [Tarjeta de anuncio](patrones-bloque.md#6-tarjeta-de-anuncio)             |
| Ayuda                | [Pie de ayuda](patrones-bloque.md#9-pie-de-ayuda)                         |

**Ninguna parte es obligatoria, y las que estén van en el orden de la tabla.**
Un inicio sin nada que configurar no lleva la guía. Lo que falta configurar va
antes que los números porque, mientras falte, los números salen vacíos. Una
sección propia de la aplicación, que no está en la tabla, va entre «Algo que
ofrecer» y «Ayuda», que cierra la pantalla.

**Es la única pantalla sin título propio.** El nombre de la aplicación ya está
en la barra, y repetirlo como encabezado gasta el primer renglón.

**El aviso se descarta, salvo que pida actuar.** Un aviso permanente en el
inicio deja de leerse a la tercera visita, así que lleva `onDismiss`. El que
pide una acción para que algo siga funcionando no lo lleva y se queda hasta que
se resuelve, como el banner de Polaris.

## 3. Listado

El usuario viene a encontrar un registro entre muchos.

| Parte               | Bloque                                                                                                                 |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Los registros       | [Tabla de índice](patrones-bloque.md#2-tabla-de-índice), o [Lista de recursos](patrones-bloque.md#3-lista-de-recursos) |
| Sin ninguno         | [Estado vacío](patrones-bloque.md#1-estado-vacío) en lugar de la tabla                                                 |
| Acción de crear     | En la cabecera de la pantalla, sólida                                                                                  |
| Importar y exportar | En la cabecera, en `outline`                                                                                           |

**Los dos vacíos van en sitios distintos.** Sin ningún registro creado, el
estado vacío ocupa el lugar de la tabla entera, porque no hay filtros que
preservar. Con filtros puestos que no devuelven nada, el aviso va dentro del
marco y debajo de la barra de filtros, ya que la salida es quitar el filtro y
para eso tiene que seguir a la vista. Cómo se arma el segundo está en
[Tabla de índice](patrones-bloque.md#2-tabla-de-índice).

## 4. Ficha

El usuario viene a crear, leer o editar un registro concreto.

| Parte             | Componente                                  |
| ----------------- | ------------------------------------------- |
| Vuelta al listado | `Link` con `ChevronLeft`, encima del título |
| Estado            | `Badge`, al lado del título                 |
| Acciones          | En la cabecera, a la derecha del título     |
| Contenido         | Varias `Section`, una por grupo de campos   |
| Datos de apoyo    | Columna al lado, con `DescriptionList`      |

La columna de apoyo mide 320px y se apila por debajo de 1024px. Ninguna prop
de `Grid` dice una columna de ancho propio, así que la rejilla entera va en una
clase con nombre de la hoja de estilos de la aplicación, sobre un `<div>`, como
pide [Maquetar y escribir texto](reglas-ui.md#17-maquetar-y-escribir-texto):

```tsx
<div className="ficha-con-apoyo">
```

```css
.ficha-con-apoyo {
  display: grid;
  gap: calc(var(--spacing) * 5);
}
@media (width >= 64rem) {
  .ficha-con-apoyo {
    grid-template-columns: minmax(0, 1fr) 20rem;
    align-items: start;
  }
}
```

`minmax(0, 1fr)` en la pista principal, ya que una pista `1fr` no baja de su
contenido y una tabla ancha empuja la columna de apoyo fuera de la pantalla.

**Crear usa la misma ficha, vacía.** Quien crea un registro aprende ahí cómo se
ve y dónde se edita después. No hay un paso intermedio en un diálogo antes de
llegar a ella: lo que se configuraría ahí va en la ficha recién creada. Polaris
usa la misma disposición para crear y para editar. El título dice qué se crea,
como «Pedido nuevo», y tras guardar la pantalla queda en la ficha del registro,
ya con su nombre.

**Se guarda como los ajustes.** Una ficha que se edita sigue las reglas de
guardar de [Ajustes](#5-ajustes): `SaveBar` mientras haya cambios, sin botón al
pie, y el interruptor solo donde aplica al instante.

**Eliminar pasa por `AlertDialog`.** Destruye un registro y no hay deshacer.
Lo que actúa sobre el registro entero (duplicar, archivar, eliminar) va en las
acciones de la cabecera, con el tope del [marco](#1-el-marco-común). Eliminar va
al final de «Más acciones», en `danger`. No lleva sección de peligro al final:
eso es de los [Ajustes](#5-ajustes). Desde el listado, eliminar es una acción
en lote sobre la selección
([Tabla de índice](patrones-bloque.md#2-tabla-de-índice)).

## 5. Ajustes

El usuario viene a cambiar algo que ya estaba configurado.

| Parte                 | Componente                                                        |
| --------------------- | ----------------------------------------------------------------- |
| Cada grupo            | `Section` con su `heading`                                        |
| Explicación del grupo | Un `Text` con `tone="muted"` dentro                               |
| Controles             | `Field`, `Checkbox`, `CheckboxGroup`, `Select`                    |
| Ir a un subajuste     | [Menú de subpantallas](patrones-bloque.md#4-menú-de-subpantallas) |
| Acciones destructivas | Su propia sección, al final (borrar la cuenta o el espacio)       |
| Cambios sin guardar   | `SaveBar`, la única forma de guardar                              |

**El ancho baja a `sm`.** Una pantalla de ajustes es una columna de
formularios, y a los 1152px de `lg` los campos quedan más anchos que cualquier
valor que se escriba en ellos. Los 672px de `sm` son la medida más cercana a la
que usa la referencia, 662px.

**Se guarda con `SaveBar`, y solo con ella.** Aparece en cuanto hay un cambio,
con una sección o con diez, y lleva guardar y descartar a una capa que flota
abajo sin mover lo que se está editando. No hay botón de guardar al pie: Polaris
retiró las acciones al pie de la página en favor de su barra. Dentro del marco
va `AppShellSaveBar`, que la cabecera pinta en el sitio del buscador; cómo se
conecta está en [Componentes](componentes.md#la-barra-de-guardado-va-en-la-pantalla).

**El interruptor aplica al instante y nunca va con guardar.** Un `Switch`
cambia el ajuste en el momento en que se pulsa, sin `SaveBar` que lo confirme.
Si el grupo se guarda con la barra, la opción va en `Checkbox`. Así lo piden
Polaris y Primer, y Carbon lo desaconseja: mezclar los dos deja sin saber
cuándo se aplicó el cambio.

**Lo que aplica al instante va en su propia sección.** Un `Switch`, un orden
que se arrastra o cualquier control que guarda solo no comparte `Section` con
campos que esperan la barra. Primer lo pide así: un mismo formulario nunca
mezcla las dos formas de guardar. La barra que aparece o no aparece es lo que le
dice al usuario cuál de las dos tocó, sin texto que lo explique.

**Un cambio instantáneo que no se ve se confirma.** Si el control ya muestra el
cambio, como un interruptor que se mueve o una fila que cambia de lugar, no
lleva nada más. Si el efecto queda fuera de la pantalla, Primer pide confirmar
que se aplicó; acá se confirma con un toast, como guardar.

**Lo que destruye va al final y aparte.** Restablecer o borrar la cuenta en la
misma sección que el nombre de la tienda invita a pulsarlo mientras se edita
otra cosa.

## 6. Los estados de una pantalla

Cualquiera de las cuatro pasa por estos estados, y cada uno tiene su sitio.

**Mientras carga, la forma de la pantalla.** El título fijo, como
«Pedidos», va con su texto real. Todo lo demás va en `Skeleton` hasta que
llegan los datos: el título de una ficha, que es el nombre del registro, y las
acciones, que no se pueden pulsar sobre un registro que quizá no existe. Polaris
lo pide así: ni texto provisional en un título que va a cambiar, y las acciones
siempre en esqueleto. El `Skeleton` toma la forma de lo que llega: filas para
una tabla, bloques para una tarjeta. No hay un spinner a pantalla entera, que
deja la vista vacía, como pide Polaris. Una carga que tarda menos de un segundo
no muestra nada, como pide Primer.

**La carga se anuncia al empezar y al terminar.** `Skeleton` lleva `aria-busy`
y no se anuncia, así que la pantalla lleva un único
`<span role="status" className="sr-only">` montado desde el principio, al que
solo se le cambia el texto: «Cargando pedidos» mientras carga, y «Pedidos
cargados» o el título del `EmptyState` al terminar. Un texto oculto que
aparece de golpe no se anuncia. Carbon pide avisar que la aplicación carga, y
Primer, un solo anuncio con un `role="status"` que siempre está, también
cuando termina o falla. Si lo que carga es una `Table`, la región es la suya:
se le pasan `loading` y `loadingLabel`, y la pantalla no añade otra.

**Si no carga, el marco se queda.** La cabecera y la navegación siguen en pie,
y en el sitio del contenido va un `EmptyState` que dice qué pasó y ofrece una
salida. Ninguno muestra el código del error: GOV.UK lo pide así en sus páginas
de 404 y de 500, y el caso sin permiso sigue el mismo criterio.

| Qué pasó                  | El título dice                   | La salida         |
| ------------------------- | -------------------------------- | ----------------- |
| Falló al traer los datos  | Que no se pudo cargar            | Reintentar        |
| El registro no existe     | Que no se encontró               | Volver al listado |
| No tiene permiso para ver | Que no tiene acceso a esta vista | Volver al inicio  |

**Salir con cambios pide confirmar.** Mientras la `SaveBar` está a la vista,
navegar a otra pantalla abre un `AlertDialog` que ofrece descartar o seguir
editando. La `SaveBar` lleva `retain`, que cubre cerrar la pestaña; la navegación interna la conecta la
pantalla con su enrutador leyendo el mismo `dirty`. Ese `AlertDialog` lo arma
la pantalla, porque el de «Descartar» es interno de la barra, y lleva su mismo
texto: «Descartar» en `danger` y «Seguir editando».

**Guardar bien se confirma con un toast.** El título dice qué pasó en tres
palabras como mucho, como «Pedido guardado», y sale abajo al centro, lejos de la
cabecera. Polaris pone el mismo tope a su toast.

**Un error que el usuario tiene que resolver no va en un toast.** Se va solo
antes de que se pueda leer y actuar. Si guardar falla, el formulario conserva
lo escrito, la barra sigue a la vista y arriba del formulario va un `Alert` en
`danger` que dice qué pasó, como el banner de Polaris para los errores que
persisten. El toast `error` queda para lo que no causó el usuario y se explica
en tres palabras, como «Sin conexión», que es el único uso que Polaris le deja.

**Un error de formulario se avisa dos veces.** Arriba del formulario va un
`Alert` en `danger` con la lista de lo que falló, cada punto enlazado a su
campo. Cada campo lleva además su `InlineError`. El resumen va siempre, aunque
falle un solo campo, como pide GOV.UK. Al enviar, el foco va a un `<div
tabIndex={-1}>` que envuelve al `Alert`, y el rol de alerta lo pone el
`Alert` adentro: GOV.UK separó así el foco del rol porque, con los dos en el
mismo elemento, JAWS no leía el resumen entero.

## 7. Diálogo o pantalla

**Un diálogo es para una decisión o una tarea corta.** Confirmar, elegir una
opción, escribir un nombre. El cuerpo del diálogo se desplaza en
vertical cuando hace falta, nunca en horizontal. Un formulario que no cabe ni en
`DialogContent size="lg"`, o que necesita ver el resto de la página para
llenarse, va en su propia pantalla. Así lo dicen Carbon y Primer: el cuerpo se
desplaza, y una página nueva es para cuando el diálogo más grande no alcanza.

## 8. Cómo se revisa

Dos reglas del marco tienen comprobación automática en parte: el ancho, porque
`shadcn/no-restyle` niega `max-w-*` sobre los componentes de Elise, y el
título, porque `elise/prefer-primitives` pide `Heading level={1}` en vez de
un `h1` con clases de texto.
Las demás no tienen ninguna. La tabla recoge las que no se revisan leyendo su
propio enunciado: las cinco primeras se encuentran buscando en el código, y las
demás se miran sobre la pantalla.

| Regla                                      | Cómo se revisa                                                                                                      |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| El interruptor nunca va con guardar        | Un `Switch` en el mismo formulario que una `SaveBar` o `AppShellSaveBar`                                            |
| Un error que se resuelve no va en un toast | Cada `toast({ variant: "error" })` dice algo que el usuario no causó                                                |
| Sin botón de guardar al pie                | Ningún `Button` de «Guardar» ni `type="submit"` fuera de la barra en una pantalla con `SaveBar`                     |
| Lo instantáneo, en su propia sección       | Un control que guarda solo no comparte `Section` con campos de la barra                                             |
| Una sólida como mucho                      | La cabecera tiene a lo sumo un `Button` sin `variant` o con `variant="solid"`, y ninguno si la pantalla solo se lee |
| Las secundarias en un menú                 | A 360px, a la vista solo la sólida, si la hay, y las secundarias en un botón de icono                               |
| Mientras carga                             | Con la red lenta, el lector de pantalla anuncia una vez que carga                                                   |
| Lo que no carga deja el marco              | Con la red cortada, la cabecera y la navegación siguen a la vista                                                   |
| Salir con cambios pide confirmar           | La `SaveBar` lleva `retain`, y con la barra a la vista pulsar un enlace del menú abre el diálogo                    |
| El resumen de errores                      | Enviar con dos campos mal deja el foco en el resumen, con dos enlaces                                               |
