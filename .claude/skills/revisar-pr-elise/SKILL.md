---
name: revisar-pr-elise
argument-hint: "[numero-de-pr] [--nivel normal|ultra] [--comentar]"
description: Audita un PR o una rama de Elise como sistema de diseño, es decir, como el repositorio que define las primitivas y las normas que siguen otros proyectos. Juzga si lo nuevo merece existir, si su API encaja, si obliga a los consumidores y si una norma nueva se puede hacer cumplir, comparando con sistemas de diseño reconocidos; abre la vitrina y valida cada hallazgo antes de reportarlo. Úsala cuando pidan revisar, auditar, dar el visto bueno o buscar problemas en un PR, una rama o un cambio de Elise.
---

# revisar-pr-elise

Una aplicación se revisa contra normas que ya existen. Elise es quien las
escribe: sus componentes son las primitivas de otros proyectos, y sus
documentos y su linter son las reglas que esos proyectos siguen. Por eso esta
revisión no se limita a cotejar el cambio con `docs/`. También pregunta si la
primitiva o la regla nueva merece existir, si encaja con las hermanas, qué
obliga a cambiar a quien consume Elise y si una norma nueva se puede verificar.
Donde Elise no tiene norma escrita, compara con cómo resuelven lo mismo
sistemas de diseño reconocidos.

El primer argumento es el número del PR. Sin argumento, se revisa la rama
actual contra `master`. Con `--comentar`, los hallazgos se publican además como
comentarios en línea del PR.

## Cómo se encarga

Esta sección es para quien lanza al auditor, no para el auditor.

- El encargo es una línea: «Ejecuta la skill revisar-pr-elise sobre #N con
  `--nivel <nivel>`». Sin contexto, sin rango y sin lo que se espera encontrar:
  la skill se sitúa sola, y lo que se le cuenta es lo que deja de mirar.
- Cada ronda la hace un agente nuevo, en secuencia, hasta que una dé el
  veredicto «aprobable» o se llegue a 5.
- Las rondas 1 y 2 van en `ultra`. Desde la 3, en `normal` si la anterior dejó
  menos de 6 hallazgos BLOQUEA o AVISO, y en `ultra` si no.
- Las correcciones de cada ronda van en su propio commit.
- Un hallazgo se verifica en la fuente antes de corregirlo: el hecho citado
  suele ser cierto y la conclusión derivada no.

## Niveles

`--nivel` elige cuánto se gasta en la revisión. Sin el argumento, `normal`.

- **`normal`**: lo revisas todo tú, sin lanzar ni un subagente. Los mismos
  ejes, la misma exigencia de fuente y la misma cobertura completa; solo
  desaparece el reparto en subagentes. Cada candidato lo validas reabriendo el
  código y la fuente antes de darlo por hallazgo.
- **`ultra`**: un subagente por eje en paralelo y un verificador distinto por
  candidato. Es lo caro, y lo único que da validación adversarial de verdad,
  porque quien verifica no arrastra el contexto de quien encontró.

El nivel se nombra en la cobertura del informe. Si en `normal` aparece algo que
rompe a los consumidores y no puedes cerrarlo, dilo y ofrece repetir en
`ultra` en vez de estirar el nivel por tu cuenta.

## Reglas de la revisión

Estas mandan sobre cualquier impulso de ser exhaustivo:

1. **Un hallazgo sin `archivo:línea` y sin fuente no se reporta.** La fuente es
   una de tres:
   - la cita literal de una norma de Elise: `docs/`, `CONTRIBUTING.md`,
     `CHANGELOG.md` o `.claude/skills/copiadas.md`;
   - un criterio de `ejes.md`, con su URL abierta y el pasaje que lo dice;
   - la comparación con un proyecto similar: el enlace a su documentación o a
     su código, qué hace él y qué consecuencia concreta tiene en Elise hacerlo
     distinto.

   Sin ninguna de las tres, va como sugerencia marcada, después de los
   hallazgos, o no va.

2. **Todo hallazgo se valida antes de reportarlo** (fase 6). Cómo se valida lo
   fija el nivel; que se valide, no. El que no sobreviva no se menciona.
