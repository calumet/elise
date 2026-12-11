# Patrones de pantalla

Un panel de administración tiene cuatro clases de pantalla. Cada una se
reconoce por lo que el usuario viene a hacer, y todo lo demás que aparece en
ella es un bloque de [Patrones de bloque](patrones-bloque.md).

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
        <Text as="h1" size="xl" weight="semibold">
          Pedidos
        </Text>
        <Text as="p" size="sm" tone="muted">
          Los últimos treinta días
        </Text>
      </BlockStack>
      <ButtonGroup>
        <Button variant="outline">Exportar</Button>
        <Button>Crear pedido</Button>
      </ButtonGroup>
    </InlineStack>

    {/* las secciones de la pantalla */}
  </Container>
</AppShellMain>
```

| Pieza                  | Regla                                                                                      |
| ---------------------- | ------------------------------------------------------------------------------------------ |
| Título                 | `Text as="h1"`, uno por documento. El tamaño va aparte de la semántica                     |
| Ancho                  | Sale de `Container`. La pantalla no declara `max-w-*`                                      |
| Margen lateral         | Lo pone `AppShellMain`. `Container` no suma el suyo ahí dentro: no pases `gutter={false}`  |
| Acciones               | Una sólida como mucho. El resto en `outline`                                               |
| `flex-wrap` y `gap-y`  | Sin envolver, tres botones piden 302px y a 360px de pantalla se salen de la banda de 228px |
| `min-w-0` en el título | Sin él, un título largo empuja las acciones fuera del contenedor                           |

El contenido de las cuatro se reparte en `Section`, una por grupo. Una pantalla
que ponga contenido suelto entre secciones pierde el ritmo vertical y deja
huérfano lo que no está en ninguna.

**La navegación depende de cuántos destinos hay.** Hasta cinco, en la segunda
fila de la cabecera con `AppShellHeaderNav`; desde seis, en la barra lateral con
`AppShellNav`. Ninguno de los dos casos va en `Tabs` dentro de
la página: ver [Pocos destinos](componentes.md#pocos-destinos-la-segunda-fila).

**La pantalla que no fluye hacia abajo lleva `AppShellMain fill`.** Un editor
con su panel de resultados, una consola, un maestro-detalle de dos paneles: no
son ninguna de las cuatro, porque el usuario no viene a recorrerlas sino a
trabajar dentro. Ahí no hay `Container` que tope el ancho, las franjas van de
canto a canto y lo que se desplaza es cada panel.

### Una página pública

La cabecera de la página, con el título, tiene el mismo ancho y la misma
alineación en todas. Lo que cambia es el contenido, según de dónde cuelga la
página:

| Página                                                      | Contenido                                                  |
| ----------------------------------------------------------- | ---------------------------------------------------------- |
| Cuelga del menú del sitio: un texto, un catálogo, una ficha | `<Container size="reading" align="start">`, bajo el título |
| Suelta o personal: una noticia, un aviso, los datos de uno  | `Container` `sm` o `md`, centrado                          |
| De datos: una tabla, un calendario, una rejilla             | El ancho entero                                            |

En una página que cuelga del menú importa dónde está uno, y la lectura arranca
en el borde del título; un índice de la sección va a su izquierda y lo que
acompaña, a su derecha. A una página suelta se llega desde una lista o un aviso,
no recorriendo el sitio, y se lee sola en el centro. Por lo mismo, solo la que
cuelga del menú lleva migas: empiezan en la portada y terminan en la página de
arriba, porque el título ya nombra la actual.

## 2. Inicio

El usuario viene a enterarse del estado general y a seguir a otra pantalla.

| Parte                | Bloque                                                                    |
| -------------------- | ------------------------------------------------------------------------- |
| Algo que atender ya  | `Alert` descartable, encima de todas las secciones                        |
| Números del negocio  | [Tarjeta de métricas](patrones-bloque.md#5-tarjeta-de-métricas)           |
| Qué falta configurar | [Guía de puesta en marcha](patrones-bloque.md#8-guía-de-puesta-en-marcha) |
| Algo que ofrecer     | [Tarjeta de anuncio](patrones-bloque.md#6-tarjeta-de-anuncio)             |
| Ayuda                | [Pie de ayuda](patrones-bloque.md#9-pie-de-ayuda)                         |

**Es la única pantalla sin título propio.** El nombre de la aplicación ya está
en la barra, y repetirlo como encabezado gasta el primer renglón.

**El aviso va arriba y se puede descartar.** Un aviso permanente en el inicio
deja de leerse a la tercera visita.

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
para eso tiene que seguir a la vista.

El segundo caso va en un `TableEmpty`, que ocupa el sitio de las filas y deja la
barra en pie. Se declara al lado del cuerpo y sale cuando `empty` lo dice; con
eso la franja de paginar desaparece, ya que sin filas no hay páginas.

```tsx
<Table
  empty={filas.length === 0}
  filters={<SearchField … value={escrito} onValueChange={setEscrito} onValueCommit={buscar} />}
