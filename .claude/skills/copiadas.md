# Skills copiadas

Las skills de esta lista vienen de
[emilkowalski/skills](https://github.com/emilkowalski/skills), commit
`1251a9da920a3bb161f5210fa812c0d5e3405712`, con licencia MIT. Cada carpeta
lleva su `LICENSE`.

- Para encontrar fallos en un componente o una página de la vitrina:
  `break-ui`, `fix-layout-shift` y `mobile-native`.
- Para decidir cómo se mueve y responde un componente: `emil-design-eng`,
  `apple-design`, `animate`, `review-animations`, `improve-animations`,
  `find-animation-opportunities`, `remove-animations`, `choreograph`,
  `animation-performance`, `interrupt-ui` y `gestures`.
- Para volver reglas las correcciones de una sesión: `learn-taste`. El destino
  es [Reglas de interfaz](../../docs/reglas-ui.md) o un chequeo del linter, no
  `DESIGN.md`.

`revisar-pr-elise` es propia de Elise: audita un PR como sistema de diseño, y
no se toca al actualizar.

Se copian sin modificar, para que actualizarlas sea volver a copiarlas. Desde
la raíz del repositorio, con el commit nuevo en `SHA`:

```bash
git clone https://github.com/emilkowalski/skills /tmp/emil && git -C /tmp/emil checkout "$SHA"
for d in .claude/skills/*/; do
  s="$(basename "$d")"
  [ "$s" = revisar-pr-elise ] && continue
  rm -rf "$d" && cp -R "/tmp/emil/skills/$s" .claude/skills/ && cp /tmp/emil/LICENSE "$d"
done
```

Después se cambia el commit de arriba.