3. **Que otro sistema lo haga distinto no basta.** La comparación es hallazgo
   cuando la diferencia le cuesta algo a Elise o a quien la consume: una API
   que nadie adivina, un caso que se rompe, una regla que no se puede cumplir.
   Elise puede apartarse de Radix o de Primer con una razón; la razón escrita
   en el código, la doc o el PR cierra el candidato.
4. **Solo lo que el cambio toca.** Código preexistente que el PR no modifica no
   es hallazgo, salvo que el cambio lo deje incorrecto.
5. **El alcance lo fija la issue.** Lo que la issue deja expresamente a otra no
   es hallazgo. Lo que pide y el PR no entrega, sí.
6. **Los consumidores no se nombran.** Elise es independiente: en el informe y
   en los comentarios se habla de «un consumidor» u «otro proyecto», aunque la
   búsqueda de la fase 1 los haya encontrado por nombre.
7. **Lo que no se pudo comprobar se dice.** Si una comprobación no corrió, si
   la vitrina no abrió o si una fuente no se leyó completa, va en la cobertura.
   Nunca se supone un resultado.
8. **Nombres de commit erróneos no son hallazgo** si no afectan a lo publicado.
   Sí lo es el commit directo a `master`, porque `CONTRIBUTING.md` # Realizar
   Cambios pide una rama.

## Dónde están las normas

- Las de Elise, en el repositorio: `CONTRIBUTING.md`, `CHANGELOG.md` y
  `docs/`. Las que más pesan en una revisión: `arquitectura.md` (paquetes,
  criterios de fragmentación y patrones), `reglas-ui.md` (qué componente para
  qué trabajo y quién es dueño de cada medida), `componentes.md`, `temas.md`,
  `linter.md`, `textos.md`, `i18n.md` y `auditoria-visual.md`.
- Las librerías sobre las que se construye Elise y los sistemas de diseño que
  consulta, en `docs/referencias.md`.
- Los criterios de otros sistemas de diseño, con sus URL, en `ejes.md`.
- La redacción de lo que ve el usuario, en `docs/textos.md`. La de la
  documentación sigue a los documentos vecinos: líneas de unas 80 columnas y
  trato de tú.

## Fase 1. Situar el cambio

1. Identifica el PR. Con número, léelo con `gh`: descripción, ramas,
   archivos, commits y comentarios de revisión previos. Sin número, revisa la
   rama actual contra `master`.
2. Trae la rama y fija el rango del diff:
   ```bash
   git fetch origin <rama-head> master
   git diff --stat $(git merge-base origin/master origin/<rama-head>)...origin/<rama-head>
   git log --oneline origin/master..origin/<rama-head>
   ```
   Sin PR, la rama puede no estar en `origin`. Entonces el rango sale de la
   rama local:
   ```bash
   git fetch origin master
   git diff --stat $(git merge-base origin/master HEAD)...HEAD
   git log --oneline origin/master..HEAD
   ```
   Abre enteros los commits que quitan o simplifican algo, porque el diff neto
   esconde lo que la rama añadió y luego borró.
3. Clasifica el cambio. Puede ser más de uno:
   - **primitiva nueva** (componente, prop, variante, token o utilidad);
   - **cambio de una existente**;
   - **norma nueva o cambiada** (`docs/`, una regla del linter, un chequeo de
     `scripts/` o de la auditoría visual, o una skill propia de
     `.claude/skills/`);
   - **corrección** sin cambio de API;
   - **infraestructura** (build, publicación, CI).
4. Anota los paquetes que toca y su versión antes y después, en `package.json`
   y `deno.json`.
5. Mide el alcance en los consumidores. Para cada símbolo público que el PR
   añade, renombra, cambia o quita:
   ```bash
   gh search code --owner calumet "<símbolo>" --json repository,path --limit 50
   ```
   Quita los resultados del propio Elise. Lo que quede dice cuántos proyectos y
   archivos cambian si el cambio rompe. Se cuenta, no se nombra (regla 6).
6. Lee la descripción del PR y la issue que resuelve, con sus comentarios. Las
   divergencias entre lo que promete y lo que hace son hallazgo. Sin issue
   enlazada, dilo en la cobertura y toma la descripción como alcance. Sin PR,
   toma el encargo y los mensajes de commit.

