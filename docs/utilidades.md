# Utilidades

Las utilidades de frontend de Elise están organizadas en paquetes independientes,
cada uno con su propio scope y peer-deps. Instala solo los que necesites.

```tsx
import { useZodForm, z } from "@calumet/elise-forms";
import { toast, Toaster } from "@calumet/elise-toasts";
import { openAlert, AlertHost } from "@calumet/elise-alerts";
import { DataTable } from "@calumet/elise-tables";
import { formatDate, useDateRange } from "@calumet/elise-i18n/dates";
```

| Paquete                 | Propósito                                 | Peer-deps clave                                                      |
| ----------------------- | ----------------------------------------- | -------------------------------------------------------------------- |
| `@calumet/elise-forms`  | Formularios con `useZodForm`              | `@calumet/elise-ui`, react-hook-form, zod                            |
| `@calumet/elise-toasts` | Notificaciones (event bus + `Toaster`)    | `@calumet/elise-ui`, `@calumet/elise-icons`                          |
| `@calumet/elise-alerts` | Alertas modales (event bus + `AlertHost`) | `@calumet/elise-ui`, `@calumet/elise-icons`                          |
| `@calumet/elise-tables` | `DataTable` con filtros y export          | `@calumet/elise-ui`, `@calumet/elise-icons`, `@tanstack/react-table` |
| `@calumet/elise-i18n`   | Traducciones + formateo localizado (Intl) | (solo React)                                                         |

> **Internacionalización**: el sistema de traducciones (`I18nProvider`, `useTranslation`),
> formateo de fechas y números y la integración automática con `elise-tables`/
> `elise-alerts`/`elise-toasts` están documentados en [`docs/i18n.md`](i18n.md).

> **Migración desde `@calumet/elise-utils`**: este paquete agregador fue eliminado.
> Los imports cambian de `@calumet/elise-utils/<modulo>` a `@calumet/elise-<modulo>`.
> La API de cada módulo es idéntica.

---

## Forms - `useZodForm()`

