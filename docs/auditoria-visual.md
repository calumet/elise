# Auditoría visual

`pnpm audit:visual` corre con Playwright Test sobre la vitrina, `packages/web`,
en un Chromium headless y comprueba, sobre el DOM ya renderizado, cosas que el
typecheck no ve y una captura no delata a simple vista. Recorre la portada y la
página propia de cada componente que la tenga, así que una celda o una vista
ampliada nueva entra a la auditoría sin tocar nada más.

No sustituye mirar la pantalla. Atrapa la clase de defecto que se nota tarde:
dos iconos que se pisan por medio pixel, una fila corrida respecto de sus
hermanas, un fondo que desborda una esquina redondeada.

## Uso

```bash
pnpm build                                           # la vitrina se audita construida
pnpm audit:visual                                    # dos temas, tres anchos, con paneles
pnpm audit:visual --project=light-360                # una combinación de tema y ancho
pnpm audit:visual --grep="sin paneles"               # solo la página, sin abrir paneles
pnpm audit:visual --grep=movimiento                  # abrir y cerrar, con las animaciones activas
AUDIT_URL=http://localhost:3000/planes pnpm audit:visual   # contra otra página
```

Desde otro repositorio se usa el paquete `@calumet/elise-audit`, que trae la
sonda, las pruebas y Playwright, sin clonar Elise:

```bash
pnpm add -D @calumet/elise-audit
pnpm exec elise-audit install                        # el Chromium, una vez
pnpm exec elise-audit --url=http://localhost:3000/planes --project='light-*'
```

`--url` hace de `AUDIT_URL`, y el resto de argumentos va a Playwright Test.
Fuera de Elise no hay vitrina que levantar, así que sin URL no arranca.

Sin `AUDIT_URL`, Playwright levanta la vitrina con `vite preview` en el puerto
5173, o usa la que ya esté corriendo ahí. Con `AUDIT_URL` audita esa página, ruta
incluida. Sale con código 1 si hay hallazgos, y también si la página, tras sus
redirecciones, no responde con un estado 2xx.

Una aplicación sin tema oscuro se audita solo en claro, con
`--project='light-*'`. La prueba en oscuro pone la clase `.dark` y pinta los
fondos oscuros del tema bajo los colores propios de la aplicación, que solo
existen en claro: lo que salga ahí no lo ve nadie.

Una página que pide iniciar sesión se audita a través de la aplicación. Si su
servidor de desarrollo tiene una ruta que inicia sesión y redirige, `AUDIT_URL`
apunta a ella con la página de destino: la navegación sigue la redirección y lo
que se mide es el destino, ya con la sesión. En coma-front es
`/desarrollo/ingresar?destino=<ruta>`.

Cada combinación de tema y ancho es un proyecto: `light-360`, `light-768`,
`light-1280`, `dark-360`, `dark-768` y `dark-1280`. Lo que se rompe por
responsive se rompe donde aprieta, así que auditar solo en escritorio no ve
nada; las piezas caben de sobra y el defecto aparece cuando dejan de caber.
Playwright reparte los proyectos entre sus workers, en paralelo.

Cada proyecto corre tres pruebas. «página sin paneles» mide la página entera.
«paneles abiertos» pulsa cada disparador de panel, mide con el panel abierto y lo
cierra, porque la mitad de los defectos de alineación y de recorte solo existen
con el menú desplegado. Con un panel abierto se miden los paneles que flotan y
la sección del disparador, que es donde se abre lo que va en línea: el resto de
la página no cambió desde «página sin paneles». Medirla entera con cada uno de
los 83 disparadores de la vitrina llevó la prueba de 1,5 a 3 minutos.

«movimiento» es la única que no congela las animaciones, y corre solo en claro.
Abre y cierra cada control, lleva sus animaciones al primer y al último instante
y compara cada caja con su sitio en reposo. Así el resultado no depende de la
velocidad de la máquina. Si más de la cuarta parte de los controles no se dejan
medir, falla en lugar de pasar en verde.

No ve lo que es propio de Safari en iOS, como el teclado que empuja un drawer o
la selección de texto al mantener pulsado. Eso se mira en el simulador.

Las esperas no son tiempos fijos. Con las transiciones congeladas, un panel se
pinta en el siguiente frame, así que tras abrirlo se espera a que el disparador
cambie de estado, y tras Escape a que se vaya la capa flotante. Lo que se abre
en línea, como un acordeón, no se cierra con Escape y se deja abierto.

Si el entorno ya trae un Chromium, `CHROMIUM_PATH` evita que Playwright
descargue el suyo.

Son dos archivos de pruebas y una sonda, en `packages/audit`.
`visual-audit.config.mjs` declara los proyectos y el servidor.
`visual-audit.spec.mjs` abre la página, recorre los paneles e imprime el
informe. `visual-probe.js` es lo
que mide: se inyecta en la página y corre dentro del navegador, con una función
por chequeo.

## Que comprueba