## Fase 2. Comprobaciones

Corre los `run:` de `.github/workflows/ci.yml` en su orden, de los dos jobs.

`audit:visual` va en un job de la CI que no bloquea el merge, y necesita el
build y el Chromium de Playwright
(`pnpm exec playwright install --only-shell chromium`). Un aviso del lint que
ya estaba en `master` no es del PR, así que compáralo con `master` antes de
reportarlo.
Si una falla, el informe lleva el comando, el archivo y el mensaje. Si el
entorno no puede correrlas, dilo en la cobertura y sigue.

## Fase 3. Vitrina

En un PR que cambia algo que se ve, abre el componente en la vitrina
(`pnpm dev:showcase`) a 360 y a 1280px, en tema claro y oscuro, y en español,
que alarga los textos. Prueba el peor caso: textos largos, palabras sin
espacios, listas vacías, muchos elementos. La skill `break-ui` lo hace
sistemático; en `ultra`, la lleva un subagente propio.

Si el cambio es una regla del linter, la prueba está en
`packages/linter/casos/casos.tsx`: cada caso marca con `data-espera` lo que la
regla debe decir, y `pnpm check:linter` lo comprueba. Mira que el PR traiga un
caso que la cumple y uno que la incumple. Si es una norma en prosa sin chequeo,
aplícala a mano sobre dos ejemplos y di en la cobertura cómo la revisaste.

Lo que no se pudo abrir va a la cobertura con el error.

## Fase 4. Revisión

Los ejes son los de `ejes.md`, los mismos en los dos niveles, y en los dos se
recorren enteros los que aplican a la clase del cambio. Cada eje dice a qué
clases aplica.

En **`normal`** los recorres tú, un eje después de otro, sin lanzar
subagentes. Lee completos los documentos que cites: el grep localiza, no
comprende.

En **`ultra`** lanzas un subagente por eje, todos en el mismo mensaje para que
corran a la vez. Cada uno recibe el rango del diff, la lista de archivos, la
clase del cambio, el alcance de la issue, el conteo de consumidores de la
fase 1, el eje que le toca de `ejes.md` junto a este archivo, y esta
instrucción literal:

> Devuelve **candidatos** a hallazgo, no conclusiones. Para cada uno:
> `archivo:línea`, severidad (BLOQUEA o AVISO), qué falla y su
> fuente: la cita literal de una norma de Elise con su sección, o el criterio
> de `ejes.md` con su URL y el pasaje, o el enlace a cómo lo resuelve un
> proyecto similar junto con la consecuencia concreta de que Elise lo haga
> distinto. Si no tienes fuente, no lo incluyas. Que otro sistema lo haga
> distinto no basta: di qué le cuesta a Elise o a quien la consume. No revises
> código que el diff no toca. No nombres a los proyectos que consumen Elise.
> Lee completos los documentos que cites; el grep localiza, no comprende.

Además, si el plugin `ponytail` está instalado en esta sesión, corre su
revisión sobre el mismo rango y trata su salida como candidatos. Si no está,
escribe «no ejecutado: plugin no disponible» en la cobertura.

## Fase 5. Comparar con proyectos similares

Para cada primitiva nueva o cambio de API, busca cómo lo resuelven al menos
dos de estos. Empieza por los que Elise declara en `docs/referencias.md`:
Radix Primitives, que es su base, Polaris, que consulta para los tokens y la
división de componentes, y Astryx, que consulta para el alcance del catálogo
(su sitio no abría el 2026-12-13). Sigue con React Aria y Spectrum, Primer,
Carbon y GOV.UK Frontend. Lee su documentación o su código, no lo recuerdes: nombres de props, partes del compuesto, valores por
defecto, comportamiento con teclado y lector de pantalla.

Lo que coincide no se reporta. Lo que difiere es candidato solo si cumple la
regla 3. En `ultra` la hace un subagente propio con la misma instrucción de la
fase 4.

## Fase 6. Validación

Junta los candidatos y quita duplicados. En los dos niveles la pregunta es la
misma: ¿dice el código lo que el hallazgo afirma, y dice la fuente lo que el
hallazgo afirma?

