<a href="https://github.com/calumet/elise">
  <img src="https://raw.githubusercontent.com/calumet/elise/master/assets/logo/elise-symbol.svg" alt="Elise" height="40" />
</a>

# @calumet/elise-audit

La auditoría visual de Elise, para correrla sobre una página de otro
repositorio. Abre la página en Chromium con Playwright Test, en 360, 768 y 1280
de ancho, y mide sobre el DOM lo que un typecheck no ve: escalas de radio,
icono y texto, solapamientos, desbordes, rellenos sumados, pestañas corridas,
contraste y las reglas de axe-core. También abre y cierra cada control para ver si
salta o desplaza la página. Sale con código 1 si encuentra algo.

Es un ejecutable de Node con Playwright dentro. Lo publicamos solo en npm porque JSR no instala ejecutables.

```bash
pnpm add -D @calumet/elise-audit
pnpm exec elise-audit install                        # descarga el Chromium, una vez
pnpm exec elise-audit --url=http://localhost:3000/ruta
pnpm exec elise-audit --url=… --project='light-*'    # solo el tema claro
```

`--url` es obligatoria, con la ruta incluida. El resto de argumentos va a
Playwright Test. Qué comprueba cada chequeo y de qué defecto salió está en
[docs/auditoria-visual.md](../../docs/auditoria-visual.md).
