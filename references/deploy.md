# Publicación: Cloudflare Workers con la CLI `cf`

El sitio se publica como un Worker de Cloudflare que sirve archivos estáticos (Workers Static Assets). Claude publica con la CLI oficial `cf` desde la carpeta del proyecto Astro. Primero sale en una dirección gratis `nombre.<subdominio>.workers.dev`; el dominio propio se conecta después sin rehacer nada.

Publicar pone el sitio en internet: hazlo solo cuando el propietario lo pida, y repite antes de publicar quién podrá verlo (ver Paso 3).

## La charla de costos honestos (espera a la Fase 10)

El dinero se conversa ANTES de que se mueva, en el momento en que el propietario quiere el sitio online, nunca durante la configuración:

- **Cloudflare Workers:** el plan gratuito suele cubrir un sitio estático como este. Revisa las condiciones vigentes en cloudflare.com/plans y en la página de precios de Workers en lugar de confiar en un número escrito aquí. Publicar y volver a publicar no cuesta nada.
- **El dominio propio:** un pago anual aparte (ver Paso 6). Que el propietario vea el precio de renovación, no solo el del primer año.
- **Servicios que el sitio no necesita:** el adaptador de Astro activa por defecto Cloudflare Images y un espacio KV para sesiones. Desactívalos (Paso 1) para no crear recursos ni costos que nadie pidió.

## Paso 0: Prepara la CLI y la cuenta (solo la primera vez)

1. **Node.** `cf` exige Node 22.23 o superior (revisa `npm view cf engines.node`). Si el equipo usa nvm y la versión activa es menor, actualizar Node cambia la versión de todos los proyectos: pídele permiso al propietario antes y dile que la versión anterior queda instalada (`nvm use <versión>` para volver).
2. **Instala la CLI:** `npm install -g cf`. Comprueba antes con `npm view cf repository.url` que el paquete viene de `github.com/cloudflare/cf`.
3. **Sesión:** si `cf auth whoami` no devuelve `"authenticated": true`, ejecuta `cf auth login` en segundo plano. Imprime un enlace y un código de un solo uso y abre el navegador; el propietario aprueba con su cuenta (ese paso es suyo). Pásale el enlace y el código por si el navegador no se abre, y dale una opción clicable («Ya autoricé»). Hay 5 minutos.
   - En Windows `cf` puede no tener acceso al almacén seguro de credenciales y guardarlas en texto plano: díselo al propietario.
4. **Confirma la cuenta** con `cf auth whoami` antes de publicar. Si hay varias cuentas, pregunta en cuál.

## Paso 1: Configura el proyecto (solo la primera vez)

En la carpeta del proyecto Astro, sin configuración previa de Cloudflare:

1. **Prueba en seco:** `cf init . --dry-run`. Luego `cf init .`. En una carpeta con archivos usa su autoconfiguración: detecta Astro, crea `cloudflare.config.ts`, añade el script `"deploy": "cf deploy"`, instala `cf` como devDependency y ejecuta `astro add cloudflare`. No instales Wrangler ni crees `wrangler.jsonc`: el proyecto usa una sola CLI.
2. **Ajusta el adaptador** en `astro.config.mjs` para que el sitio siga 100 % estático:

   ```js
   export default defineConfig({
     output: 'static',
     // Sin sesiones: evita que el adaptador cree un espacio KV en la cuenta.
     session: false,
     adapter: cloudflare({
       // Imágenes optimizadas una sola vez al compilar, sin Cloudflare Images.
       imageService: 'compile',
     }),
   });
   ```

3. **Compila y comprueba la salida:** `npm run build`. Las páginas ya no quedan en `dist/`, sino en `.cloudflare/output/v1/workers/default/assets/`. Verifica ahí que estén todos los `index.html`, que las imágenes optimizadas estén en `_astro/` y que el log diga «compile-time image optimization». El archivo `worker.config.json` de esa carpeta solo debe declarar el binding `ASSETS`: si aparecen `SESSION` o `IMAGES`, revisa el ajuste anterior.
4. **Prueba local como Worker:** `npm run dev` ya corre en el entorno de Workers. `cf dev` delega en `astro dev` y falla si ya hay un servidor de desarrollo abierto en el proyecto: detén el otro primero.

