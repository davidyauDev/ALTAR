---
name: altar-web
description: Construye en Astro el portafolio y catálogo de fotografía y cine de bodas de ALTAR a partir de su brochure 2027.
---

# Web de ALTAR

Construye una web en español para que una pareja descubra el trabajo de ALTAR, compare la cobertura de su boda y consulte su fecha. Usa Astro con páginas prerenderizadas. Esta guía sustituye el flujo genérico de 10K Websites. Las referencias de la carpeta original sirven como apoyo técnico opcional.

## Antes de construir

Lee y revisa visualmente las 18 páginas del brochure. El archivo es `BROCHURE ALTAR 2027 .pdf` y vive junto a este SKILL-ALTAR.md, en la raíz de la skill. Su nombre lleva un espacio antes de `.pdf`: ábrelo por esa ruta exacta en lugar de buscarlo por nombre, porque una búsqueda que normalice el espacio no lo encuentra. Toma de allí la identidad, los textos, los servicios, los precios y las condiciones. Revisa las composiciones, el logo y los recortes fotográficos. La paleta y la tipografía ya están fijadas en «Identidad visual»: no las deduzcas a ojo del PDF. Adapta esas decisiones a móvil y escritorio. Corrige erratas y letras duplicadas por la extracción del PDF. Si se entrega una edición posterior, actualiza los datos desde esa edición. Mantén una única fuente de datos para precios, entregables y condiciones.

## Identidad visual

Usa estos valores exactos. Mandan sobre cualquier color o fuente que se deduzca a ojo del brochure.

**Posicionamiento.** ALTAR — *Editorial Wedding Photography & Cinema*. Descripción: «Fotografía y cinematografía de bodas con una mirada artística, documental y emocional. Historias reales contadas desde la sensibilidad, la belleza de lo espontáneo y una estética atemporal.»

**Paleta.** Cálida, sobria y atemporal. Valores medidos sobre la referencia de marca del propietario:

| Color | Hex | Uso |
|---|---|---|
| Marfil | `#F3F2ED` | Fondo principal |
| Beige cálido | `#D6C9B6` | Texto y botones sobre fondos oscuros, selección |
| Marrón | `#75604B` | Acento: botones, antetítulos, filetes, foco |
| Carbón | `#37322C` | Texto principal sobre marfil |
| Negro profundo | `#171813` | Títulos, secciones oscuras, pie |

Nunca uses blanco ni negro puros. Contrastes calculados: carbón sobre marfil 11.3:1, marrón sobre marfil 5.3:1, marfil sobre marrón 5.3:1, beige sobre negro 11.0:1, beige sobre carbón 7.8:1. Marrón sobre negro (3.0:1) y beige sobre marrón (3.7:1) sirven solo para texto grande o decoración, nunca para texto corrido.

**Tipografía.** Son las fuentes embebidas en el brochure. Sírvelas desde el propio proyecto (paquetes `@fontsource`), sin peticiones a Google Fonts, y carga solo los pesos en uso:

- **Cinzel** (400 y 700) para títulos, nombres de experiencias y precios. Es de mayúsculas inscripcionales: no la uses para texto corrido.
- **PT Sans** (400, 700 e itálica 400) para texto, botones y etiquetas. Las etiquetas van en mayúsculas con espaciado amplio.

El brochure también trae Kief Montaser, Montserrat Italic y Poppins Italic, pero solo como adorno de una página. No las uses en la web.

**Logotipo.** Está en la página 1 del PDF como PNG blanco con transparencia (la T lleva una barra encima). Recorta el margen transparente y genera dos versiones teñidas con la paleta: carbón para fondos claros y marfil para fondos oscuros.

## Estructura y navegación

- Inicio. Abre con una foto real y un titular que identifique el servicio de fotografía y cine de bodas. Da acceso directo al portafolio y a «Consultar fecha». Presenta a Khalessy y Alexander como fundadores y explica su enfoque espontáneo, artístico y cercano.
- Portafolio. Usa las bodas y películas facilitadas para publicación. Genera una página por historia cuando haya material identificado. Conserva el encuadre de los protagonistas. Evita atribuir nombres, lugares o fechas a imágenes sin identificar.
- Experiencias. Explica que la cobertura se elige por etapas. Muestra los tres paquetes del brochure en una comparación legible en celular. Enlaza cada consulta con la experiencia elegida.
- Antes del sí. Incluye Engagement, Preboda, Save the Date y la experiencia de destino. Para servicios como aniversarios, parejas y photobook, presenta únicamente la información disponible en el brochure.
- Proceso y contacto. Explica el recorrido desde la conversación inicial hasta la edición y entrega. Verifica el canal oficial antes de activar WhatsApp, correo o formulario. En una vista previa, identifica los datos pendientes para el propietario. Activa el envío únicamente con un destino confirmado.

## Datos de las experiencias 2027

Lo que sigue es una copia de la edición 2027 para trabajar sin reabrir el PDF en cada consulta. El brochure manda: compruébalo contra sus páginas antes de publicar cualquier precio. Si algún dato difiere, gana el PDF y corriges esta sección. Si llega una edición posterior, actualízala aquí y en la colección de datos del sitio en el mismo paso, para que nunca queden dos cifras distintas.

| Experiencia | Cobertura | Película y tráiler | Fotos digitales editadas | Galería | Reserva | Precio |
|---|---|---|---|---|---|---|
| Primer Instante | 4 etapas | 40 min y 1 min | 400 | 1 mes | 50 % | S/ 3 500 |
| Nuestra Historia | 6 etapas | 50 min y 2 min | 600 | 2 meses | 50 % | S/ 4 500 |
| La Historia Completa | Toda la boda | 1 hora y 3 min | 900 | 6 meses | 40 % | S/ 6 000 |

