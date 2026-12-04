# ALTAR

Fotografía y cine de bodas. *Editorial Wedding Photography & Cinema.*

Web en vivo: https://altar-web.daviddevyauri.workers.dev

## Contenido

| Ruta | Qué es |
|---|---|
| `BROCHURE ALTAR 2027 .pdf` | Brochure 2027: fuente de textos, servicios, precios y condiciones |
| `SKILL-ALTAR.md` | Skill de Claude que describe cómo construir la web a partir del brochure |
| `references/` | Guías de apoyo de la skill (diseño, FFmpeg, publicación en Cloudflare, solución de problemas) |
| `originales/brochure/` | Fotos e imágenes extraídas del PDF, sin modificar |
| `web/` | Sitio en Astro |

## Web

Requiere Node 22.23 o superior.

```bash
cd web
npm install
npm run dev      # vista previa en http://localhost:4321
npm run build    # compilación de producción
npm run deploy   # publica en Cloudflare Workers (requiere la CLI cf con sesión iniciada)
```

Los precios, entregables, condiciones y canales de contacto están en `web/src/data/altar.ts`. Desde ese archivo también se controla si la web muestra precios (`MOSTRAR_PRECIOS`) y si permite la indexación en buscadores (`INDEXAR`).
