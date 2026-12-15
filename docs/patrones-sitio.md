# Patrones del sitio

Un sitio público, a diferencia de un panel de administración, se recorre por su
menú o se abre desde un enlace suelto. Sus páginas no usan `AppShellMain`: las
pantallas del panel están en [Patrones de pantalla](patrones-pantalla.md).

Las reglas transversales están en [Reglas de interfaz](reglas-ui.md).

## 1. El ancho de una página

La cabecera de la página, con las migas y el título, va en el mismo
`<Container size="lg">` en todas. Lo que cambia es el contenido, según de dónde
cuelga la página:

| Página                                                     | Contenido                                                                                                                                        |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Cuelga del menú del sitio: un texto, una lista, una ficha  | `<Container size="reading" align="start">`, bajo el título                                                                                       |
| Cuelga del menú y lleva índice                             | El de la cabecera, `<Container size="lg">`, en dos columnas: el índice y la lectura en `<Container size="reading" align="start" gutter={false}>` |
| Suelta y se lee: una noticia, un aviso                     | `<Container size="reading">`, centrado                                                                                                           |
| Suelta y se llena: un formulario, los datos de uno         | `<Container size="sm">`, centrado                                                                                                                |
| De datos: una tabla, un calendario, un catálogo en rejilla | El de la cabecera, `<Container size="lg">`                                                                                                       |

En una página que cuelga del menú importa dónde está uno, y la lectura arranca
en el borde del título. Si la sección lleva índice, el índice ocupa la columna
izquierda bajo el título, de 240px, y la lectura empieza a su derecha, a 32px;
lo que acompaña va a la derecha de la lectura. Por debajo de 1024px el índice
deja su columna y la lectura ocupa el ancho: la sección se recorre desde un
`Accordion` sobre la lectura. El título no se corre: la cabecera queda en el mismo
sitio en todas las páginas, y quien pasa de una página con índice a otra sin él
no ve saltar las migas. A una página suelta se llega desde una lista o un aviso,
no recorriendo el sitio, y se lee sola en el centro. Por lo mismo, solo la que
cuelga del menú lleva migas: empiezan en la portada y terminan en la página de
arriba, porque el título ya nombra la actual.

**Una página suelta se mide por lo que lleva.** Un texto corrido pide `reading`,
768px, que con texto de 16px deja unos 90 caracteres por línea; `lg` dejaría
más de 130. Un formulario o una sola tarea pide `sm`, más angosto, porque a
más ancho los campos quedan más largos que lo que se escribe en ellos, como en
[Ajustes](patrones-pantalla.md#5-ajustes).

## 2. Cómo se revisa

Ninguna regla de esta página tiene comprobación automática. Se miran sobre la
página terminada:

| Regla                    | Cómo se revisa                                                                                                                                                                                                                                     |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| La cabecera              | Las migas y el título van en `<Container size="lg">`, igual en todas las páginas                                                                                                                                                                   |
| El contenido             | El `Container` del contenido es el de la fila de la tabla que describe la página                                                                                                                                                                   |
| La lectura junto al menú | En una página del menú, el texto empieza en el borde del título, con `align="start"`; con índice y desde 1024px, el índice empieza ahí y el texto a su derecha; por debajo, el texto empieza en el borde y el índice va en un `Accordion` sobre él |
| Las migas                | Solo las lleva la página del menú, y terminan en la página de arriba                                                                                                                                                                               |