La Historia Completa incluye 10 fotos al día siguiente, tomas aéreas y «Recuerdos por un año». Conserva esta última expresión sin asignarle entregables adicionales.

Presenta las diez etapas del catálogo: preparativos, first look, first touch, votos privados, ceremonia civil, ceremonia religiosa, retrato de esposos, recepción, instantes compartidos y fiesta. Una etapa adicional cuesta S/ 400. El adicional de dron cuesta S/ 400 cuando no está incluido. Las galerías privadas se entregan en Pic-Time.

Engagement cuesta S/ 800 e incluye 70 fotos editadas y un video de hasta 2 minutos. Preboda cuesta S/ 600 e incluye 60 fotos editadas. Save the Date cuesta S/ 900 e incluye video y tomas aéreas. Las tres sesiones duran 2 horas. Copia los otros entregables de sus fichas. Preboda & Save the Date Destino se cotiza según el proyecto.

Comunica las condiciones de movilidad del brochure: costo según ubicación del evento. Para la preboda de obsequio, la excepción se aplica dentro de Lima Metropolitana y excluye playas y zonas rurales. No asignes el obsequio a paquetes concretos sin confirmación.

## Fotografía, video y diseño

Prioriza las fotografías y películas reales de ALTAR. Usa el PDF como referencia visual y solicita los originales cuando la resolución impida un buen recorte. Utiliza texto HTML seleccionable y fotos independientes en vez de páginas del PDF como imágenes. Evita crear testimonios, bodas o imágenes de IA que aparenten ser trabajos del estudio.

En la portada móvil carga primero una imagen responsive con dimensiones explícitas. Para las galerías, genera tamaños apropiados y difiere las imágenes fuera de pantalla. Muestra un fotograma antes de cargar cada reproductor. El video guiado por scroll es opcional en escritorio si hay una toma adecuada. Proporciona portada estática para movimiento reducido. El acceso a servicios y contacto debe funcionar aunque el video falle.

## Flujo de trabajo en 11 fases

1. **Preparar el proyecto.** Localiza el brochure, los originales y la carpeta de Astro. Si ya existe un proyecto, conserva sus convenciones y su gestor de paquetes. Comprueba FFmpeg únicamente cuando haya metraje que procesar.
2. **Leer el brochure.** Revisa texto y composición página por página. Extrae la marca, fundadores, servicios, etapas, experiencias, condiciones y medios de contacto legibles. Pregunta solo por datos pendientes que afecten la entrega, como el destino del botón de consulta.
3. **Definir el recorrido de la pareja.** Organiza la navegación alrededor de tres decisiones: ver el trabajo, elegir la cobertura y consultar disponibilidad. Usa los nombres del folleto para que alguien que recibió el PDF por WhatsApp reconozca el mismo servicio.
4. **Elegir la portada.** Selecciona una fotografía real o una toma breve del estudio. Usa la fotografía cuando sea el mejor material disponible. Si el propietario entrega video y quiere una portada guiada por scroll, prepara esa variante como mejora para escritorio.
5. **Diseñar antes de animar.** Define el mapa de páginas, los textos visibles, el encuadre móvil y el orden de las secciones. Para la portada, elige una zona del fotograma donde el titular se lea sin cubrir rostros. Usa references/design-package.md como apoyo.
6. **Preparar la secuencia.** Si hay video, define inicio, cierre y posición del texto según la toma real. Si hay fotografía, compón directamente el diseño estático. Recurre a generación con IA solo por solicitud expresa y distingue cualquier pieza conceptual del portafolio documental.
7. **Optimizar recursos.** Conserva los originales fuera de la carpeta pública. Exporta versiones responsive de las fotos, un póster de portada y, cuando corresponda, un clip corto. Consulta references/ffmpeg-recipes.md para codificación y recortes.
8. **Implementar en Astro.** Genera las fichas y su comparador desde la misma colección de datos. Reutiliza componentes para tarjetas, galerías y consultas. Para una boda identificada, crea una ruta propia. Mantén accesibles el portafolio y el contacto desde la navegación, incluso con animaciones desactivadas.
9. **Probar la experiencia.** Ejecuta el build y abre su vista previa. Recorre en móvil y escritorio el camino desde una foto hasta una consulta. Comprueba precios, adelantos, contraste, teclado, carga sin video y preferencias de movimiento reducido. Si hay scroll cinematográfico, verifica avances, retrocesos y salida de la portada.
10. **Entregar o publicar.** Muestra una vista previa. Cuando el propietario pida publicación, publica en Cloudflare Workers con la CLI `cf`, siguiendo references/deploy.md: el sitio sigue 100 % estático, sin sesiones en KV ni Cloudflare Images. Verifica HTTPS, rutas internas y contacto en la URL final.
11. **Pulir con feedback.** Revisa primero si las parejas encuentran las películas, entienden la cobertura por etapas y llegan al contacto. Ajusta después encuadres, tipografía y movimiento. Ante fallos del video consulta references/scrub-pipeline.md y references/troubleshooting.md.

## Entrega y verificación

Implementa títulos y descripciones por página, navegación por teclado, foco visible y texto alternativo adecuado. Verifica el build de producción, precios y condiciones contra el PDF, enlaces, recortes en celular y funcionamiento del contacto. Entrega una vista previa y enumera recursos pendientes. La publicación, contratación de servicios y compra de dominios requieren una solicitud expresa del propietario.
