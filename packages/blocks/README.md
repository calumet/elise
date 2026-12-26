<a href="https://github.com/calumet/elise">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/calumet/elise/master/assets/logo/elise-horizontal-on-dark.svg" />
    <img src="https://raw.githubusercontent.com/calumet/elise/master/assets/logo/elise-horizontal.svg" alt="Elise" height="40" />
  </picture>
</a>

# @calumet/elise-blocks

Bloques compuestos de Elise: piezas que arman una tarea reutilizable sobre los
primitivos de `@calumet/elise-ui`, sin conocer el dominio de ninguna app.

```tsx
import { SortableTree } from "@calumet/elise-blocks/sortable-tree";
import { ChecklistPicker } from "@calumet/elise-blocks/checklist-picker";
import { ChecklistDialog } from "@calumet/elise-blocks/checklist-dialog";
import { ChecklistField } from "@calumet/elise-blocks/checklist-field";
import { ChecklistTable } from "@calumet/elise-blocks/checklist-table";
```

Con Tailwind, su hoja va junto a la de `elise-ui`, para que se generen las
clases de los bloques:

```css
@import "@calumet/elise-ui/tailwind/elise.css";
@import "@calumet/elise-blocks/tailwind.css";
```

Un bloque compone dos o más primitivos, aporta una interacción o un estado
opinado y se reutiliza tal cual en varias pantallas. No hace fetch, no conoce
rutas ni nombra entidades del negocio: los datos entran por props genéricas
(`items`, `options`, `selected`, `onMove`, `onToggle`) y las decisiones de
dominio quedan en la app que lo usa.

El criterio completo para decidir si algo va aquí, en `elise-ui` o en la app
está en [Bloques](../../docs/bloques.md).