En **`normal`**, antes de escribir cada hallazgo abre el archivo en la línea y
la fuente citada, y comprueba las dos cosas. Si la fuente es externa, ábrela:
una cita de memoria no vale. Estás validando algo que encontraste tú, así que
la duda pesa más: si abriste el código y la fuente y dudas, DESCARTADO. Si
no pudiste abrir uno de los dos, DUDOSO.

En **`ultra`**, manda cada candidato a un subagente verificador **distinto del
que lo encontró**, en paralelo. Instrucción literal del verificador:

> Intenta refutar este hallazgo. Abre el archivo en la línea indicada sobre el
> head del PR y comprueba que el código dice lo que el hallazgo afirma. Abre la
> fuente citada, sea un documento de Elise o una página externa, y comprueba
> que dice lo que el hallazgo afirma, leyendo el pasaje con su contexto. Si la
> fuente es la comparación con otro proyecto, comprueba que ese proyecto lo
> hace así y que la consecuencia que se alega para Elise es real; busca en el
> código, la doc y el PR una razón escrita para la diferencia. Responde
> CONFIRMADO, DESCARTADO o DUDOSO, con la cita de las comprobaciones. Si
> abriste el código y la fuente y dudas, DESCARTADO. DUDOSO es solo para
> cuando no pudiste abrir uno de los dos.

Al informe entran los CONFIRMADO. Los DUDOSO van en una lista aparte, con la
duda explícita. Los DESCARTADO se cuentan y no se detallan.

## Checklist antes de dar el veredicto

No se cierra la revisión hasta que todas salgan que sí:

- [ ] Cada hallazgo tiene `archivo:línea` y una fuente de las tres de la
      regla 1, abierta y citada.
- [ ] Cada hallazgo pasó por la validación de la fase 6 que le toca al nivel.
- [ ] Los ejes que aplican a la clase del cambio se recorrieron, y los omitidos
      están nombrados con su motivo.
- [ ] Las comprobaciones de la fase 2 se corrieron, o la cobertura dice por
      qué no.
- [ ] Lo que se ve se abrió en la vitrina a 360 y 1280px, o la cobertura dice
      por qué no.
- [ ] El salto de versión coincide con lo que el cambio hace a lo publicado, y
      el `CHANGELOG.md` lo cuenta, o el cambio no toca un paquete publicable y
      la cobertura lo dice.
- [ ] Ningún proyecto consumidor aparece por su nombre en el informe.
- [ ] Lo que no tiene fuente detrás va como sugerencia marcada.

## Fase 7. Informe

```markdown
## Veredicto

<bloqueado | aprobable con cambios | aprobable>, en una frase con el motivo.

## Hallazgos

### BLOQUEA

1. `archivo:línea`, qué falla. Fuente: <documento # sección, "<cita>" | criterio
   de <sistema> (<URL>) | <proyecto> lo resuelve así (<URL>), y en Elise eso
   cuesta <consecuencia>>. Arreglo: <concreto>.

### AVISO

...

### SUGERENCIA (sin fuente detrás)

...

## Dudosos

<hallazgo y qué haría falta para decidirlo>

## Cobertura

- Nivel: <normal | ultra>.
- Clase del cambio y paquetes, con versión antes y después.
- Consumidores: <N proyectos, N archivos usan los símbolos que cambian | ninguno>.
- Issue: <#N, qué pide y qué deja a otra | sin issue enlazada>.
- Comprobaciones: <pasan | falla <comando>: <mensaje> | no ejecutadas y por qué>.
- Vitrina: <componentes, anchos, temas y casos probados | no ejecutada y por qué>.
- Proyectos comparados: <cuáles y qué se miró>.
- Ejes revisados y ejes omitidos, con el motivo.
- ponytail: <ejecutado | no ejecutado y por qué>.
- Candidatos descartados en validación: N.
```

Con `--comentar`, publica cada hallazgo BLOQUEA y AVISO como comentario en
línea del PR con `gh`, en español, uno por línea afectada, con su fuente. Las
sugerencias y los dudosos se quedan en el informe de la sesión. Deja espacio
tras la almohadilla al citar secciones en GitHub (`reglas-ui.md # 1.7`),
porque `#5` lo enlaza al PR 5. `--comentar` necesita el número del PR.
