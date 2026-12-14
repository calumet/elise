# Textos de interfaz

Estas reglas dicen cómo se escribe lo que el usuario lee en pantalla: rótulos,
botones, ayudas, errores, confirmaciones, avisos y estados vacíos. Rigen los
catálogos `messages/es.ts` de cada paquete y los de las aplicaciones que usan
Elise. Dónde vive cada texto y cómo se traduce está en [i18n](i18n.md); qué
componente lleva el rótulo, la ayuda o el error, en
[Reglas de interfaz](reglas-ui.md).

Salen de lo que los catálogos ya hacían en su mayoría, contrastado con las
guías de Shopify Polaris, GOV.UK, Atlassian y Material 3, y con el Diccionario
panhispánico de dudas para la ortografía.

## 1. Trato

Se trata al usuario de usted, en todos los textos y sin mezclar formas en una
misma pantalla: «Escriba la dirección completa», «Su foto». La aplicación no
habla en primera persona: un fallo se dice en impersonal, «No se pudo guardar
el programa.», y nunca «No pudimos…» ni «Lo sentimos».

## 2. Botones y acciones

Un botón es un infinitivo con su objeto y sin artículo: «Eliminar fila»,
«Crear plan», «Enviar enlace». Las acciones comunes van solas, porque el
contexto ya dice sobre qué actúan: «Guardar», «Cancelar», «Cerrar». Un botón no
lleva punto ni puntos suspensivos.

Cada acción tiene una sola palabra, y la misma en toda la interfaz:

| Acción                                 | Palabra  | No usar                    |
| -------------------------------------- | -------- | -------------------------- |
| Poner algo nuevo en una lista          | Agregar  | añadir                     |
| Escoger entre opciones                 | Elegir   | seleccionar                |
| Sacar algo de una lista sin destruirlo | Quitar   | retirar                    |
| Destruir algo, sin vuelta atrás        | Eliminar | borrar                     |
| Dejar vacío un campo o una búsqueda    | Vaciar   | limpiar, borrar lo escrito |

## 3. Mayúsculas y puntuación

Mayúscula solo al inicio y en los nombres propios: «Árbol de menús», «Código
UIS». Nunca tipo título.

Rótulos, títulos, botones, placeholders y el título de un aviso van sin punto
final. Una ayuda, un error o el cuerpo de un mensaje van sin punto si son una
sola oración y con punto en cada una si son dos o más: «Escriba el nombre»,
pero «No se pudo guardar el programa. Inténtelo de nuevo.».

Las comillas son angulares, «», los puntos suspensivos son un solo carácter,
«…», y toda pregunta abre con «¿». No se usan exclamaciones.

## 4. Errores

Un error dice qué pasó y cómo arreglarlo, sin culpar a quien escribió:

- Un campo vacío pide lo que falta: «Escriba el nombre».
- Un dato fuera de límite dice el límite, con la cifra en una variable y no
  escrita en el texto: «El nombre admite hasta {maximo} caracteres».
- Un formato equivocado da un ejemplo: «Escriba la dirección completa, como
  https://uis.edu.co».
- Un dato repetido dice con qué choca: «Ya hay un programa con ese código».
- Un fallo del servicio dice qué no se pudo hacer y qué intentar: «No se pudo
  guardar el programa. Inténtelo de nuevo.».

No se usan «inválido», «por favor», disculpas ni códigos de error. Un mensaje
que no dice qué está mal, como «El dato no es válido», se reescribe.

## 5. Estados vacíos y sin resultados

Un estado vacío tiene título y descripción. El título dice qué falta, «Todavía
no hay banners», y la descripción propone la acción, «Cree el primero para
armar el carrusel». Una búsqueda sin resultados dice qué se buscó:
`Ninguna asignatura coincide con «{texto}»`.

## 6. Confirmaciones

Una acción destructiva se confirma con un título en pregunta que lleva el verbo
y el objeto: `¿Eliminar «{nombre}»?`. El cuerpo dice la consecuencia y, si no
tiene vuelta atrás, lo dice: «Sale del carrusel y se borra su imagen. No se
puede deshacer.». Los botones son «Cancelar» y el mismo verbo del título,
nunca «Aceptar», «Confirmar» ni «Sí». Descartar cambios es la excepción: ahí
«Cancelar» se lee como cancelar la edición, que es lo contrario, y el botón que
vuelve es «Seguir editando».

## 7. Avisos

Un aviso de éxito es breve. El título es un participio, solo o con su
sustantivo, «Guardado» o «Pedido guardado», y el
cuerpo, si lo hay, dice dónde quedó el cambio: «Los cambios ya están en el
portal». Sin «con éxito» y sin celebrar lo rutinario.

## 8. Ayudas y placeholders

Una ayuda es una oración corta bajo el campo. El placeholder no reemplaza al
rótulo ni lleva nada que haga falta para llenar el campo, porque desaparece al
escribir. En un buscador sí vale: «Buscar…».

## 9. Teclas y cifras

Las teclas se nombran como las rotula el teclado latinoamericano: «Enter» y
«Esc». Los plurales van en claves separadas, con el singular en cifra:
«1 crédito», «{cantidad} créditos».

## 10. Vocabulario

El usuario no conoce la implementación. Un texto no nombra propiedades,
componentes, elementos HTML, identificadores ni nombres de tablas. Cada cosa se
llama siempre igual: si una pantalla dice «plan de estudios», ninguna otra lo
llama de otra forma.

## 11. Tics que se ven en pantalla

| Tic                   | Así no                                    | Así                           |
| --------------------- | ----------------------------------------- | ----------------------------- |
| Lenguaje promocional  | «Gestione sus banners de forma fácil»     | «Banners del carrusel»        |
| Minimizar el esfuerzo | «Simplemente arrastre el archivo»         | «Arrastre el archivo»         |
| Antítesis hueca       | «No es solo un menú, es su portal»        | Decir qué hace, sin contraste |
| Variación elegante    | «plan», «pensum» y «programa de estudios» | Un solo nombre                |
| Vaguedad              | «Algunos archivos no se subieron»         | «3 archivos no se subieron»   |
| Raya o flecha         | «Menú → Entradas»                         | «Entradas del menú»           |