| Chequeo           | Que busca                                                                         |
| ----------------- | --------------------------------------------------------------------------------- |
| **Radios**        | Radios fuera de la escala de tokens, que delatan un valor escrito a mano          |
| **Iconos**        | Iconos fuera de `12/14/16/20/24`, y cualquiera en píxeles fraccionarios           |
| **Tipografía**    | Tamaños de texto fuera de la escala, que pierden interlineado y tracking pareados |
| **Fraccionarios** | Controles cuyo alto no cae en pixel entero                                        |
| **Anidamiento**   | Un `<button>` dentro de otro, o cualquier interactivo anidado                     |
| **Solapamiento**  | Dos controles del flujo normal que se pisan                                       |
| **Hermanos**      | Dos hijos de una misma fila ocupando el mismo sitio en los dos ejes               |
| **Desborde**      | Un hijo que se sale de su contenedor sin que nada por encima lo recorte           |
| **Recorte**       | Un hijo opaco que pinta sobre la esquina redondeada de su contenedor              |
| **Alineación**    | Filas de una misma lista cuyo texto no arranca en la misma x                      |
| **Contraste**     | Pares texto/fondo por debajo de WCAG AA, componiendo capas semitransparentes      |
| **Relleno**       | Una caja sin borde ni fondo que suma su relleno lateral al de su contenedor       |
| **Pestañas**      | Una fila de pestañas que arranca antes que el contenido de su contenedor          |
| **Saltos**        | Una caja que se anima y además da un brinco al empezar o al terminar              |
| **Scroll**        | Un control que desplaza la página al abrirse o cerrarse                           |
| **Crecimiento**   | Un `textarea` de la vitrina que al alargarlo estira la página                     |
| **axe-core**      | Las reglas `color-contrast` y `nested-interactive` de axe, como segundo juez      |

Las escalas viven al principio de `visual-audit.spec.mjs` y tienen que seguir a
`elise.css`.
Cuando cambia un token de radio o de tipografía, se cambia ahí también.

## Por que cada chequeo

Ninguno es hipotético. Cada uno viene de un defecto que se coló de verdad y se
encontro tarde:

- Los **iconos** median 14.08px porque la base de espaciado era `0.22rem`. Se
  veían borrosos y nadie sabía por que.
- El **anidamiento** apareció poniendo el botón de limpiar del Combobox dentro
  de su disparador, que es HTML inválido.
- El **solapamiento** dejo la X y el chevron del Combobox uno encima del otro.
- El **recorte** dejo el fondo cuadrado del `Command` desbordando las esquinas
  del Popover.
- La **alineación** dejo la fila de acción 24px a la izquierda del resto.
- Los **hermanos** y el **desborde** salieron de la cabecera del `AppShell`
  pisándose a 360px. `scrollWidth` contra `clientWidth` no lo veía, porque cada
  pieza cabía; lo que no cabía es que estuvieran a la vez en el mismo sitio. En
  su primera pasada encontraron otras cinco: los pasos del `Stepper`, las seis
  casillas del `OTPField`, el `SegmentedControl` arrastrando el ancho de toda
  su rejilla, el «filas por página» de la tabla, y el mínimo de 191px que un
  `<input>` le imponía a cualquier campo compuesto.
- El **relleno** salió del contenido de un `Accordion` `flush`, que en una
  página de coma-front arrancaba en 40px a 360 mientras el título arrancaba en 24. En su primera pasada encontró también el `CommandGroup` con `p-1` dentro
  de un `CommandList` con `p-1`, el rótulo de su grupo 4px a la izquierda de
  las opciones, y cuatro rellenos sueltos en el editor de temas y la vitrina.
- Las **pestañas** salieron del listado de profesores de coma-front. Con
  `flush`, el texto de la primera pestaña quedaba alineado con el título, pero
  el subrayado de la activa y la línea de base cubren el relleno de la pestaña
  y arrancaban 16px antes. Se midió dónde empieza el texto, que no es lo que
  dibuja la línea, y se dio por alineado.
- Los **saltos**, el **scroll** y el **crecimiento** salieron de la vitrina en un
  iPhone: el `NavigationMenu` bajaba 6px al terminar de cerrarse y el `Textarea`
  alargaba la página. En su primera pasada encontró que cerrar el enlace del
  editor devolvía el foco, y la página, al campo anterior.
- **axe-core** encontró en su primera pasada el quitar de las fichas del
  MultiSelect: un `span` con `role="button"` y `tabIndex={-1}` dentro del
  `button` disparador. La sonda no lo veía, porque busca `button`, enlaces y
  campos anidados, y no roles.
- El **desborde** encontró en el editor el espacio donde se parte una línea,
  que con `white-space: pre-wrap` colgaba 1.6px fuera del párrafo. Solo con las
  fuentes de macOS; en la CI la línea se partía en otro sitio.
- El **contraste** encontro `destructive` sólido en oscuro a 4.02:1, y después
  los `outline` de Badge y Button, que usaban el color sólido como texto y
  dejaban `warning` en 2.18:1.

## Falsos positivos ya descartados

Conviene conocerlos antes de agregar chequeos nuevos, ya que son las trampas en
las que ya cayó esta herramienta:

