# Skills copiadas

Las skills de esta lista vienen de
[emilkowalski/skills](https://github.com/emilkowalski/skills), commit
`f5ea3bc7340940483154e298c5c30905bad43b94`, con licencia MIT. Cada carpeta
lleva su `LICENSE`.

- Para encontrar fallos en un componente o una página de la vitrina:
  `break-ui`, `fix-layout-shift` y `mobile-native`.
- Para decidir cómo se mueve y responde un componente: `emil-design-eng`,
  `apple-design`, `choreograph` y `gestures`.
- Para el movimiento que ya existe: `improve-animations`, con `review`, `audit`,
  `find`, `remove`, `interrupt` o `performance` detrás según lo que se busque.
- Antes de diseñar: `ui-research` compara cómo lo resuelven otros productos, y
  `prototype` monta varias versiones para elegir. Ni el prototipo ni los
  `plans/` de `improve-animations audit` se commitean.
- Para volver reglas las correcciones de una sesión: `learn-taste`. El destino
  es [Reglas de interfaz](../../docs/reglas-ui.md) o un chequeo del linter, no
  `DESIGN.md`.

No copiamos `animate-expo` ni `write-swift`, que son para apps nativas;
`ask-sonner` ni `pick-ui-library`, que recomiendan otras librerías donde ya está
Elise; ni `animation-vocabulary`, `ask-emil` y `find-me-a-prompt`, que son
material de consulta.

`revisar-pr-elise` es propia de Elise: audita un PR como sistema de diseño, y
no se toca al actualizar.

Se copian sin modificar, para que actualizarlas sea volver a copiarlas. Desde
la raíz del repositorio, con el commit nuevo en `SHA`:

```bash
rm -rf /tmp/emil
git clone https://github.com/emilkowalski/skills /tmp/emil && git -C /tmp/emil checkout "$SHA"
for d in .claude/skills/*/; do
  s="$(basename "$d")"
  [ "$s" = revisar-pr-elise ] && continue
  [ -d "/tmp/emil/skills/$s" ] || { echo "ya no existe: $s"; continue; }
  rm -rf "$d" && cp -R "/tmp/emil/skills/$s" .claude/skills/ && cp /tmp/emil/LICENSE "$d"
done
```

Después se cambia el commit de arriba. Las que el script dice que ya no existen
se borran a mano, tras ver en el README de origen si pasaron a otra.