## Paso 2: Define la dirección y las etiquetas og

- **Dirección gratis:** `<nombre del Worker>.<subdominio de la cuenta>.workers.dev`. El nombre del Worker sale de `cloudflare.config.ts` (por defecto, el `name` de `package.json`). El subdominio suele llevar el nombre de la cuenta o del correo del propietario: avísale, porque queda visible en la URL.
- **Etiquetas og:** `og:image` y `og:url` necesitan URLs absolutas. Busca el comentario `<!-- DEPLOY STEP -->` y complétalas con la URL final antes de la publicación definitiva; vuelve a actualizarlas cuando se conecte el dominio. Edita con la herramienta de edición, nunca con un reemplazo por script en la shell, que puede romper los acentos del UTF-8.

## Paso 3: Decide qué se publica y quién lo ve

- **Vista previa o lanzamiento.** Con `VISTA_PREVIA = true` el sitio muestra la barra de pendientes y pide `noindex`. Sirve para enseñar el sitio, no para lanzarlo. Antes del lanzamiento, resuelve los pendientes y ponlo en `false`.
- **Una dirección `workers.dev` no es privada.** No aparece en buscadores mientras haya `noindex`, pero cualquiera con el enlace la ve. Si el propietario necesita acceso restringido, propón Cloudflare Access antes de publicar.

## Paso 4: Publica

1. **Prueba en seco:** `cf deploy --dry-run`. Compila y muestra cuántos archivos subiría y los bindings. Debe listar solo `env.ASSETS`.
2. **Publica:** `cf deploy` (o `npm run deploy`). Al terminar imprime la URL `workers.dev` y el ID de la versión.

## Paso 5: Verifica tú mismo el sitio en vivo (antes de decir que está listo)

- **Propagación:** en los primeros segundos tras publicar, algunos archivos (fuentes, logo, alguna página) pueden devolver 404 mientras se propagan. Espera un momento y recarga antes de declarar nada roto.
- **Rutas:** cada página responde 200 por HTTPS, y una ruta inexistente devuelve la página 404 con estado 404.
- **Recursos:** ninguna imagen rota, las fuentes de la marca cargan (`document.fonts.check('16px Cinzel')`) y los archivos de `/_astro/` llegan con `cache-control: public, max-age=31536000, immutable`.
- **Consola:** limpia en la URL en vivo.
- **Contacto:** el formulario y los enlaces de contacto funcionan en la URL final.
- **Medición:** mide en vivo y presenta solo números reales: peso de la página y tiempo de carga (`performance.getEntriesByType('navigation')[0]` y `performance.getEntriesByType('resource')`). Nunca presentes una estimación como prueba.
- **Prueba del propietario:** pídele que lo abra en su computadora y en su teléfono, con su red real.

## Paso 6: Conecta el dominio propio (cuando lo haya)

En Workers, el dominio propio debe estar gestionado por Cloudflare: añadido como zona en la misma cuenta. Confirma el procedimiento vigente en la documentación de Cloudflare antes de guiar al propietario. Hay dos caminos:

- **Dominio comprado en otro registrador (GoDaddy u otro):** se añade a Cloudflare y se cambian los servidores de nombres en el registrador. Cloudflare importa los registros DNS existentes: antes del cambio, revisa con el propietario que los registros MX (correo) y cualquier otro registro en uso aparezcan importados, o su correo dejará de funcionar. El cambio de servidores de nombres lo hace el propietario en su cuenta.
- **Dominio comprado en Cloudflare Registrar:** ya queda como zona en la cuenta.

Después, asigna el dominio al Worker como dominio personalizado. Busca el comando con `cf cli search "add a custom domain to a Worker"` y revisa su `--help`. Si no está disponible, usa el panel: Workers & Pages → el Worker → Settings → Domains & Routes → Add → Custom domain. El certificado HTTPS se emite solo; una advertencia justo después de conectar es el certificado en proceso, no un sitio roto. Actualiza las etiquetas og y vuelve a publicar.

## Paso 7: Iterar es barato

Cambia los archivos y vuelve a publicar con `npm run deploy`. El dominio sigue apuntando a la versión nueva sin tocar el DNS. Después de cada publicación, verifica en vivo un texto que sepas que cambió: una caché vieja puede mostrar la versión anterior.
