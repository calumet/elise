<h1 align="center">
  <img src="assets/logo/elise-symbol.svg" alt="" height="72" />
  <br />
  Elise
</h1>

Plataforma frontend de Calumet: design system (Radix UI primitives + [Tailwind CSS](https://tailwindcss.com/)) y utilidades de frontend que lo acompañan, construida como monorepo con pnpm.

Puedes ver y probar los componentes en [calumet.uis.edu.co/elise](https://calumet.uis.edu.co/elise/).

## Paquetes

| Paquete                                    | Descripción                                                                       |
| ------------------------------------------ | --------------------------------------------------------------------------------- |
| [`@calumet/elise-ui`](packages/ui)         | Librería principal con 58 componentes accesibles                                  |
| [`@calumet/elise-forms`](packages/forms)   | `useZodForm`, `FormField` y `FormErrorSummary` (react-hook-form + Zod)            |
| [`@calumet/elise-tables`](packages/tables) | `DataTable` con filtros, ordenamiento, paginación y export (TanStack React Table) |
| [`@calumet/elise-editor`](packages/editor) | Editor de texto y de bloques sobre Plate, con render a HTML                       |
| [`@calumet/elise-toasts`](packages/toasts) | Sistema de toasts (event bus + `Toaster`)                                         |
| [`@calumet/elise-alerts`](packages/alerts) | Sistema de alertas modales (event bus + `AlertHost`)                              |
| [`@calumet/elise-themes`](packages/themes) | Los tokens del tema como objeto: `ThemeProvider`, `applyTheme` y `themeToCss`     |
| [`@calumet/elise-i18n`](packages/i18n)     | Internacionalización: `I18nProvider`, hooks y formateo `Intl` (dates, numbers)    |
| [`@calumet/elise-icons`](packages/icons)   | Re-export de [Lucide Icons](https://lucide.dev/icons/)                            |
| [`@calumet/elise-linter`](packages/linter) | Configuración compartida de Oxlint y Oxfmt                                        |
| [`@calumet/elise-audit`](packages/audit)   | Auditoría visual de cualquier página con Playwright, solo en npm                  |
| [`web`](packages/web)                      | Vitrina interactiva con vistas en vivo de todos los componentes                   |

## Requisitos

- Node.js >= 18
- pnpm >= 10
- React >= 19

## Instalación

```bash
git clone https://github.com/calumet/elise.git
cd elise
pnpm install
```

## Consumir los paquetes

Los paquetes están en [npm](https://www.npmjs.com/org/calumet) y se instalan sin token ni configuración:

```bash
pnpm add @calumet/elise-ui
```

También los publicamos en [JSR](https://jsr.io/@calumet), desde el mismo commit y con la misma API:

```bash
pnpm add jsr:@calumet/elise-ui
```

Desde JSR el CSS cambia en dos puntos.

**Las hojas de estilo no tienen subpath.** JSR todavía no deja exportar archivos que no sean JavaScript o TypeScript ([jsr-io/jsr#293](https://github.com/jsr-io/jsr/issues/293)), así que ni `@calumet/elise-ui/styles.css` ni `@calumet/elise-ui/tailwind/elise.css` resuelven ahí. Viajan igual dentro del paquete y se importan por su ruta:

```css
@import "../node_modules/@calumet/elise-ui/src/tailwind/elise.css";
```

**Lo que piden las hojas se instala a mano.** JSR arma la lista de dependencias recorriendo los imports del código, y las de un `.css` no aparecen ahí:

```bash
pnpm add -D tw-animate-css @fontsource-variable/geist \
            @fontsource-variable/jetbrains-mono @fontsource-variable/source-serif-4
```

El paso a paso completo está en la [Guía de inicio](docs/guia-inicio.md#instalación).

### Migrar desde GitHub Packages

Hasta la 0.69.0 de `@calumet/elise-ui` publicábamos en GitHub Packages. Esas versiones siguen ahí, pero las nuevas solo salen en npm y en JSR. Para pasar un proyecto:

1. Borra `@calumet:registry=https://npm.pkg.github.com` del `.npmrc` del proyecto y del de tu usuario (`~/.npmrc`). La línea vale para todo el scope, así que también redirige los demás paquetes `@calumet/*`.
2. Sube los paquetes `@calumet/elise-*` a una versión que esté en npm. Las anteriores a la 0.69.0 de `elise-ui` no están.
3. Ejecuta `pnpm update "@calumet/elise-*"` y comprueba que `npm.pkg.github.com` ya no aparece en `pnpm-lock.yaml`. Un `pnpm install` no basta, porque conserva la dirección vieja de los paquetes que no cambian de versión.
4. Quita de la CI y del Dockerfile el token con permiso `read:packages`, si ningún otro paquete lo usa.

## Scripts

| Comando             | Descripción                                                                       |
| ------------------- | --------------------------------------------------------------------------------- |
| `pnpm dev`          | Modo desarrollo de `@calumet/elise-ui` (watch + dts)                              |
| `pnpm build:libs`   | Build de los paquetes de librería, sin la vitrina                                 |
| `pnpm dev:web`      | Build de librerías y luego desarrollo paralelo de todo + la vitrina               |
| `pnpm build`        | Build de producción (icons → ui → i18n → forms → tables → toasts → alerts → web)  |
| `pnpm lint`         | Verificar Oxlint                                                                  |
| `pnpm lint:fix`     | Corregir problemas de Oxlint                                                      |
| `pnpm format`       | Formatear con Oxfmt                                                               |
| `pnpm format:check` | Verificar formato                                                                 |
| `pnpm audit:visual` | Auditoría visual de la vitrina (ver [docs](docs/auditoria-visual.md))             |
| `pnpm jsr:check`    | Simular la publicación en JSR de todo el workspace (ver [docs](docs/publicar.md)) |
| `pnpm clean`        | Limpiar carpetas dist                                                             |

## Estructura del proyecto

```
elise/
├── packages/
│   ├── ui/           # Componentes UI (Radix + Tailwind)
│   ├── forms/        # useZodForm (react-hook-form + Zod)
│   ├── tables/       # DataTable (TanStack)
│   ├── toasts/       # Sistema de toasts
│   ├── alerts/       # Sistema de alertas modales
│   ├── i18n/         # Internacionalización (Intl)
│   ├── icons/        # Iconos (Lucide)
│   ├── linter/       # Config Oxlint + Oxfmt
│   ├── web/          # Vitrina (Vite + React 19)
│   └── blocks/       # (reservado para uso futuro)
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.base.json
└── oxlint.config.ts
```

## Inicio rápido

```tsx
import { ThemeProvider } from "@calumet/elise-themes";
import { Button } from "@calumet/elise-ui/button";

function App() {
  return (
    <ThemeProvider defaultTheme="light">
      <Button variant="solid" size="md">
        Hola Elise
      </Button>
    </ThemeProvider>
  );
}
```

Los estilos llegan de una de dos formas.

**Sin Tailwind**, con el CSS que el paquete trae ya compilado. Un import en el
punto de entrada de la app y listo:

```ts
import "@calumet/elise-ui/styles.css";
```

**Con Tailwind**, si querés usar los tokens del sistema en tu propio marcado.
Con Vite, instala y activa el plugin oficial:

```bash
pnpm add -D tailwindcss @tailwindcss/vite
```

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

> Con Vite no necesitas `postcss` ni `@tailwindcss/postcss`.

```css
/* Tipografias autoalojadas. Omitilo solo si tu app ya carga Geist. */
@import "@calumet/elise-ui/tailwind/fonts.css";
@import "@calumet/elise-ui/tailwind/elise.css";

/* Solo los que uses */
@import "@calumet/elise-blocks/tailwind.css";
@import "@calumet/elise-tables/tailwind.css";
@import "@calumet/elise-toasts/tailwind.css";
@import "@calumet/elise-alerts/tailwind.css";
```

> Cada hoja trae dentro `@import "tailwindcss"` y sus `@source`, así que la app
> no repite ninguno de los dos.
>
> Esos subpaths son los de npm. Instalando desde JSR cambian, y el paso a paso está en la [Guía de inicio](docs/guia-inicio.md#instalación).

## Documentación

Consulta la documentación completa en [`./docs`](docs/):

- [Guía de inicio](docs/guia-inicio.md)
- [Arquitectura](docs/arquitectura.md)
- [Temas](docs/temas.md)
- [Componentes](docs/componentes.md)
- [Reglas de interfaz](docs/reglas-ui.md)
- [Patrones de pantalla](docs/patrones-pantalla.md)
- [Patrones de bloque](docs/patrones-bloque.md)
- [Patrones del sitio](docs/patrones-sitio.md)
- [Utilidades](docs/utilidades.md)
- [Internacionalización (i18n)](docs/i18n.md)
- [Linter y formato](docs/linter.md)
- [Auditoría visual](docs/auditoria-visual.md)
- [Publicar los paquetes](docs/publicar.md)
- [Plan de modernización](docs/plan.md)
- [Referencias externas](docs/referencias.md)

## Licencia

[MIT](LICENSE)
