# Patrones del sitio

Un sitio público, a diferencia de un panel de administración, se recorre por su
menú o se abre desde un enlace suelto. Sus páginas no usan `AppShellMain`: las
pantallas del panel están en [Patrones de pantalla](patrones-pantalla.md).

Las reglas transversales están en [Reglas de interfaz](reglas-ui.md).

## 1. El ancho de una página

La cabecera de la página, con el título, tiene el mismo ancho y la misma
alineación en todas. Lo que cambia es el contenido, según de dónde cuelga la
página:

| Página                                                      | Contenido                                                  |
| ----------------------------------------------------------- | ---------------------------------------------------------- |
| Cuelga del menú del sitio: un texto, un catálogo, una ficha | `<Container size="reading" align="start">`, bajo el título |
| Suelta y se lee: una noticia, un aviso                      | `<Container size="reading">`, centrado                     |
| Suelta y se llena: un formulario, los datos de uno          | `<Container size="sm">`, centrado                          |
| De datos: una tabla, un calendario, una rejilla             | El ancho entero                                            |

En una página que cuelga del menú importa dónde está uno, y la lectura arranca
en el borde del título; un índice de la sección va a su izquierda y lo que
acompaña, a su derecha. A una página suelta se llega desde una lista o un aviso,
no recorriendo el sitio, y se lee sola en el centro. Por lo mismo, solo la que
cuelga del menú lleva migas: empiezan en la portada y terminan en la página de
arriba, porque el título ya nombra la actual.

**Una página suelta se mide por lo que lleva.** Un texto corrido pide `reading`,
que deja la línea en el largo que se lee de un tirón. Un formulario o una sola
tarea pide `sm`, más angosto, como el ancho estrecho de Polaris para una tarea
única.
