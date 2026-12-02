# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Spanish-language (es-AR) reference guide to the Código Contravencional de Salta (Ley 7135), delivered as an installable, offline-capable PWA. It is a static site: no build step, no package manager, no tests, no linter. Deployed by pushing to GitHub (static hosting). User-facing text should stay in Spanish.

## Running locally

Serve the directory over HTTP (the service worker and `fetch("articulos.json")` don't work from `file://`):

```
python -m http.server 8000
```

## Architecture

- `index.html` — the entire app: markup, CSS and all JS inline (search, filters, rendering, copy/WhatsApp/link sharing, theme, install button, update toast, visible version number). The theme persists in `localStorage` (`tema`) inside try/catch. Font size is automatic (CSS `clamp()` on `html`, based on the user's configured size); there is no manual size control.
- `articulos.json` — the sole content source. Each entry: `numero`, `texto`, `libro`, `explicacion`, `palabras` (extra search keywords). `libro` must exactly match one of: `Libro I — Parte General`, `Libro II — Parte Especial (Contravenciones)`, `Libro III — Procedimiento` (filter tabs depend on it). Sanction type (multa/arresto/ambas) is derived at runtime from the text by `detectarSancion`, not stored.
- Search (`index.html`): accent/case-insensitive via `normalizar`; typo tolerance via Levenshtein (`coincideConTolerancia`); synonym/colloquial expansion via `ampliarConsulta`; scored ranking in `puntuar`. A bare number / `art 87` / `45 bis` jumps straight to the article (`numeroBuscado`). Filter/query state is synced to the URL (`actualizarURL` / `leerURL`) so article links are shareable.
- `sw.js` — service worker. Network-first for HTML/JSON (so content is always fresh, cache fallback offline), cache-first for icons/other assets. New workers do **not** auto-activate: the page shows a "Hay una versión nueva" toast and sends `SKIP_WAITING` when the user taps update.

## Publishing changes

- **En cada cambio publicado, subir VERSION en sw.js de a 1 (entero).** Es un número entero (5, 6, 7...), sin "v", puntos ni decimales. Es el único lugar donde se define: la página lo lee de `sw.js` y lo muestra como "Versión N" en el encabezado, y el nombre del caché depende de él. Si no se sube, los clientes instalados no ven el aviso de actualización.
- If you add a new static asset, also add it to `ASSETS` in `sw.js`.
