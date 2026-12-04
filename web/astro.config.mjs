// @ts-check
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

// Sitio estático: todas las páginas se prerenderizan al compilar.
// El adaptador de Cloudflare (añadido por `cf init`) solo sirve esos archivos.
export default defineConfig({
  output: 'static',
  trailingSlash: 'ignore',

  build: {
    format: 'directory',
  },

  // Sin sesiones: evita que el adaptador cree un espacio KV en la cuenta.
  session: false,

  adapter: cloudflare({
    // Imágenes optimizadas una sola vez al compilar (sharp), sin Cloudflare Images.
    imageService: 'compile',
  }),
});