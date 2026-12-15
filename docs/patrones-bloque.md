# Patrones de bloque

Un bloque ocupa una `Section` dentro de una pantalla y se combina con otros. La
tabla de índice es la excepción: `Table` ya es su tarjeta.
Los diez que siguen cubren lo que aparece en un panel de administración de
Calumet.

Las cuatro pantallas que los contienen están en
[Patrones de pantalla](patrones-pantalla.md). Las reglas transversales, en
[Reglas de interfaz](reglas-ui.md).

## 1. Estado vacío

Aparece donde iban los datos, cuando no hay ninguno o no se pudieron mostrar.
Cuando viene de un fallo, el título dice qué pasó en vez de lo que falta, como
manda [Los estados de una
pantalla](patrones-pantalla.md#6-los-estados-de-una-pantalla).

| Parte       | Componente                                      |
| ----------- | ----------------------------------------------- |
| Ilustración | `Image` con `aspectRatio`, máximo 200px de lado |
| Título      | `EmptyStateTitle`                               |
| Explicación | `EmptyStateDescription`, máximo 450px de ancho  |
| Salidas     | `EmptyStateActions` con una o dos               |

**Siempre lleva una salida.** Un estado vacío sin acción deja al usuario sin
saber qué hacer, y la pantalla se lee como rota.

**El título nombra lo que falta**, con la forma «Todavía no hay pedidos». Un
«Sin resultados» a secas obliga a deducir de qué se trata.

Cuando el vacío viene de un filtro, el título nombra el término buscado y la
acción quita el filtro. Dónde va cada uno de los dos casos está en
[Listado](patrones-pantalla.md#3-listado).

## 2. Tabla de índice

Los registros en filas, con selección múltiple y acciones en lote.

| Parte            | Componente                                         |
| ---------------- | -------------------------------------------------- |
| El conjunto      | `Table`, que arma su tarjeta                       |
| Su nombre        | `TableCaption`, o `caption` en `DataTable`         |
| Buscador y orden | `Table` con la ranura `filters`                    |
| Selección        | `Checkbox` en la primera celda de cada fila        |
| Fila que navega  | `Table` con `clickDelegate` apuntando a la casilla |
| Miniatura        | `Thumbnail` dentro de un `Clickable`               |
| Estado           | `Badge`                                            |
| Paginación       | `Table` con `paginate`                             |

**La fila entera activa su casilla.** `clickDelegate` recibe el `id` de la
casilla, de modo que pulsar cualquier parte de la fila la marca sin obligar a
apuntar a un cuadrado de 16px.

**La tabla es su propia tarjeta.** `Table` pone el contorno, el encabezado y el
pie, así que va sola, sin una `Section` alrededor. Su nombre lo pone
`TableCaption`, visible o con `sr-only`: nombra la tabla, y en el modo lista es
el texto que se lee antes de las filas. `DataTable` lo recibe en `caption`. Si comparte
tarjeta con algo más, como el título de una `Section` en una ficha, la sección va con
`padding="none"` y la tabla con `bare`, que le quita el contorno: así llega al
borde y no quedan dos marcos concéntricos. Se revisa buscando `Table` y
`DataTable`: la que va sola lleva `TableCaption` o `caption`; cada `Table bare` está en una `Section` con
`heading` u otro contenido y con `padding="none"`, sin `frameClassName` que le
devuelva el borde; y ninguna `Section` sin `heading` lleva solo una tabla.

**El nombre no va subrayado ni en azul.** Cuando `clickDelegate` apunta al
enlace del nombre, la fila entera ya es el destino y lo dice el cursor y el
fondo al apuntarla. Un enlace subrayado en azul en cada fila repite eso mismo y
llena la columna de ruido. Va en peso medio, con un `Link` en `tone="neutral"`
y `underline="hover"`, que solo se subraya al apuntarlo.

**El vacío con filtros va en `TableEmpty`.** Ocupa el sitio de las filas y
deja la barra de filtros en pie, porque la salida es quitar el filtro. Se
declara al lado del cuerpo y sale cuando `empty` lo dice; con eso la franja de
paginar desaparece, ya que sin filas no hay páginas.

```tsx
<Table
  empty={hayFiltros && filas.length === 0}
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

**La tabla decide entre tabla y lista.** `Table`, con `variant="auto"` por
omisión, pasa a lista cuando el ancho que tiene disponible baja de 490px, donde
tres columnas ya no caben sin partir el texto por letras.

## 3. Lista de recursos

Los registros en filas, reconocibles por algo que no es texto tabulado.

| Parte            | Componente                                 |
| ---------------- | ------------------------------------------ |
| El conjunto      | `Section` con `padding="none"`             |
| Filtros          | `SearchField` y un `Popover` con etiquetas |
| Filtros puestos  | `Chip` con `onRemove`                      |
| Cada fila        | `Clickable` con `href`                     |
| Identidad visual | `Avatar` o `Thumbnail`                     |
| Cuántos hay      | Un `Checkbox` con el recuento como rótulo  |

Se separa de la tabla de índice en qué hace reconocible al registro. Una lista
de clientes con avatar se lee mejor así, porque la columna de la imagen ocupa
más que las tres de texto juntas. Con más de cuatro datos por registro, la
tabla gana.

## 4. Menú de subpantallas

Una sección que solo lleva a otras pantallas, sin contenido propio.

| Parte              | Componente                                           |
| ------------------ | ---------------------------------------------------- |
| El conjunto        | `Section` con `padding="none"`                       |
| Cada destino       | `Clickable` con `href`                               |
| Dentro de cada uno | Icono, título, una línea de detalle y `ChevronRight` |
| Entre destinos     | `Separator`                                          |

```tsx
<Section heading="Configuración" padding="none">
  {destinos.map((destino, n) => (
    <div key={destino.href}>
      {n > 0 ? <Separator /> : null}
      <Clickable href={destino.href} padding={3} accessibilityLabel={`Abrir ${destino.titulo}`}>
        …
      </Clickable>
    </div>
  ))}
</Section>
```

El `accessibilityLabel` hace falta porque dentro van un título y un párrafo, y
anunciarlo entero da un nombre largo que no dice a dónde lleva.

## 5. Tarjeta de métricas

Tres o cuatro números del negocio, cada uno con su variación.

| Parte          | Componente                              |
| -------------- | --------------------------------------- |
| El conjunto    | `Section`                               |
| Cada métrica   | `Clickable` con `href` al informe       |
| Rótulo         | `Text` con `size="sm"` y `tone="muted"` |
| Cifra          | `Text` con `size="2xl"`                 |
| Variación      | `Badge` con tono según el signo         |
| Entre métricas | `Separator` vertical                    |

**Cada métrica es un enlace.** Un número sin destino deja al usuario mirando un
dato que no puede investigar.

**El tono del badge sigue al negocio, no al signo.** Una devolución que baja es
`success` aunque el número caiga.

Por debajo de 400px de ancho de contenedor, las métricas pasan a una columna y
los separadores verticales se quitan.

## 6. Tarjeta de anuncio

Ofrece algo que el usuario todavía no usa, con una ilustración al lado.

| Parte       | Componente                              |
| ----------- | --------------------------------------- |
| El conjunto | `Section`                               |
| Texto       | Título, un párrafo y un `Button`        |
| Ilustración | `Image`, a la derecha en pantalla ancha |

**Una sola por pantalla.** Dos anuncios compitiendo se leen como publicidad y
el usuario deja de mirarlos.

**Se puede descartar.** Un anuncio que vuelve en cada visita después de que el
usuario lo ignoró tres veces es ruido.

## 7. Tarjeta de contenido

Presenta una pieza de contenido con su imagen, como un vídeo o un artículo.

| Parte       | Componente                           |
| ----------- | ------------------------------------ |
| El conjunto | `Section` con `padding="none"`       |
| Imagen      | `Image` con `fill` y `aspectRatio`   |
| Texto       | Título y párrafo, con relleno propio |
| Acción      | `Button` o `Link` al pie             |

La imagen llega al borde de la tarjeta, de ahí el `padding="none"`. El texto
lleva su propio relleno para no quedar pegado al filo.

Se separa de la tarjeta de anuncio en el propósito. Esta muestra contenido que
el usuario pidió ver; la de anuncio ofrece algo que no pidió.

## 8. Guía de puesta en marcha

Los pasos que faltan para dejar la aplicación lista, con su progreso.

| Parte           | Componente                                   |
| --------------- | -------------------------------------------- |
| El conjunto     | `Section`                                    |
| Progreso        | `Progress` con el porcentaje de pasos hechos |
| Cada paso       | `Checkbox` con su título y su detalle        |
| Acción del paso | `Button` dentro del paso                     |
| Entre pasos     | `Separator`                                  |

**Los pasos se marcan solos.** Una casilla que el usuario tiene que marcar a
mano miente sobre el estado real de la configuración.

**Desaparece al terminar.** Una guía completa que sigue ocupando el inicio
gasta el sitio de algo que sí cambia.

## 9. Pie de ayuda

Una línea al final de la pantalla que lleva a la documentación.

```tsx
<Text size="sm" tone="muted" align="center">
  Aprendé más sobre <Link href="/ayuda/pedidos">cómo se cobran los pedidos</Link>.
</Text>
```

**El enlace nombra el destino.** Un «hacé clic acá» no dice a dónde lleva, y un
lector de pantalla que recorre solo los enlaces anuncia una lista de «acá».

**Uno por pantalla, al final.** Repartir enlaces de ayuda por el medio compite
con el contenido.

## 10. Conexión de cuenta

Muestra si hay una cuenta externa conectada y deja conectarla o desconectarla.

| Parte       | Componente                                                  |
| ----------- | ----------------------------------------------------------- |
| El conjunto | `Section`                                                   |
| Estado      | Nombre del servicio y una línea con `tone="muted"`          |
| Acción      | `Button`, sólido para conectar y `outline` para desconectar |
| Condiciones | Un párrafo debajo, con lo que el usuario acepta             |

**Las condiciones van a la vista antes de conectar.** Un usuario que descubre
la comisión después de conectar la cuenta tiene motivo para desconfiar.

Desconectar destruye una relación, así que pasa por `AlertDialog`.

## Lo que no se documenta

**La tarjeta de aplicación** del catálogo de Shopify queda fuera. Vende otra
aplicación dentro de la propia, y Calumet no tiene un catálogo donde eso
aparezca.

**El campo de moneda y el de URL** se resuelven con lo que ya existe. El
primero es un `NumberField` con `prefix`, y el segundo un `Input` con
`type="url"` dentro de un `Field`.

**La celda de rejilla** se resuelve con `Box` y una clase de colocación como
`col-span-2`.
