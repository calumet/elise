# Logo de Elise

Una hoja reducida a un cuadrado con dos esquinas redondeadas y el nervio como una línea. Conserva la hoja del logo anterior, sin degradados, gotas ni anillo. El verde es propio de la marca y no sale del tema: está ahí para contrastar con el índigo del tema base.

## Archivos

| Archivo                                                | Uso                                               |
| ------------------------------------------------------ | ------------------------------------------------- |
| `elise-symbol.svg`                                     | Símbolo sobre fondos claros                       |
| `elise-symbol-on-dark.svg`                             | Símbolo sobre fondos oscuros                      |
| `elise-symbol-small.svg`                               | Corte para 32 px o menos, con el nervio más ancho |
| `elise-horizontal.svg`, `elise-horizontal-on-dark.svg` | Símbolo y palabra en línea                        |
| `elise-stacked.svg`, `elise-stacked-on-dark.svg`       | Símbolo sobre la palabra                          |
| `elise-wordmark.svg`, `elise-wordmark-on-dark.svg`     | La palabra sola                                   |
| `mono/`                                                | Versiones a un color, en negro y en blanco        |

El favicon de la vitrina está en `packages/web/public`: `favicon.ico`, `favicon.svg` y `apple-touch-icon.png`. `favicon.svg` cambia solo al verde claro cuando el navegador está en modo oscuro.

## Color

| Nombre             | Valor                            | Dónde                                                  |
| ------------------ | -------------------------------- | ------------------------------------------------------ |
| Verde Elise        | `#36982d`, `oklch(0.6 0.17 142)` | Símbolo sobre claro                                    |
| Verde sobre oscuro | `#7fd85e`, `oklch(0.8 0.18 138)` | Símbolo sobre oscuro y sobre índigo                    |
| Tinta              | `#16181e`                        | Palabra sobre claro, igual a `--foreground`            |
| Tiza               | `#f1f2f4`                        | Palabra sobre oscuro, igual a `--foreground` en oscuro |
| Índigo             | `#020b6b`                        | Ficha del icono de aplicación, igual a `--primary`     |

Contraste medido: verde sobre el fondo claro 3.5 a 1, verde claro sobre el fondo oscuro 10.8 a 1, verde claro sobre índigo 9.4 a 1. El verde pasa el mínimo de 3 a 1 para gráficos, pero no el de texto: no se usa para escribir.

El verde de la marca no es `--success`. Tiene otro tono y más croma a propósito, para que el logo no se lea como un estado.

## Reglas

- Espacio libre alrededor: la mitad del ancho del símbolo.
- Tamaño mínimo: símbolo a 16 px, composición horizontal a 20 px de alto. A 32 px o menos va el corte pequeño.
- Sobre un color que no sea claro, oscuro o índigo, va la versión blanca de `mono/`.
- No se le ponen degradados, sombras ni contorno, no se gira y no se cambia el verde por el primario del tema.

## Notas

- La palabra está trazada con Geist a peso 650, la fuente del sistema, con licencia OFL.
- Esta silueta de hoja es común entre iconos y marcas. No se ha hecho búsqueda de marcas registradas.
- Los README llevan solo el símbolo y el nombre va como texto: un README no sabe sobre qué fondo se va a mostrar, y la palabra trazada se pierde sobre el fondo contrario.
- Los README de los paquetes cargan el símbolo por URL absoluta desde `master`, porque los registros no resuelven rutas relativas.