- **Texto de lector de pantalla.** El `sr-only` se recorta a 1px y nunca se ve;
  medirle contraste no dice nada. Se excluye por tamaño.
- **Superposición deliberada.** Una X de limpiar posicionada en absoluto sobre
  su campo no es un error. Solo se mira el solapamiento entre elementos del
  flujo normal.
- **Fondos semitransparentes.** Un fondo como `bg-primary/10` se compone contra
  lo que tiene detras. Tratarlo como si fuera sólido daba 1.09:1 en texto
  perfectamente legible.
- **Texto sobre una imagen.** Un banner pinta su foto y su velo con
  `background-image`, y el script solo sabe componer colores: atravesaba los
  dos y medía el texto blanco contra el fondo de la página, 1.00:1. Cuando un
  elemento pinta una imagen sin un color opaco debajo, el texto que tiene
  encima no se mide. El degradado de relieve de un botón sólido va sobre su
  color opaco, así que ese se sigue midiendo.
- **Colores a mitad de transición.** Al cambiar de tema, Chrome reporta el valor
  interpolado como `oklab(...)` y la medición sale del tema equivocado. El
  script congela transiciones y animaciones antes de medir.
- **Cambiar de tema por detras del `ThemeProvider`.** El provider es dueño de
  ese atributo y lo reescribe, por eso forzar `.dark` en el `<html>` deja la
  página a medio camino. Se usa el control de la app.
- **Una rejilla apilada a una columna.** Sus hijos comparten la misma x, que es
  lo que tienen que hacer. Por eso el chequeo de hermanos exige cruce en los dos
  ejes y no solo en el horizontal.
- **Salirse de un contenedor que recorta.** El carril de un carrusel mide más
  que su ventana a propósito. El desborde solo cuenta cuando nada por encima lo
  recorta.
- **Una caja rotada.** `animate-spin` agranda el rectángulo que devuelve
  `getBoundingClientRect`, y un `Spinner` de 16px se mide en 22. Lo cubre el
  congelado de animaciones que ya se hacía por los colores.
- **Una sangría declarada.** Una lista que aplana un árbol corre sus filas a
  propósito, y lo dice en `data-level`. La alineación se compara dentro de cada
  profundidad, así que una lista sin el atributo se mide igual que siempre y una
  con él sigue delatando la fila que se desvía de sus hermanas.
- **Rellenos que no se tocan.** Una caja corrida con un margen negativo, como
  el carril de un carrusel, ya no arranca en el borde del contenido de su
  contenedor, así que su relleno no se suma a nada. El chequeo compara bordes y
  no solo mira si hay dos rellenos en la cadena.
- **Viñetas, sangrías y rótulos de grupo.** Una lista con viñetas usa su
  relleno para la viñeta; una fila con `data-level` o `aria-level` se corre a
  propósito; y el rótulo de un grupo lleva el relleno de las filas para alinear
  su texto con el de ellas. Ese último se exime solo si hay un control vecino
  que arranca en el mismo borde con el mismo relleno.
- **La descripción de un control deshabilitado.** WCAG 1.4.3 exime del
  contraste el texto de un control inactivo. La sonda ya lo exime, y axe exime
  el rótulo pero no la descripción, así que antes de correr axe se marcan las
  descripciones que apunta el `aria-describedby` de un control deshabilitado.
- **Texto sobre un telón.** Un hero pinta su degradado en un hermano con
  `absolute inset-0 -z-10`, y una cabecera fija se mete encima con un margen
  negativo. Subiendo por los antecesores del texto ese fondo no aparece, y la
  sonda medía el título blanco contra el fondo de la página: 1.00:1. Ahora busca
  el telón entre los hijos de cada antecesor y, en el primer antecesor opaco,
  en todo lo que cuelga de él. Si pinta una imagen, un degradado o un medio, el
  texto no se mide. Solo cuenta lo que tiene `z-index` negativo: una capa
  posicionada sin él pinta delante del contenido, como la sombra de un diálogo,
  que con la primera versión se tomaba por telón.
- **Una cabecera `sticky`.** Al desplazarse, tapa los controles que pasan por
  debajo, igual que un panel flotante. El solapamiento la trata como otra capa.
- **Un control que el desplazamiento deja fuera de la vista.** En un panel de
  administración desplaza el área principal y no la página. Al abrir una lista
  abajo, el área se corre y los botones de arriba salen por su borde superior,
  donde quedan recortados bajo la cabecera. El solapamiento compara solo la
  parte de cada control que dejan ver los contenedores que recortan.
- **Un panel flotante encima de la página.** Los botones de un diálogo o de un
  panel lateral pisan lo que haya debajo porque para eso están. El solapamiento
  compara solo controles que cuelgan del mismo antecesor posicionado, de modo
  que dentro del panel se sigue midiendo lo de siempre. El diálogo no lo
  destapó por geometría: está centrado y sus botones no llegaban a caer sobre
  ninguno de la página.

Cuando un chequeo falle, el informe trae los valores crudos que midio. Un número
sin evidencia no se puede refutar, y un fallo de la sonda se confunde con uno del
tema.
