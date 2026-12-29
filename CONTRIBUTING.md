# Contribuir a Elise

Gracias por tu interés en contribuir a Elise.

## Configuración de Desarrollo

1. Haz fork y clona el repositorio.
2. Instala dependencias:
   ```bash
   pnpm install
   ```
3. Compila todos los paquetes:
   ```bash
   pnpm build
   ```
4. Ejecuta linting:
   ```bash
   pnpm lint
   ```

## Estructura del Proyecto

```txt
elise/
  packages/
    ui/           # Componentes UI (Radix + Tailwind)
    forms/        # useZodForm (react-hook-form + Zod)
    tables/       # DataTable (TanStack React Table)
    toasts/       # Sistema de toasts (event bus + Toaster)
    alerts/       # Sistema de alertas modales (event bus + AlertHost)
    i18n/         # Internacionalización y formateo (Intl)
    icons/        # Iconos (re-export de Lucide)
    linter/       # Config compartida de Oxlint + Oxfmt
    web/          # Vitrina interactiva (Vite + React 19)
    blocks/       # (reservado para uso futuro)
  docs/           # Documentación del proyecto
```

Cada utilidad de frontend vive en su propio paquete (`elise-forms`, `elise-tables`, etc.) para que los consumidores externos instalen solo lo que necesiten. Ver criterios de fragmentación en [`docs/arquitectura.md`](docs/arquitectura.md#criterios-de-fragmentación-de-paquetes).

## Flujo de Desarrollo

### Realizar Cambios

1. Crea una rama nueva para tu feature o fix.
2. Haz los cambios en el paquete correspondiente.
3. Ejecuta linting: `pnpm lint`
4. Formatea código: `pnpm format`
5. Compila paquetes: `pnpm build`

`pnpm install` apunta `core.hooksPath` a `.githooks/`. Su `pre-push` corre lo mismo que el trabajo
`verify` de la CI: formato, lint, las reglas del linter, los peers, React Doctor, el build y la
publicación en JSR. Si algo falla, el push se detiene. La auditoría visual queda para la CI.

### Desarrollo de Paquetes

Cada paquete tiene su propio modo de desarrollo:

```bash
# Watch para @calumet/elise-ui solamente
pnpm dev

# Watch para todos los paquetes + la vitrina en paralelo
pnpm dev:web
```

`dev:web` construye las librerías antes de levantar los watchers. La
vitrina importa por subpath (`@calumet/elise-ui/dialog`) y cada subpath apunta
a `dist`, así que sin un build previo Vite arranca antes de que tsdown lo escriba
y falla al resolver el primer import.

### Probar Cambios

Usa la vitrina para validar tus cambios visualmente:

```bash
pnpm dev:web
# Abre http://localhost:5173
```

La vitrina muestra en vivo todos los componentes y utilidades. Si agregas un componente nuevo, dale una entrada en `packages/web/src/registry/<categoría>.tsx`.

## Estilo de Código

La configuración de Oxlint y Oxfmt está centralizada en `@calumet/elise-linter`. No necesitas configurar nada adicional.

- El repositorio extiende el export `base`; un proyecto con React extiende `react`.

- Usa TypeScript para todo el código.
- Sigue el estilo de código existente.
- Usa la utilidad `cn()` para concatenar clases de Tailwind.
- Prefija parámetros no usados con `_`.
- **Escribe el tipo de todo lo que exportes**: el retorno de cada función y el
  tipo de cada constante. JSR publica el fuente y analiza los tipos sin correr
  `tsc`, así que lo inferido no le sirve. Nada de `declare module` ni
  `declare global`. `pnpm jsr:check` lo verifica; ver
  [docs/publicar.md](docs/publicar.md#qué-exige-jsr-del-código).

### Convención de componentes en `elise-ui`

Hoy conviven dos generaciones de componentes (los más antiguos usan
`React.forwardRef` + `displayName`; los más nuevos son funciones planas estilo
React 19). **La convención canónica para componentes nuevos es la segunda**;
los antiguos se migran de forma oportunista cuando se toquen por otra razón.

El `data-slot` queda fuera de esa migración perezosa y lo llevan las dos
generaciones, ya que un atributo presente en unos componentes y ausente en
otros no se puede usar para nada.

Para todo componente nuevo:

- Función plana tipada con `React.ComponentProps<...>`; con React 19 (peer
  mínimo del paquete) `ref` llega como prop normal, no se necesita
  `forwardRef` ni `displayName`.
- Atributo `data-slot="<nombre>"` en cada sub-componente, para poder
  estilizarlos desde el exterior (`has-data-[slot=...]`). El nombre es el del
  componente en kebab-case (`OTPField` da `otp-field`) y va sobre el elemento
  que recibe el `className`, que es la superficie que se estiliza. En un
  `DialogContent` eso es el `Content` y no el `Portal` que lo envuelve; en un
  `Checkbox`, el `<label>` visible y no el `<input>` `sr-only`.
- Solo tokens semánticos del tema (`bg-primary`, `text-muted-foreground`,
  `border-border`, …); nunca colores literales ni de la paleta de Tailwind.
  Si falta un token (p. ej. un `*-foreground`), se agrega a `elise.css`,
  `themes/index.ts` y al `@theme inline`, no se improvisa con otro token.
- Foco visible con la convención `focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background`.
- Textos visibles o de accesibilidad mediante el puente i18n:
  `useElLabel("ui", "<clave>", "<fallback en español>")` (ver
  `src/lib/i18n.ts`). Nunca strings hardcodeados.
- `className` del consumidor siempre al final del `cn(...)` para que pueda
  sobreescribir los estilos base.

**Radix vs implementación propia:** para componentes con interacción o
accesibilidad no triviales (menús, diálogos, tooltips, tabs, sliders…) se
usa el primitive de Radix. Una implementación propia solo se justifica para
casos simples, y debe documentar explícitamente qué partes de la API de
Radix no soporta (modo controlado, `asChild`, atributos `data-state`, etc.).

### La hoja y `elise-themes`

`elise.css` es la fuente de verdad, y cada decisión de `elise-themes` se deriva
de ella. Una decisión de color alimentada con el valor de la hoja tiene que
devolver la hoja, en claro y en oscuro: si la fórmula y la hoja se separan,
elegir un color a una milésima del de la hoja cambia todo lo que deriva de él.
Lo comprueba `packages/themes/scripts/check.mjs` en cada build. Quien cambie un
valor de la hoja o una fórmula de `decisions.ts` mueve los dos a la vez.

La tabla de valores por defecto de `docs/temas.md` es otra copia de la hoja, y
quien cambie un valor de `elise.css` la actualiza en el mismo cambio. La misma
comprobación la lee y falla con la fila que no coincide.

### Formateo automático

```bash
# Verificar formato
pnpm format:check

# Aplicar formato
pnpm format

# Verificar y corregir linting
pnpm lint:fix
```

## Mensajes de Commit

Usa mensajes claros y descriptivos con [Conventional Commits](https://www.conventionalcommits.org/):

- `feat: add Breadcrumb component`
- `fix: correct theme toggle in dark mode`
- `docs: update utilities documentation`
- `refactor: standardize import statements`
- `chore: update Radix dependencies`

## Pull Requests

1. Asegura que linting y build pasen sin errores.
2. Actualiza documentación si aplica.
3. Si agregas un componente nuevo a `elise-ui`, agrégalo al barrel export en `packages/ui/src/components/index.ts`.
4. Si agregas una utilidad a un paquete existente (`elise-forms`, `elise-tables`, etc.), documéntala en `docs/utilidades.md`.
5. Si propones un paquete nuevo, valida primero contra los [criterios de fragmentación](docs/arquitectura.md#criterios-de-fragmentación-de-paquetes).
6. Referencia issues relacionados.

## Versionado y Publicación

- Los paquetes se publican bajo el scope `@calumet/elise-*`, en [npm](https://www.npmjs.com/org/calumet) y en [JSR](https://jsr.io/@calumet) a la vez. Lo hace la CI en cada push a `master`; ver [docs/publicar.md](docs/publicar.md).
- No republiques una versión existente.
- Para cualquier cambio publicable, incrementa la versión **en el `package.json`
  y en el `deno.json`** del paquete antes de publicar. Si se desincronizan, JSR
  se queda en la versión vieja sin avisar; `pnpm check:versions` lo detecta y
  CI lo corre.
- Política de versionado:
  - `patch` para correcciones (`0.1.0 -> 0.1.1`)
  - `minor` para features retrocompatibles (`0.1.x -> 0.2.0`)
  - `major` para cambios incompatibles
  - En `0.x`, un cambio incompatible sube el `minor` (`0.58.x -> 0.59.0`) y se
    cuenta bajo `### Rompe` en el `CHANGELOG.md`. Nunca va en un `patch`.
- Un paquete que usa `elise-ui` lo declara como peer con `">=0.39.0 <1.0.0"`, y
  como `devDependency` con `workspace:*`; nunca en `dependencies` ni con
  `workspace:^`. En `0.x`, `^0.39.0` no admite la `0.40.0`, así que cada minor de
  `elise-ui` dejaba a los demás con el peer sin cumplir.
- Cuando `elise-ui` sube de minor, `elise-toasts`, `elise-alerts`,
  `elise-tables` y `elise-themes` suben un parche en la misma PR. JSR publica la
  dependencia entre miembros del workspace como `^` de la versión del momento,
  sin forma de ensancharla, así que solo se mantienen al día republicándolos.
  `pnpm check:peers` lo comprueba contra lo publicado en jsr.io, y CI lo corre.

## ¿Preguntas?

Puedes abrir un issue para discutir antes de empezar cambios grandes.
