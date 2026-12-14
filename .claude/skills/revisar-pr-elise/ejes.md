# Ejes de revisión

Cada eje dice a qué clases de cambio aplica (fase 1 de `SKILL.md`), qué se
pregunta, dónde lo dice Elise y qué sistemas de diseño piden lo mismo. Las URL
se leyeron el 2026-12-13. Las de Polaris son de su repositorio archivado el
2026-09-11: valen como precedente, no como práctica vigente. Antes de citar una, ábrela,
porque la regla 1 pide el pasaje y no el recuerdo.

Dos ejes quedan fuera mientras Elise no los necesite: el presupuesto de tamaño
del paquete y la escritura de derecha a izquierda. Si un cambio los toca de
lleno, nómbralo en la cobertura.

## 1. Necesidad y evidencia

**Aplica a:** primitiva nueva, norma nueva o cambiada.

- ¿Lo pide más de un caso? Una primitiva que sirve a una sola pantalla de un
  solo consumidor es una pieza de ese consumidor, no de Elise.
- ¿Lo cubre ya una primitiva o una composición de primitivas? Si se puede
  armar con lo que hay, el PR debe decir por qué no basta.
- ¿El PR o la issue traen la evidencia: dónde se necesita, cuántas veces, qué
  se escribía a mano antes?
- En un paquete nuevo, ¿cumple los criterios de fragmentación?

**Elise:** `arquitectura.md` # Criterios de fragmentación de paquetes;
`reglas-ui.md` # 1 y # 3; `plan.md`, que dice qué entra al catálogo;
`bloques.md` # El criterio, que para un bloque hace del número de usos una
señal y no un requisito.

**Referentes:**

- GOV.UK pide que lo propuesto sea útil para muchos servicios y que no exista
  ya: criterios _Useful_ y _Unique_ en
  https://design-system.service.gov.uk/community/contribution-criteria/
- Primer pregunta si el patrón lo usan varios equipos, y pesa el costo de
  mantenerlo: https://primer.style/product/contribute/adding-new-components/
- Spectrum exige en su RFC la motivación, los casos de uso y las razones para
  no hacerlo: https://github.com/adobe/react-spectrum/blob/main/rfcs/template.md

## 2. API y nombres

**Aplica a:** primitiva nueva, cambio de una existente.

- ¿Los nombres de props, variantes y partes siguen a los de las hermanas?
  `size`, `tone`, `variant`, `asChild` significan lo mismo en todo Elise.
- ¿Se adivina sin leer el código? Un booleano que solo tiene sentido con otra
  prop, o dos props que se pisan, son candidatos.
- ¿El valor por defecto es el caso común y no cambia lo que ya se ve?
- ¿Polimorfismo (`as`, `asChild`) solo donde hace falta?
- ¿El compuesto se parte como los de Radix: raíz, disparador, contenido?
- ¿Los tipos exportados y el JSDoc dicen lo mismo que el código?

**Elise:** `arquitectura.md` # Patrones de diseño; `componentes.md`;
`CONTRIBUTING.md` # Convención de componentes en `elise-ui`.

**Referentes:**

- Primer fija normas de props, entre ellas cuándo aceptar `as`:
  https://github.com/primer/react/blob/main/contributor-docs/adrs/adr-003-prop-norms.md
- Primer adopta una API de composición por partes:
  https://github.com/primer/react/blob/main/contributor-docs/adrs/adr-026-parts-based-composition.md
- Carbon tiene principios de API en su lista de comprobación:
  https://carbondesignsystem.com/contributing/component-checklist/
