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
  <Container size="lg">
    <BlockStack gap={5}>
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
    </BlockStack>
  </Container>
</AppShellMain>
```

| Pieza                  | Regla                                                                                         |
| ---------------------- | --------------------------------------------------------------------------------------------- |
| Título                 | `Heading level={1}`, uno por documento. El tamaño va aparte de la semántica                   |
| Ancho                  | Sale de `Container`. La pantalla no declara `max-w-*`                                         |
| Margen lateral         | Lo pone `AppShellMain`. `Container` no suma el suyo ahí dentro: no pases `gutter={false}`     |
| Acciones               | En la cabecera, una sólida como mucho y hasta tres en `outline`. Las demás, en «Más acciones» |
| `gapY` en la fila      | `InlineStack` envuelve: con un título largo, las acciones bajan de renglón sin apretarlo      |
| `min-w-0` en el título | Sin él, un título largo empuja las acciones fuera del contenedor                              |

**La acción sólida de la cabecera es la tarea a la que se viene.** Crear en un
listado. Guardar no es una de ellas: va en la `SaveBar`, como dice
[Ajustes](#5-ajustes). Una pantalla que solo se lee, sin una tarea única, no
lleva ninguna sólida en la cabecera; los bloques de su contenido, como una
tarjeta de anuncio, llevan la suya. Con más de tres secundarias a la vista
ninguna se distingue y la fila ya no cabe junto a un título largo. Polaris no
fija un número: mide el ancho y pasa al menú lo que no cabe. Elise lo fija en
tres para que la revisión no dependa del ancho de la ventana. El botón de icono
de «Más acciones» no cuenta: no es una acción sino el sitio donde están las
demás.

**En estrecho, las secundarias se juntan en un menú.** Por debajo de `sm`
(640px) queda a la vista la sólida, y las demás pasan a un único `DropdownMenu`
abierto desde un botón de icono, como en el ejemplo, porque a 360px tres
botones y un título no caben en una fila. Polaris también las enrolla.
En la cabecera de una pantalla esto
manda sobre el `ButtonGroup` que baja los botones de renglón. Si el menú lleva
algo sin botón propio, como Eliminar, el disparador queda a la vista en todo
ancho y solo las entradas repetidas llevan `sm:hidden`.

El contenido de las cuatro se reparte en `Section`, una por grupo. La tabla de
un listado es su propia tarjeta, con su nombre en `TableCaption` o, en
`DataTable`, en `accessibilityLabel`, y va sin `Section`; dentro de un grupo con
título va como dice
[Tabla de índice](patrones-bloque.md#2-tabla-de-índice). Un grupo es
un solo tema: si su `heading` junta dos que se entienden por separado, como
«Envío y pagos», son dos grupos; «Términos y condiciones» es uno.
Una pantalla que ponga contenido suelto
entre secciones pierde el ritmo vertical y deja huérfano lo que no está en
ninguna.

**Un grupo pasa a su propia pantalla cuando tiene su propio guardar.** Si sus
cambios se guardan con una barra propia, aparte de los del resto, deja de ser
una sección y queda detrás de un
[Menú de subpantallas](patrones-bloque.md#4-menú-de-subpantallas). Un listado
dentro de la ficha, como las variantes de un producto, sigue siendo una sección
mientras se guarde con ella. Lo que aplica al instante no tiene guardar y se
queda en la misma pantalla, en su propia sección. Dos barras de guardado en una
pantalla dejan sin saber cuál guarda qué. Primer advierte lo mismo.

**La navegación depende de cuántos destinos hay.** Hasta cinco, en la segunda
fila de la cabecera con `AppShellHeaderNav`; desde seis, en la barra lateral con
`AppShellNav`. Ninguno de los dos casos va en `Tabs` dentro de
la página: ver [Pocos destinos](componentes.md#pocos-destinos-la-segunda-fila).

**La pantalla con más de un panel que se desplaza por su cuenta lleva
`AppShellMain fill`.** Un editor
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

**Es la única pantalla sin título a la vista.** El nombre de la aplicación ya
está en la barra, y repetirlo como encabezado gasta el primer renglón. El
`Heading level={1}` va igual, con ese nombre y `className="sr-only"`, para
que el documento siga teniendo un título que el lector de pantalla encuentre.

**El aviso se descarta, salvo que pida actuar.** Un aviso que no se va deja de
leerse, así que lleva `onDismiss`. El que
pide una acción para que algo siga funcionando no lo lleva y se queda hasta que
se resuelve. Polaris tampoco deja descartar el banner que pide una acción
obligatoria.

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

**Crear usa la disposición de la ficha.** Vale para un registro cuyos datos se
llenan en su ficha. Uno cuyos datos son una tarea corta, como un nombre, un
código y una descripción, se crea y se edita en un diálogo
([# 7](#7-diálogo-o-pantalla)), aunque tenga página para lo que cuelga de él:
los miembros de un grupo o los permisos de un rol. Lo que decide es dónde se
editan sus campos, no si el registro tiene página; crear y editar usan el mismo
sitio. Quien crea un registro aprende ahí cómo se ve y dónde se edita después.
Polaris también crea y edita en la misma disposición.

La misma disposición no es la misma pantalla vacía. Crear se diferencia de
editar en lo que todavía no existe. Lo que cuelga del registro es lo que se
guarda aparte y necesita que el registro exista; un listado que se guarda con
la ficha, como las variantes de un producto, sí sale al crear.

| Al crear                                                                                                                                                  | En la ficha ya creada                     |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| Los campos que quedan fijos, como un documento o un tipo, se llenan                                                                                       | Se muestran como dato, sin campo          |
| Lo que cuelga del registro, como sus miembros o su historial, no aparece, ni su `Badge` de estado ni las acciones sobre él                                | Aparece en sus secciones y en la cabecera |
| Una comprobación que va antes, como buscar si el documento ya existe, es la primera sección, y los campos de las demás llevan `disabled` hasta resolverla | No aparece                                |

Los textos de guardar y descartar también nombran lo nuevo, como dice
[# 6](#6-los-estados-de-una-pantalla). No hay un paso intermedio en un diálogo
antes de llegar a ella: lo que se configuraría ahí va en la ficha, y así cada
campo se aprende en un solo sitio. El título dice qué se crea, como «Pedido
nuevo», y tras guardar la pantalla queda en la ficha del registro, ya con su
nombre.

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
valor que se escriba en ellos. Los 672px de `sm` son el paso de la escala más
cercano al ancho estrecho de la página de Polaris, 662px
(`--pg-layout-width-primary-max`).

**Se guarda con `SaveBar`, y solo con ella.** Aparece en cuanto hay un cambio,
con una sección o con diez, y lleva guardar y descartar a un sitio fijo que no
se desplaza con el formulario. Dentro del marco ese sitio es la cabecera:
`AppShellSaveBar` la pinta en el sitio del buscador, o al final si no lo hay.
Fuera del marco, la `SaveBar` flota abajo. No hay botón de guardar al pie: en
una página larga hay que bajar a buscarlo, y con la barra serían dos botones que
hacen lo mismo. Shopify también retiró `PageActions`, las acciones al pie, en
favor de su barra de guardado.
Cómo se conecta está en
[Componentes](componentes.md#la-barra-de-guardado-va-en-la-pantalla).

**El interruptor aplica al instante y nunca va con guardar.** Un `Switch`
cambia el ajuste en el momento en que se pulsa, sin `SaveBar` que lo confirme.
Si el grupo se guarda con la barra, la opción va en `Checkbox`. Un interruptor
que espera a la barra se ve encendido sin estarlo, y deja sin saber cuándo se
aplicó el cambio. Polaris, Primer y Carbon lo reservan igual para lo que aplica
al instante.

**Lo que aplica al instante va en su propia sección.** Un `Switch`, un orden
que se arrastra o cualquier control que guarda solo no comparte `Section` con
campos que esperan la barra. La barra que aparece o no aparece es lo que le
dice al usuario cuál de las dos tocó, sin texto que lo explique, y eso solo se
lee si cada forma tiene su sección. Primer evita mezclarlas en un formulario y
en una página; acá basta con separarlas por sección.

**Un cambio instantáneo que no se ve se confirma.** Si el control ya muestra el
cambio, como un interruptor que se mueve o una fila que cambia de lugar, no
lleva nada más. Si el efecto queda fuera de la vista al pulsarlo, nada dice que
se aplicó, así que se confirma con un toast, como guardar, para que las dos
confirmaciones se vean igual. Primer también pide confirmarlo.

**Lo que destruye va al final y aparte.** Restablecer o borrar la cuenta en la
misma sección que el nombre de la tienda invita a pulsarlo mientras se edita
otra cosa.

## 6. Los estados de una pantalla

Cualquiera de las cuatro pasa por estos estados, y cada uno tiene su sitio.

**Mientras carga, la forma de la pantalla.** El título fijo, como
«Pedidos», va con su texto real. Lo que llega con los datos va en `Skeleton`:
el título de una ficha, que es el nombre del registro, porque un texto
provisional que cambia al llegar se lee dos veces; y las acciones sobre el
registro, que no se pueden pulsar sobre uno que quizá no existe. La de crear de
un listado, que no depende de ningún registro, va activa. El `Skeleton` toma la
forma de lo que llega: filas para una tabla, bloques para una tarjeta. No hay un
spinner a pantalla entera, que deja la vista vacía y no dice qué viene. Polaris
arma su página de carga de la misma forma.

**El esqueleto aparece pasado un segundo.** Antes, la pantalla muestra solo el
marco con el título fijo, y el anuncio de carga espera lo mismo. Una carga más
corta que eso no muestra nada, y así no parpadea un esqueleto que se va antes de
leerse. Primer tampoco muestra carga en lo que dura menos de un segundo.

**La carga se anuncia al empezar y al terminar.** `Skeleton` lleva `aria-busy`
y no se anuncia, así que la pantalla lleva un único
`<span role="status" className="sr-only">` montado desde el principio, al que
solo se le cambia el texto: «Cargando pedidos» mientras carga, y «Pedidos
cargados» o el título del `EmptyState` al terminar. Una región que se monta
con el texto ya puesto no se anuncia, y sin el aviso del final quien no ve la
pantalla no sabe cuándo puede seguir. Primer pide lo mismo: una región
`role="status"` siempre montada que avisa al empezar, al terminar y al fallar.
Una
`Table` con `loading` anuncia el inicio en su propia región, con su
`loadingLabel`; el final, que esa región no dice, lo anuncia la región de la
pantalla.

**Si no carga, el marco se queda.** La cabecera y la navegación siguen en pie,
y en el sitio del contenido va un `EmptyState` que dice qué pasó y ofrece una
salida. Ninguno muestra el código del error, que no le dice al usuario qué
hacer. GOV.UK tampoco lo muestra en sus páginas de 404 y de 500.

| Qué pasó                  | El título dice                   | La salida         |
| ------------------------- | -------------------------------- | ----------------- |
| Falló al traer los datos  | Que no se pudo cargar            | Reintentar        |
| El registro no existe     | Que no se encontró               | Volver al listado |
| No tiene permiso para ver | Que no tiene acceso a esta vista | Volver al inicio  |

**Salir con cambios pide confirmar.** Mientras la `SaveBar` está a la vista,
navegar a otra pantalla pregunta si descartar los cambios o seguir editando. La
`SaveBar` lleva `retain`, que cubre cerrar la pestaña y recargar. La navegación
interna la conecta la pantalla con su enrutador, que lee el mismo `dirty` y abre
`SaveBarDiscardDialog`, el diálogo que abre «Descartar» en la barra: las dos
salidas preguntan lo mismo, con los textos ya traducidos y, si la barra lleva
textos propios, con los mismos.

Al crear no hay cambios sobre algo que exista, así que los textos nombran lo
que se pierde: la barra dice «Pedido sin guardar» con `message`, y la
confirmación «¿Descartar el pedido?» con `confirmTitle` y `confirmDescription`.
Una pantalla que crea sin guardar, como redactar un mensaje que se envía,
no lleva `SaveBar`, porque su acción no es guardar. Con algo escrito, abre
`SaveBarDiscardDialog` sola al salir, con textos que nombran lo que se pierde,
como «¿Descartar el mensaje?», y llama a `useRetain`, que cubre cerrar la
pestaña y recargar como el `retain` de la barra.

**Guardar bien se confirma con un toast.** El título dice qué pasó en tres
palabras como mucho, como «Pedido guardado», para leerse de un vistazo antes de
que se vaya. La descripción dice qué cambia para el usuario, como «Ya se ve en
la tienda». Sale abajo al centro, lejos de la cabecera. El toast de Polaris
React tiene el mismo tope pero es un solo texto; en Elise lleva descripción,
porque «guardado» solo no dice dónde se nota.

**Un error que el usuario tiene que resolver no va en un toast.** Se va solo
antes de que se pueda leer y actuar. Si guardar falla, el formulario conserva
lo escrito, la barra sigue a la vista y arriba del formulario va un `Alert` en
`danger` que dice qué pasó y se queda hasta que se resuelve. El toast `error`
queda para lo que no causó el usuario y no tiene que resolver ahí, como «Sin
conexión». Polaris reparte igual su banner y su toast. Si el servidor rechaza
campos concretos, mandan los errores de campo de abajo: el resumen si son dos o
más, y si es uno, el error en su campo. El `Alert` de fallo es para cuando no
hay campo que señalar. Nunca van los dos.

**Un error de formulario se avisa en su campo.** Cada campo con error lleva su
`InlineError`. Si el envío falla en dos campos o más, arriba del formulario va
además un `ErrorSummary` con la lista de lo que hay que hacer, cada punto
enlazado a su campo, y el título dice cuántos cambios faltan: «Para continuar,
haga 2 cambios», no «Hay 2 errores». Con un solo error no hay resumen: el foco va
al campo, que ya dice qué falta, y un aviso arriba repetiría lo mismo. El foco
tampoco cae en un sitio imprevisto: va directo a lo que hay que corregir, que
es adonde llevaría el único enlace del resumen. La guía de mensajes de error de
Polaris reservaba el aviso de página para cuando hay varios errores que resumir
(versión de enero de 2024, `24ad69af64`); GOV.UK pone el resumen siempre. Si el
foco ya estaba en ese campo, como al pulsar Intro dentro, el error se anuncia en
una región viva oculta, y si el campo no está en la pantalla, sale el resumen.
Al enviar se anuncia el resumen o, con un solo error, el campo o esa región: el
`InlineError` de un campo no es región viva y se lee por `aria-describedby` al
llegar al campo, y así tres errores no suenan como cuatro alertas seguidas.

Al enviar, el foco va al resumen, o al campo si falla uno solo: `ErrorSummary`
va siempre montado y lo decide una vez por cada valor nuevo de `submitCount`.
Con `useZodForm` va `FormErrorSummary`, que lee los errores y el contador del
formulario y enlaza cada error a su `FormField`; el formulario va con
`shouldFocusError: false` para que react-hook-form no lleve el foco al primer
campo. `Form`, que valida con el navegador y no llega a enviar, sí lo lleva; el
resumen se enfoca después y gana, y la pantalla sube su contador en el
`onInvalid` del formulario y en cada respuesta del servidor con errores.

## 7. Diálogo o pantalla

**Un diálogo es para una decisión o una tarea corta.** Confirmar, elegir una
opción, escribir un nombre. Una tarea va en su propia pantalla si en
`DialogContent size="lg"`, sobre una pantalla de 1280 por 800, su cuerpo
tendría que desplazarse, o si necesita ver el resto de la página para llenarse.
En una pantalla más baja el cuerpo se desplaza en vertical, nunca en
horizontal. Un diálogo que se desplaza esconde parte de la tarea tras su borde
y tapa la página que habría que consultar. Primer y Carbon admiten un cuerpo
que se desplaza: Carbon manda a una página lo que no cabe en el diálogo grande,
y Primer pide considerarla antes de usar el extragrande. Elise corta antes, en
el desplazamiento, porque a 1280 por 800 el diálogo grande ya mide 980 por
640px, cuatro quintos de la vista, y lo que no cabe ahí es una pantalla.

## 8. Cómo se revisa

Ninguna regla de esta página tiene comprobación automática. La tabla da la
prueba de cada una sobre la pantalla terminada: las que nombran código se
encuentran buscando en él, y las demás se miran sobre la pantalla.

| Regla                                      | Cómo se revisa                                                                                                                                                                                                    |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| El título                                  | El documento tiene un solo `h1`, y es un `Heading level={1}`                                                                                                                                                      |
| El ancho                                   | La pantalla no lleva `max-w-*`: el ancho sale de `Container size`                                                                                                                                                 |
| Un grupo, un tema                          | Ningún `heading` de `Section` junta dos temas que se entienden por separado                                                                                                                                       |
| El título de crear                         | Crear dice qué se crea, como «Pedido nuevo», y tras guardar muestra el nombre del registro                                                                                                                        |
| Lo instantáneo que no se ve                | Un control instantáneo cuyo efecto queda fuera de la vista lanza un toast al aplicarse                                                                                                                            |
| Sin código de error                        | Ningún `EmptyState` de fallo muestra un código, y su título y su salida siguen la tabla de # 6                                                                                                                    |
| El interruptor nunca va con guardar        | Ningún `Switch` guarda su valor con la barra                                                                                                                                                                      |
| Un error que se resuelve no va en un toast | Cada `toast({ variant: "error" })` dice algo que el usuario no causó                                                                                                                                              |
| Sin botón de guardar al pie                | Ningún `Button` de «Guardar» ni `type="submit"` fuera de la barra en una pantalla con `SaveBar`                                                                                                                   |
| Lo instantáneo, en su propia sección       | Un control que guarda solo no comparte `Section` con campos de la barra                                                                                                                                           |
| Una sólida como mucho                      | La cabecera tiene a lo sumo un `Button` sólido y tres en `outline` con texto, y ningún sólido si solo se lee                                                                                                      |
| Las secundarias en un menú                 | A 360px, a la vista solo la sólida, si la hay, y las secundarias en un botón de icono                                                                                                                             |
| Mientras carga                             | Con la red lenta, el esqueleto sale pasado un segundo y el lector anuncia una vez que carga y otra al terminar                                                                                                    |
| Lo que no carga deja el marco              | Con la red cortada, la cabecera y la navegación siguen a la vista                                                                                                                                                 |
| Salir con cambios pide confirmar           | Con la barra a la vista, recargar pide confirmar y pulsar un enlace del menú abre `SaveBarDiscardDialog`, con los mismos textos que la barra                                                                      |
| Salir de redactar pide confirmar           | Con algo escrito y sin `SaveBar`, recargar pide confirmar por `useRetain` y un enlace del menú abre `SaveBarDiscardDialog` con lo que se pierde                                                                   |
| Al crear, los textos nombran lo nuevo      | Una ficha nueva pasa `message`, `confirmTitle` y `confirmDescription`; ninguna dice «cambios» ni «lo que editó»                                                                                                   |
| El resumen de errores                      | Enviar con dos campos mal deja el foco en el resumen, con dos enlaces; con uno, en el campo y sin resumen                                                                                                         |
| Un grupo con su propio guardar             | Ninguna pantalla tiene dos `SaveBar` a la vista a la vez                                                                                                                                                          |
| El orden del Inicio                        | Las partes siguen el orden de la tabla y el `h1` está con `sr-only`                                                                                                                                               |
| El aviso se descarta                       | Cada `Alert` del Inicio lleva `onDismiss`, salvo el que pide una acción                                                                                                                                           |
| Crear usa la ficha                         | Crear abre el mismo sitio donde se editan los datos: la disposición de la ficha o, si son una tarea corta, el diálogo                                                                                             |
| Crear difiere de editar                    | Un campo fijo es campo al crear y texto en la ficha; lo que cuelga, el estado y las acciones no salen al crear; con una comprobación previa, los campos de las demás secciones llevan `disabled` hasta resolverla |
| Las acciones mientras carga                | Con la red lenta, las acciones sobre el registro están en `Skeleton` y la de crear está activa                                                                                                                    |
| El título del toast                        | Cada `toast()` lleva un `title` de tres palabras como mucho y una `description`                                                                                                                                   |
| Un solo error                              | Con un solo campo mal, enviar con el ratón deja el foco en el campo y sin resumen; con Intro dentro del campo, el lector anuncia el error                                                                         |
| Un error en un campo que no se ve          | Con un `setError` sobre un campo que no está en la página, sale el resumen                                                                                                                                        |
| Un error de servidor en un campo           | Con un solo error de servidor sobre un campo, el foco va a ese campo y no sale el `Alert` de fallo                                                                                                                |
| El resumen o el `Alert` de fallo           | Con errores de servidor sobre dos campos, la pantalla muestra el resumen y no el `Alert` de fallo                                                                                                                 |
| Diálogo o pantalla                         | A 1280 por 800, el cuerpo de un `DialogContent size="lg"` no se desplaza                                                                                                                                          |