>
  <TableHeader>…</TableHeader>
  <TableBody>…</TableBody>
  <TableEmpty>
    <EmptyState size="sm">…</EmptyState>
  </TableEmpty>
</Table>
```

**El buscador consulta solo.** Con las filas en memoria basta con
`onValueChange`. Si cada búsqueda va al servidor, `onValueCommit` la lanza tras
una pausa al escribir, con Intro o al vaciar, sin que la pantalla monte un
formulario ni su propio temporizador.

**La tabla decide entre tabla y lista.** `Table` con `variant="auto"` pasa a
lista por debajo de 490px, donde tres columnas ya no caben sin partir el texto
por letras.

## 4. Ficha

El usuario viene a leer o editar un registro concreto.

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

**Eliminar pasa por `AlertDialog`.** Destruye un registro y no hay deshacer.
Lo que actúa sobre el registro entero (duplicar, archivar, eliminar) va en la
fila del título, alineado a la derecha: las acciones frecuentes como botones y
el resto en «Más acciones». Eliminar va al final de ese menú, en `danger`. No
lleva sección de peligro al final: eso es de los [Ajustes](#5-ajustes). Desde
el listado, eliminar es una acción en lote sobre la selección
([Tabla de índice](patrones-bloque.md#2-tabla-de-índice)).

## 5. Ajustes

El usuario viene a cambiar algo que ya estaba configurado.

| Parte                 | Componente                                                        |
| --------------------- | ----------------------------------------------------------------- |
| Cada grupo            | `Section` con su `heading`                                        |
| Explicación del grupo | Un `Text` con `tone="muted"` dentro                               |
| Controles             | `Field`, `Switch`, `CheckboxGroup`, `Select`                      |
| Ir a un subajuste     | [Menú de subpantallas](patrones-bloque.md#4-menú-de-subpantallas) |
| Acciones destructivas | Su propia sección, al final (borrar la cuenta o el espacio)       |
| Cambios sin guardar   | `SaveBar`, flotando abajo mientras haya sin guardar               |

**El ancho baja a `sm`.** Una pantalla de ajustes es una columna de
formularios, y a los 1152px de `lg` los campos quedan más anchos que cualquier
valor que se escriba en ellos. Los 672px de `sm` son la medida más cercana a la
que usa la referencia, 662px.

**Un interruptor no necesita botón de guardar.** El resto de los controles sí,
y el botón vive al pie de la pantalla, no dentro de cada grupo.

**Con varias secciones, el pie no alcanza.** A los cinco grupos queda varias
pantallas por debajo del primer campo, así que quien cambia algo arriba pierde
de vista el único control que lo aplica y nada le dice que sigue sin guardarse.
Ahí entra `SaveBar`, que aparece mientras haya cambios y se lleva el guardar y
el descartar a una capa que flota abajo, sin mover lo que se está editando.
Dentro del marco va `AppShellSaveBar`: se escribe en la pantalla y la cabecera
la pinta en el sitio del buscador. El botón del pie se
queda: la barra avisa, no lo sustituye.

**Lo que destruye va al final y aparte.** Restablecer o borrar la cuenta en la
misma sección que el nombre de la tienda invita a pulsarlo mientras se edita
otra cosa.