- Radix Primitives es la base de los componentes de Elise
  (`docs/referencias.md` # Core), y Polaris su referente para el primitivo
  componible con envoltorio opinado. Una diferencia con ellos es candidata
  cuando cumple la regla 3 de `SKILL.md`.

## 3. Tokens, temas y medidas

**Aplica a:** primitiva nueva, cambio de una existente, corrección.

- ¿Todo color, radio, sombra, espacio y tipo sale de un token? Un número
  mágico en una clase o en un `style` es candidato.
- ¿Respeta quién es dueño de cada medida? Lo que fija el componente no debe
  quedar a merced de `className`, ni al revés.
- ¿Funciona con cualquier tema? Cambia densidad, radio y color en el editor de
  tema y comprueba que el componente sigue.
- Un valor que no está en la escala: ¿hace falta un token, o el componente
  está pidiendo algo que la escala ya da?

**Elise:** `reglas-ui.md` # 1.8 y # 2; `temas.md`; `linter.md` # Uso del design
system.

**Referentes:**

- Carbon exige que el diseño use solo los tokens del sistema:
  https://carbondesignsystem.com/contributing/component-checklist/
- Primer pide en su lista de diseño que colores, espacios, tamaños y tipos
  salgan de sus primitivas: https://primer.style/product/contribute/design/

## 4. Accesibilidad

**Aplica a:** primitiva nueva, cambio de una existente, corrección.

- ¿Roles y atributos ARIA puestos por Radix o justificados, y no inventados?
- ¿Se maneja con teclado: foco visible, orden, Escape, flechas donde el patrón
  las pide?
- ¿Contraste de 4.5:1 en texto, en claro y en oscuro?
- ¿Un texto que solo ve el lector de pantalla está traducido?

**Elise:** `linter.md` # Accesibilidad; `auditoria-visual.md` # Que comprueba.

**Referentes:**

- Carbon pide contraste de 4.5:1 y pruebas manuales con lectores de pantalla:
  https://carbondesignsystem.com/contributing/component-checklist/
- Polaris prueba los roles ARIA en VoiceOver y NVDA antes de ponerlos:
  https://github.com/Shopify/polaris-react-archive/blob/main/documentation/Accessibility.md
- React Aria documenta su criterio de calidad por dispositivo y lector:
  https://react-aria.adobe.com/quality

## 5. Impacto en los consumidores

**Aplica a:** primitiva nueva, cambio de una existente, norma nueva o
cambiada, corrección, e infraestructura cuando cambia lo que se publica
(`exports`, `files`, rangos de peer).

- ¿El salto de versión corresponde a lo que cambia? En `0.x`, lo que corrige
  sube el parche, y lo que añade o rompe sube el minor. Lo que rompe se cuenta
  además bajo `### Rompe` en el `CHANGELOG.md`, como en la 0.59.0 de
  `elise-ui`. Un cambio que rompe nunca va en un parche. `CONTRIBUTING.md`
  dice «`major` para cambios incompatibles» sin excepción para `0.x`; mientras
  no la tenga, cita el `CHANGELOG.md` como precedente, no `CONTRIBUTING.md`.
- ¿`package.json` y `deno.json` dicen la misma versión? ¿Suben los paquetes
  que la política obliga a subir junto con `elise-ui`?
- ¿El `CHANGELOG.md` cuenta qué cambia para quien consume, y qué debe hacer?
- Con el conteo de la fase 1: si rompe, ¿cuántos archivos de cuántos proyectos
  cambian? ¿El PR lo dice y ofrece el camino, sea `@deprecated` con plazo o un
  cambio que se aplica solo?
- ¿Cambia lo que ya se ve sin que nadie lo pida? Un valor por defecto nuevo es
  un cambio para todos los consumidores.

**Elise:** `CONTRIBUTING.md` # Versionado y Publicación; `CHANGELOG.md`.

**Referentes:**

- GOV.UK solo acepta romper cuando es imprescindible, y lista razones válidas
  e inválidas:
  https://github.com/alphagov/govuk-frontend/blob/main/docs/contributing/versioning.md
- Primer pide en la plantilla de PR la estrategia de despliegue en los
  consumidores: https://github.com/primer/react/blob/main/.github/pull_request_template.md
- Polaris deprecia con aviso previo, migración y guía de actualización:
  https://github.com/Shopify/polaris-react-archive/blob/main/documentation/Deprecation%20guidelines.md
- Primer marca lo deprecado con `@deprecated` y una regla de lint, no con avisos
  en consola:
  https://github.com/primer/react/blob/main/contributor-docs/adrs/adr-019-deprecating-props.md

## 6. Normas que se pueden hacer cumplir

**Aplica a:** norma nueva o cambiada.

Una norma de Elise la siguen otros proyectos sin preguntar, así que se revisa
como código:

- ¿Se puede verificar? «Usa el componente adecuado» no lo es; «un `div` con
  clases de maquetación es `Stack`» sí.
- ¿Tiene quien la haga cumplir: una regla del linter, un chequeo de
  `scripts/` o de la auditoría visual? Si no puede tenerla, ¿dice el documento
  cómo se revisa a mano?
- ¿Dice el porqué, con el caso que la motivó?
- ¿Trae un ejemplo que la cumple y uno que la incumple, y el linter los separa
  (fase 3)?
- ¿Contradice otra norma de `docs/`, o deja a un consumidor sin forma de
  cumplir las dos?
- ¿Cambia el veredicto del linter sobre código que ya pasaba? Eso es un cambio
  para los consumidores y entra en el eje 5.

**Elise:** `linter.md`; `reglas-ui.md` # 4; `.claude/skills/copiadas.md` sobre
`learn-taste`, que dice dónde aterriza una corrección.

**Referentes:**

- Primer escribe sus convenciones de props en un ADR:
  https://github.com/primer/react/blob/main/contributor-docs/adrs/adr-003-prop-norms.md
- Primer hace cumplir una deprecación con una regla de lint y no con avisos en
  consola:
  https://github.com/primer/react/blob/main/contributor-docs/adrs/adr-019-deprecating-props.md
- GOV.UK revisa sus patrones con los mismos criterios que sus componentes:
  https://design-system.service.gov.uk/community/contribution-criteria/

## 7. Documentación y vitrina

**Aplica a:** primitiva nueva, cambio de una existente, norma nueva o
cambiada.

- ¿Está en `componentes.md` o en el documento del paquete, con cuándo usarlo
  y cuándo no?
- ¿Tiene ejemplo en la vitrina, con los estados que importan?
- ¿Un componente nuevo está en el barrel de `packages/ui/src/components/index.ts`?
- ¿Los textos que ve el usuario cumplen `textos.md`?
- Una norma o una skill nueva, ¿queda escrita o enlazada en el documento que
  la gobierna (`linter.md`, `reglas-ui.md`, `copiadas.md`)?

**Elise:** `CONTRIBUTING.md` # Pull Requests; `componentes.md`;
`utilidades.md`.

**Referentes:**

- Carbon pide documentación extensa en Storybook y en su sitio:
  https://carbondesignsystem.com/contributing/component-checklist/
- Polaris pide actualizar la documentación del componente en su plantilla de
  PR: https://github.com/Shopify/polaris-react-archive/blob/main/.github/PULL_REQUEST_TEMPLATE.md

## 8. Comportamiento en pantalla y casos extremos

**Aplica a:** primitiva nueva, cambio de una existente y corrección, cuando
se ven en pantalla.

- A 360px, ¿cabe? Un texto o un rótulo que se sale de su caja es hallazgo.
- Con textos largos, palabras sin espacios, español, listas vacías y muchos
  elementos, ¿sigue entero?
- ¿Los estados (hover, foco, deshabilitado, cargando, error) se ven en los dos
  temas?
- ¿Algo salta al cargar o al cambiar de estado?

**Elise:** `auditoria-visual.md`; `reglas-ui.md` # 3.

**Referentes:**

- Carbon pide al menos una prueba de regresión visual con Percy sobre la
  historia por defecto:
  https://carbondesignsystem.com/contributing/component-checklist/
- Carbon pide en la plantilla de PR pruebas que cubran el cambio:
  https://github.com/carbon-design-system/carbon/blob/main/.github/PULL_REQUEST_TEMPLATE.md
- Polaris pide probar en varios navegadores y la accesibilidad en la plantilla
  de PR: https://github.com/Shopify/polaris-react-archive/blob/main/.github/PULL_REQUEST_TEMPLATE.md
