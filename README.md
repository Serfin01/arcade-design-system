# Arcade Design System

Sistema de diseño "Arcade" (HUD gaming) — tokens, tipografía (Inter + Rajdhani),
efectos neón y 8 componentes. Documentación visual interactiva en `index.html`
(React + Babel en el navegador).

## Ver en local
Necesita servirse por HTTP (Babel carga los `.jsx` por XHR; `file://` falla):

```bash
python3 -m http.server 8777
# http://127.0.0.1:8777/
```

## Desplegar (estático)
Toda la carpeta es el sitio. Cualquier host estático sirve:

- **Netlify**: arrastra la carpeta a app.netlify.com/drop, o usa `netlify.toml` (publish = ".").
- **Vercel**: `vercel --prod` (framework: Other, output dir: la raíz).
- **GitHub Pages**: sube la carpeta a una rama y activa Pages.

Requiere conexión a internet en runtime (React/Babel desde unpkg, fuentes desde
Google Fonts). Entrada: `index.html` (copia de `Sistema de Diseño.html`).

## Fuentes
`_ds/.../tokens/fonts.css` carga Inter + Rajdhani desde Google Fonts. Para
self-hosted, restaura los `@font-face` a `tokens/fonts/*.woff2`.