Hook que integra [react-hook-form](https://react-hook-form.com/) con [Zod](https://zod.dev/) para validación de formularios con inferencia de tipos automática.

### Uso basico

```tsx
import { FormField, useZodForm, z } from "@calumet/elise-forms";
import { Button } from "@calumet/elise-ui/button";
import { Checkbox } from "@calumet/elise-ui/checkbox";
import { ColorPicker } from "@calumet/elise-ui/color-picker";
import { Input } from "@calumet/elise-ui/input";

const schema = z.object({
  nombre: z.string().min(2, "Minimo 2 caracteres"),
  email: z.email("Email invalido"),
  color: z.string(),
  acepto: z.boolean().refine((v) => v, "Tienes que aceptar"),
});

function ContactForm() {
  const form = useZodForm(schema, {
    defaultValues: { nombre: "", email: "", color: "#2563eb", acepto: false },
  });

  const onSubmit = form.handleSubmit((data) => {
    // data tiene tipo { nombre: string; email: string; color: string; acepto: boolean }
    console.log(data);
  });

  return (
    <form method="post" onSubmit={onSubmit} noValidate>
      <FormField form={form} name="nombre" label="Nombre" required>
        <Input placeholder="Tu nombre" />
      </FormField>

      <FormField form={form} name="email" label="Email" required>
        <Input type="email" placeholder="tu@email.com" />
      </FormField>

      <FormField form={form} name="color" label="Color">
        {(field) => <ColorPicker value={field.value} onValueChange={field.onChange} />}
      </FormField>

      <FormField form={form} name="acepto">
        {(field, { error }) => (
          <Checkbox
            label="Acepto los términos"
            checked={field.value}
            onCheckedChange={field.onChange}
            error={error}
          />
        )}
      </FormField>

      <Button type="submit">Enviar</Button>
    </form>
  );
}
```

El formulario es un `<form>` nativo. `Form` y su familia de `@calumet/elise-ui/form`
validan con la API del navegador y no se mezclan con `useZodForm`: cada uno quiere
ser dueño del estado del campo.

### `FormField`

Conecta un campo del formulario con su control. Toma el valor, los manejadores y
el error del esquema, así que no hace falta `register` ni leer `formState.errors`
a mano. Usa siempre `defaultValues`: sin ellos el control arranca sin valor y
React avisa al pasar de no controlado a controlado.

El control va de dos formas:

- **Hijo directo**, para los que usan `value` y `onChange`, como `Input` o
  `Textarea`. `FormField` le pone el valor, los manejadores y los `id` y `aria-*`
  del campo.
- **Función**, para los que avisan con otro nombre: `onValueChange` en
  `RadioGroup`, `SegmentedControl`, `ColorPicker` y `TagInput`, o
  `onCheckedChange` con `checked` en `Checkbox` y `Switch`. La función recibe
  `field` y escribe tú qué prop recibe cada cosa, con los tipos comprobados. No
  esparzas `{...field}` en estos: TypeScript no revisa las props de más de un
  spread, y el `onChange` acabaría en el elemento de fuera recogiendo los eventos
  de los inputs de dentro.

Con `label` pinta un [`Field`](componentes.md#field) alrededor del control, con el
rótulo, la ayuda y el error. Sin `label` no pinta nada: es para los controles que
ya traen su rótulo y su error, como `Checkbox`, `Switch`, `RadioGroup` y
`TagInput`, que reciben el error por el segundo argumento de la función. Sin
`label` el hijo tiene que ser una función.

| Prop          | Tipo                                    | Descripción                                       |
| ------------- | --------------------------------------- | ------------------------------------------------- |
| `form`        | lo que devuelve `useZodForm`            | Requerido                                         |
| `name`        | ruta de un campo del esquema            | Requerido; se autocompleta y se comprueba         |
| `children`    | elemento o `(field, { error }) => node` | Requerido; sin `label`, solo función              |
| `label`       | `React.ReactNode`                       | Pinta el `Field` con el rótulo y el error         |
| `description` | `React.ReactNode`                       | Ayuda bajo el control                             |
| `required`    | `boolean`                               | Asterisco y `aria-required`                       |
| `...`         |                                         | El resto de props de `Field` cuando lleva `label` |

`field` trae `id`, `name`, `value`, `onChange`, `onBlur` y `ref`, y con `label`
además `aria-describedby`, `aria-invalid` y `aria-required`. Sin `label`, el
`id` va al control, como `<RadioGroup id={field.id} …>`: es a donde lleva el
enlace de `FormErrorSummary`. `onChange` acepta
tanto el evento de un input como el valor suelto, así que sirve para
`onValueChange` y `onCheckedChange` sin adaptarlo.

### `FormErrorSummary`

El resumen de errores del formulario, arriba de los campos. Lee los errores del
formulario y enlaza cada uno al control de su `FormField`, en el orden de la
pantalla. Un campo con `label` no necesita más que su `name`; uno sin `label`
pasa `id={field.id}` a su control, y si no, su enlace apunta a un `id` que no
está en la página. Sale tras un envío que falló en dos campos o más y se enfoca
una vez por envío. Con un solo error enfoca ese campo y no sale, salvo que el
campo no esté en la página. Cuenta también los errores que el servidor pone con
`setError` dentro del envío. Un error sin campo, el de `errors.root`, va en un
`Alert` cuando no hay errores de campo. El formulario va con
`shouldFocusError: false`, para que el foco caiga en el resumen.

```tsx
const form = useZodForm(schema, { defaultValues, shouldFocusError: false });

<form method="post" onSubmit={onSubmit} noValidate>
  <FormErrorSummary form={form} rootTitle="No se guardó" />
  <FormField form={form} name="nombre" label="Nombre">
    <Input />
  </FormField>
</form>;
```

| Prop          | Tipo                                                      | Descripción                                                                                 |
| ------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `form`        | lo que devuelve `useZodForm`                              | Requerido                                                                                   |
| `title`       | `React.ReactNode \| ((count: number) => React.ReactNode)` | El título, o una función de los cambios que faltan, como «Para guardar, haga 2 cambios»     |
| `rootTitle`   | `React.ReactNode`                                         | Título del `Alert` del error sin campo                                                      |
| `submitCount` | `number`                                                  | Los envíos; por defecto `formState.submitCount`, y se suma lo que valida sin `handleSubmit` |

Sin `title`, el título dice cuántos cambios faltan, «Para continuar, haga 2
cambios», con `forms.errorSummary` y `forms.errorSummaryOne`. El primero recibe
`{count}`.

### API

```typescript
function useZodForm<TSchema extends z4.$ZodType<FieldValues, FieldValues>>(
  schema: TSchema,
  options?: Omit<UseFormProps<z4.input<TSchema>, unknown, z4.output<TSchema>>, "resolver">,
): UseFormReturn<z4.input<TSchema>, unknown, z4.output<TSchema>>;
```

> `z4` es `zod/v4/core`, el subpath que Zod publica para librerías. Quien escribe
> esquemas sigue usando el `z` que reexporta este paquete.

> El hook separa `z.input<TSchema>` (valores que entran al form, antes de coerciones) de `z.output<TSchema>` (valores que salen de `handleSubmit`, después de validar y transformar). Esto te da tipos correctos cuando el schema usa `z.coerce.*`, `transform`, defaults, etc.

- `schema`: Esquema Zod que define la estructura y validación del formulario
- `options`: Todas las opciones de `useForm` de react-hook-form **excepto** `resolver` (que se configura automáticamente)
- Retorna: Objeto `UseFormReturn` de react-hook-form con tipos inferidos del schema

> **Dependencias externas**: Consulta la documentación de [Zod](https://zod.dev/) para definir schemas y [react-hook-form](https://react-hook-form.com/) para el manejo del formulario.

---

## Toasts - Notificaciones

Sistema de notificaciones no-bloqueantes basado en un event bus interno. No requiere hooks ni contexto — puedes disparar toasts desde cualquier parte del código.

### Setup

Agrega `<Toaster />` una sola vez en el root de tu aplicación:

```tsx
import { Toaster } from "@calumet/elise-toasts";

function App() {
  return (
    <>
      <Toaster />
      {/* Tu app */}
    </>
  );
}
```

Los toasts se apilan: el último va delante y asoman hasta dos detrás. La pila se
despliega al pasar el ratón, al tocarla o al llegar con el teclado.

### Disparar un toast

```tsx
import { toast, dismiss } from "@calumet/elise-toasts";

// Toast basico
toast({ title: "Guardado", description: "Los cambios ya se ven en la tienda" });

// Con variante
toast({
  title: "Sin conexión",
  description: "Revise la red e inténtelo de nuevo",
  variant: "error",
});

// Con acción
toast({
  title: "Archivo eliminado",
  description: "Está en la papelera",
  variant: "alert",
  actionLabel: "Deshacer",
  action: () => restaurarArchivo(),
});

// Con duracion personalizada (ms)
toast({ title: "Pedido enviado", description: "Le llegará un correo", duration: 8000 });

// Cerrar un toast especifico
const id = toast({ title: "Copiado", description: "El enlace quedó en el portapapeles" });
dismiss(id);
```

El titulo y la descripcion son obligatorios: con una sola linea de texto al
lado, el icono queda por debajo del titular.

### Variantes

| Variante           | Icono                 | Color               |
| ------------------ | --------------------- | ------------------- |
| `"info"` (default) | Info círculo          | `--inverse-info`    |
| `"success"`        | Check círculo         | `--inverse-success` |
| `"alert"`          | Triángulo exclamación | `--inverse-warning` |
| `"error"`          | Cruz círculo          | `--inverse-danger`  |

El toast va sobre la superficie inversa, que da estos tokens a los iconos; los
`--*-subtle-foreground` de `Alert` y los badges no lo cambian.

`"error"` es solo para lo que no causó el usuario, como perder la conexión. Un
error que el usuario tiene que resolver va en un `Alert` sobre el formulario:
ver [Los estados de una
pantalla](patrones-pantalla.md#6-los-estados-de-una-pantalla).

### API `toast()`

```typescript
type ToastOptions = {
  id?: string; // ID personalizado (auto-generado si se omite)
  title: string; // Título del toast
  description: string; // Descripción/cuerpo
  variant?: "info" | "alert" | "error" | "success"; // Default: "info"
  duration?: number; // Duracion en ms (default: 4000)
  actionLabel?: string; // Texto del botón de acción
  action?: () => void; // Callback al hacer click en la accion
};
```

### Posiciones del Toaster

| Valor                       | Ubicación             |
| --------------------------- | --------------------- |
| `"bottom-center"` (default) | Abajo al centro       |
| `"bottom-right"`            | Abajo a la derecha    |
| `"bottom-left"`             | Abajo a la izquierda  |
| `"top-right"`               | Arriba a la derecha   |
| `"top-left"`                | Arriba a la izquierda |

Abajo al centro queda lejos de la cabecera y sus acciones. Las tres de abajo
suben por encima de una `SaveBar` flotante mientras está a la vista.

Se ven tres como mucho, los más nuevos. Los anteriores siguen abiertos y
ocultos, hasta que se cierran por su tiempo o vuelve a haber sitio.

---

## Alerts - Alertas modales

Sistema de alertas/confirmaciones modales basado en event bus, similar a toasts pero con dialogo bloqueante. Usa internamente el componente `AlertDialog` de Radix.

### Setup

Agrega `<AlertHost />` una sola vez en el root de tu aplicación:

```tsx
import { AlertHost } from "@calumet/elise-alerts";

function App() {
  return (
    <>
      <AlertHost />
      {/* Tu app */}
    </>
  );
}
```

### Abrir una alerta

```tsx
import { openAlert, closeAlert } from "@calumet/elise-alerts";

// Alerta informativa
openAlert({
  title: "Sesión por vencer",
  description: "La sesión se cierra en 5 minutos",
  variant: "info",
});

// Confirmación: el botón repite el verbo del título
openAlert({
  title: "¿Eliminar «informe.pdf»?",
  description: "Se borra el archivo. No se puede deshacer.",
  variant: "confirm",
  confirmLabel: "Eliminar",
  onConfirm: () => eliminarArchivo(),
  onCancel: () => console.log("Cancelado"),
});

// Alerta de error
openAlert({
  title: "Sin conexión",
  description: "No se pudo contactar al servidor",
  variant: "error",
});
```

### Variantes

| Variante            | Icono                  | Color           | Comportamiento                            |
| ------------------- | ---------------------- | --------------- | ----------------------------------------- |
| `"alert"` (default) | Triángulo exclamación  | `--warning`     | Solo «Cerrar»                             |
| `"info"`            | Info círculo           | `--primary`     | Solo «Cerrar»                             |
| `"error"`           | Cruz círculo           | `--destructive` | Solo «Cerrar»                             |
| `"confirm"`         | Signo de interrogación | `--primary`     | `confirmLabel`, obligatorio, y «Cancelar» |
| `"success"`         | Check círculo          | `--success`     | Solo «Cerrar»                             |

### API `openAlert()`

```typescript
type AlertOptions = {
  id?: string; // ID personalizado (auto-generado si se omite)
  title?: string; // Título de la alerta
  description?: string; // Descripción/cuerpo
  variant?: "alert" | "info" | "error" | "confirm" | "success"; // Default: "alert"
  confirmLabel?: string; // Obligatorio en "confirm": el verbo del título. En las demás, default «Cerrar»
  cancelLabel?: string; // Solo en "confirm". Default: «Cancelar»
  onConfirm?: () => void; // Al pulsar el verbo, o «Cerrar» en las demás
  onCancel?: () => void; // Solo en "confirm", al cancelar
};
```

---

## Tables - DataTable

Componente de tabla avanzada con filtros, ordenamiento, paginación y exportación. Construido sobre [TanStack React Table v9](https://tanstack.com/table/latest).

### Uso basico

```tsx
import { DataTable, type ColumnDef } from "@calumet/elise-tables";

type Persona = {
  nombre: string;
  email: string;
  rol: string;
};

const columns: ColumnDef<Persona>[] = [
  { accessorKey: "nombre", header: "Nombre" },
  { accessorKey: "email", header: "Email" },
  { accessorKey: "rol", header: "Rol" },
];

const data: Persona[] = [
  { nombre: "Ana", email: "ana@mail.com", rol: "Admin" },
  { nombre: "Luis", email: "luis@mail.com", rol: "Editor" },
];

function MiTabla() {
  return <DataTable accessibilityLabel="Personas" columns={columns} data={data} />;
}
```

### Con filtros

Los filtros se configuran vía `meta.filterVariant` en la definición de columnas:

```tsx
const columns: ColumnDef<Persona>[] = [
  {
    accessorKey: "nombre",
    header: "Nombre",
    meta: { filterVariant: "text" }, // Filtro de texto libre
  },
  {
    accessorKey: "rol",
    header: "Rol",
    meta: { filterVariant: "select" }, // Filtro multi-select
  },
  {
    accessorKey: "salario",
    header: "Salario",
    meta: { filterVariant: "range" }, // Filtro min/max
  },
  {
    accessorKey: "fecha",
    header: "Fecha",
    meta: { filterVariant: "date" }, // Selector de fecha
  },
  {
    accessorKey: "periodo",
    header: "Periodo",
    meta: { filterVariant: "daterange" }, // Selector de rango de fechas
  },
];
```

Todo va en una sola franja. El primer filtro `text` es el buscador, sin caja;
cada uno de los demás es un chip con el nombre de la columna que abre su control
en un `Popover`, y con algo puesto muestra lo que filtra («Estado: Alpha»).

| filterVariant | Descripción                          | Control dentro del chip                     |
| ------------- | ------------------------------------ | ------------------------------------------- |
| `"text"`      | Búsqueda de texto libre              | El buscador de la franja, o un `Input`      |
| `"select"`    | Selección múltiple de valores únicos | `Command` con búsqueda y marcas             |
| `"range"`     | Rango numérico min/max               | Dos inputs numéricos                        |
| `"date"`      | Fecha individual                     | `Calendar` de un día                        |
| `"daterange"` | Rango de fechas                      | `Calendar` de rango, valor `[desde, hasta]` |

### Con exportación y refresh

```tsx
function MiTabla() {
  const { data, refetch } = useMisDatos();

  return (
    <DataTable
      name="empleados" // Nombre para el archivo exportado
      accessibilityLabel="Empleados" // Nombre de la tabla para el lector de pantalla
      columns={columns}
      data={data}
      exportTo // Habilita boton de exportacion (CSV/JSON)
      refresh={refetch} // Habilita boton de refresh
      initialPageSize={25} // Filas por pagina iniciales
      pageSizeOptions={[10, 25, 50, 100]}
    />
  );
}
```

### Props

| Prop                 | Tipo                             | Default           | Descripción                                                                                                               |
| -------------------- | -------------------------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `columns`            | `ColumnDef<TData>[]`             | _requerido_       | Definición de columnas (TanStack)                                                                                         |
| `data`               | `TData[]`                        | _requerido_       | Datos a mostrar                                                                                                           |
| `name`               | `string`                         | —                 | Nombre para archivos de exportación                                                                                       |
| `isLoading`          | `boolean`                        | —                 | Muestra mensaje de carga si no hay datos                                                                                  |
| `exportTo`           | `boolean`                        | —                 | Habilita exportación CSV/JSON                                                                                             |
| `refresh`            | `() => void \| Promise<unknown>` | —                 | Callback para botón de refresh                                                                                            |
| `pageSizeOptions`    | `number[]`                       | `[5, 10, 25, 50]` | Opciones de tamaño de página                                                                                              |
| `initialPageSize`    | `number`                         | —                 | Tamaño de página inicial                                                                                                  |
| `accessibilityLabel` | `string`                         | —                 | Nombre para el lector de pantalla; lo pide la tabla que va sola ([Tabla de índice](patrones-bloque.md#2-tabla-de-índice)) |
| `bare`               | `boolean`                        | `false`           | Sin contorno, dentro de una `Section` con título                                                                          |

> **Dependencia externa**: La definición de columnas (`ColumnDef`) y toda la API de tablas viene de [TanStack React Table v9](https://tanstack.com/table/latest/docs/introduction). Consulta su documentación para guías de columnas, celdas personalizadas y features avanzados.

> **Ordenar y filtrar por nombre**: en la v9 un `sortFn: "basic"` o un
> `filterFn: "startsWith"` solo resuelve si esa función está registrada en la
> tabla, y `DataTable` registra las que elige el `auto` de por defecto:
> `datetime`, `alphanumeric` y `text` para ordenar, y `includesString`,
> `inNumberRange`, `equals`, `arrIncludes`, `inDateRange` y `weakEquals` para
> filtrar. Para cualquier otra, pasa la función por referencia en vez del
> nombre: `sortFn: sortFn_basic`, importándola de `@tanstack/react-table`.

---

## Icons

`@calumet/elise-icons` re-exporta todos los iconos de [`lucide-react`](https://lucide.dev/icons/).

```tsx
import { Search, ChevronDown, X } from "@calumet/elise-icons";

<Search className="size-4" />
<ChevronDown className="size-4 text-muted-foreground" />
```

> Consulta la [galería de Lucide](https://lucide.dev/icons/) para ver todos los iconos disponibles con sus nombres de importación.

---

Siguiente: [Temas](temas.md) | [Componentes](componentes.md) | [Referencias](referencias.md)
