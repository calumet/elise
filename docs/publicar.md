# Publicar los paquetes

Publicar es subir la versión del paquete y mergear. En cada push a `master`, [`publish.yml`](../.github/workflows/publish.yml) publica en los dos registros las versiones que todavía no tienen:

| Registro                                 | Qué recibe                          | Paquetes                  |
| ---------------------------------------- | ----------------------------------- | ------------------------- |
| [npm](https://www.npmjs.com/org/calumet) | El bundle de tsdown (`dist`)        | Todos                     |
| [JSR](https://jsr.io/@calumet)           | La salida de `tsc`, módulo a módulo | Todos menos `elise-audit` |

La versión se sube en el `package.json` y en el `deno.json`, con la política de [CONTRIBUTING.md](../CONTRIBUTING.md#versionado-y-publicación). Una versión publicada no se puede sobrescribir en ninguno de los dos.

Ninguno usa secretos. El job se identifica con el token OIDC de GitHub Actions, y cada registro comprueba que venga del repositorio enlazado al paquete. En npm ese enlace se llama [publicador de confianza](https://docs.npmjs.com/trusted-publishers/) (_trusted publisher_), y las versiones que salen por ahí llevan el certificado de procedencia (_provenance_).

## Alta de un paquete nuevo

Cada registro pide un alta manual, una sola vez por paquete.

### En npm

El publicador de confianza solo se puede configurar en un paquete que ya existe, por lo que primero se publica a mano una versión `0.0.0` vacía. Hace falta npm 11.15 o posterior, permiso de escritura en la organización `calumet` y el segundo factor activo en la cuenta.

1. Inicia sesión con `npm login`.
2. Reserva el nombre desde una carpeta vacía, con este `package.json`:

   ```json
   {
     "name": "@calumet/elise-nuevo",
     "version": "0.0.0",
     "repository": { "type": "git", "url": "https://github.com/calumet/elise.git" }
   }
   ```

   ```bash
   npm publish --access public
   ```

3. Enlaza el paquete con el workflow:

   ```bash
   npm trust github @calumet/elise-nuevo --repo calumet/elise --file publish.yml --allow-publish
   ```

4. Mergea la primera versión real antes de dos días. npm caduca el enlace si en ese plazo no publica nada con éxito, y entonces hay que borrarlo y crearlo de nuevo.

El `package.json` del paquete lleva `"publishConfig": { "access": "public" }`, porque npm publica como privado todo paquete con scope que no diga lo contrario. También lleva `repository.url`, que tiene que coincidir con este repositorio.

### En JSR

1. Crea el paquete en [jsr.io/new](https://jsr.io/new) dentro del scope `@calumet`. El nombre admite hasta 20 caracteres, en minúsculas, números y guiones.
2. Enlázalo al repositorio desde la pestaña _Settings_ del paquete en jsr.io. Sin ese enlace el job falla con un error de autenticación.
3. En el repositorio, agrega el paquete a `workspace` en el `deno.json` de la raíz y dale su propio `deno.json`.

## Si el job de npm falla

`ENEEDAUTH` significa que npm no aceptó el token OIDC. El paquete no está dado de alta, el enlace caducó o no coincide con `calumet/elise` y `publish.yml`. npm no valida el enlace al guardarlo, así que un nombre mal escrito solo aparece al publicar.

Corregida la causa, se relanza el job: las versiones que ya salieron se saltan.

## Por qué JSR recibe el compilado y no el fuente

JSR prefiere que se publique TypeScript sin compilar, y así estaba al principio.
No funciona con JSX: al armar el tarball para npm, JSR transpila cada `.ts` a
`.js` pero **deja los `.tsx` crudos, con los especificadores `npm:` sin
resolver**. Quien instale ese paquete desde Vite recibe

```
Failed to resolve import "npm:@radix-ui/react-slot@^1.1.1"
```

Es un agujero conocido de la capa de compatibilidad
([jsr-io/jsr#24](https://github.com/jsr-io/jsr/issues/24)) y no depende de cómo
esté configurado el paquete. Se comprueba bajando el tarball de cualquier
paquete de JSR con JSX: `@basis/react` tiene 19 `.tsx` y los 19 rotos, y las dos
librerías de componentes React que reservaron nombre, `@ariakit/react` y
`@ark-ui/react`, nunca publicaron una versión. Los que sí funcionan y puntúan 100
no tienen JSX: `@preact-icons` escribe sus 833 iconos llamando a `h()`.

Por eso cada paquete compila con `tsc` a `jsr/`, un `.js` y un `.d.ts` por
archivo. La estructura de módulos se conserva, así que JSR sigue viendo un
entrypoint por componente con sus docs; el JSX ya viene resuelto a `_jsx()`, así
que la transformación de especificadores funciona; y los tipos viajan en los
`.d.ts`, atados a su `.js` por el pragma `@ts-self-types` que pone
[`scripts/prepare-jsr.mjs`](../scripts/prepare-jsr.mjs). Deno no resuelve
declaraciones por convención de nombre, de ahí el pragma.

La consecuencia práctica: **el build tiene que correr antes que `jsr publish`**,
y por eso `pnpm jsr:check` va después de `pnpm build` en CI.

## Cómo está armado el workspace de JSR

`deno.json` en la raíz declara el workspace, y cada paquete tiene el suyo con su nombre, versión y entrypoints. Un solo `jsr publish` desde la raíz los sube todos.

Dos cosas viven en la raíz y no en los paquetes, porque Deno ignora
`compilerOptions` de los miembros de un workspace y separar las dos mitades del
mismo ajuste de JSX invita a que alguien toque una y deje la otra atrás:

- `compilerOptions.jsx`, sin lo cual no se puede publicar `.tsx`.
- El mapeo de `react` y `react-dom`. Entran por `peerDependencies`, que ni Deno
  ni JSR leen, y sin el mapeo el publish corta con `not a dependency and not in
import map`.

Antes de subir nada, la simulación completa:

```bash
pnpm install          # Deno resuelve contra node_modules
pnpm jsr:check
```

## Qué exige JSR del código

JSR analiza los tipos sin correr `tsc`, así que la API pública tiene que estar
escrita, no inferida. Lo que sale del dry-run como error:

- **Tipo de retorno explícito** en toda función exportada, componentes
  incluidos: `function Alert(props: AlertProps): React.JSX.Element`.
- **Tipo explícito** en toda constante exportada. Para `forwardRef` la firma es
  `React.ForwardRefExoticComponent<React.PropsWithoutRef<Props> & React.RefAttributes<Elemento>>`.
- **Sin ampliaciones globales.** Nada de `declare module` ni `declare global`:
  cambian los tipos de un módulo desde fuera. Por eso `@calumet/elise-tables`
  exporta su propio `ColumnDef` en vez de ampliar el `ColumnMeta` de TanStack;
  desde la v9 el tipo del `meta` sale de la ranura `columnMeta` del propio juego
  de características, que es por tabla en lugar de global.
- **Sin `export =` ni `import ... = require(...)`**, solo ESM.

`@calumet/elise-linter` sale con un warning por ser JavaScript sin declaraciones.
Es un paquete de configuración de Oxlint y Oxfmt, no una librería de tipos:
el warning no bloquea el publish y no vale la pena reescribirlo en TypeScript
para callarlo.

## Lo que no se puede publicar en JSR

Las hojas de estilo. JSR rechaza cualquier export que no sea un módulo
JavaScript o TypeScript, y también rechaza un `import "./elise.css"` desde un
módulo:

```
error: Expected a JavaScript or TypeScript module, but identified a Css module.
```

Es una funcionalidad que no existe todavía
([jsr-io/jsr#293](https://github.com/jsr-io/jsr/issues/293),
[#987](https://github.com/jsr-io/jsr/issues/987)). Los `.css` sí viajan dentro
del paquete por `publish.include`, así que quien instale desde JSR los importa
por su ruta en `node_modules`; el subpath `@calumet/elise-ui/tailwind/elise.css`
solo funciona instalando desde npm. Está en el
[README](../README.md#consumir-los-paquetes).
