<a href="https://github.com/calumet/elise">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/calumet/elise/master/assets/logo/elise-horizontal-on-dark.svg" />
    <img src="https://raw.githubusercontent.com/calumet/elise/master/assets/logo/elise-horizontal.svg" alt="Elise" height="40" />
  </picture>
</a>

# @calumet/elise-forms

`useZodForm` conecta react-hook-form con Zod en una sola llamada, ya con el resolver puesto. `FormField` conecta cada campo con su control, y `FormErrorSummary` arma el resumen de errores del formulario.

## Instalación

```bash
pnpm add jsr:@calumet/elise-forms     # JSR
pnpm add @calumet/elise-forms         # GitHub Packages
```

Requiere React 19 y `@calumet/elise-ui`. La configuración del registro de GitHub está en el [README del repositorio](../../README.md#consumir-los-paquetes).

## Uso

```tsx
import { useZodForm, z } from "@calumet/elise-forms";

const esquema = z.object({
  email: z.email(),
  edad: z.coerce.number().min(18),
});

const form = useZodForm(esquema);
```

El segundo parámetro admite las mismas opciones que `useForm`, menos `resolver`. Los tipos distinguen la entrada de la salida del esquema, así que `edad` llega como `string` desde el input y sale como `number` en `handleSubmit`.

Reexportamos `z` para que el esquema y el hook vengan de la misma versión de Zod.

```tsx
import { FormField } from "@calumet/elise-forms";

<FormField form={form} name="email" label="Correo">
  <Input type="email" />
</FormField>

<FormField form={form} name="color" label="Color">
  {(field) => <ColorPicker value={field.value} onValueChange={field.onChange} />}
</FormField>
```

El control va como hijo directo si usa `value` y `onChange`, y como función si no. Los detalles están en [la documentación de utilidades](../../docs/utilidades.md#formfield).
