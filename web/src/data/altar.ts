// Fuente única de datos del sitio, tomada de BROCHURE ALTAR 2027 .pdf.
// Precios, entregables y condiciones viven SOLO aquí: fichas, comparador y
// formulario se generan desde este archivo. Si llega una edición nueva del
// brochure, actualiza este archivo y la tabla de SKILL-ALTAR.md en el mismo paso.
import { fotos, type Foto } from './fotos';

// ---------------------------------------------------------------------------
// Vista previa
// ---------------------------------------------------------------------------

// Con true, el sitio muestra avisos para el propietario sobre datos pendientes.
export const VISTA_PREVIA = false;

// Con false, la web pide a los buscadores no indexarla (meta robots noindex).
// Ponlo en true cuando el sitio tenga su dominio definitivo.
export const INDEXAR = false;

// Con false, la web no muestra ningún monto: los precios se dan por consulta.
// Los montos siguen guardados en este archivo; ponlo en true para volver a mostrarlos.
export const MOSTRAR_PRECIOS = false;

// ---------------------------------------------------------------------------
// Marca
// ---------------------------------------------------------------------------

export const marca = {
  nombre: 'ALTAR',
  posicionamiento: 'Editorial Wedding Photography & Cinema',
  servicio: 'Fotografía y cine de bodas',
  descripcion:
    'Fotografía y cinematografía de bodas con una mirada artística, documental y emocional. Historias reales contadas desde la sensibilidad, la belleza de lo espontáneo y una estética atemporal.',
  fundadores: 'Khalessy & Alexander',
  nosotros: [
    'Khalessy & Alexander, fundadores de ALTAR, fotógrafa y videógrafo apasionados por contar historias reales a través de recuerdos auténticos y emocionales.',
    'Hace más de tres años iniciamos este camino con la visión de documentar bodas alejándonos de lo convencional, capturando lo espontáneo y lo sincero.',
    'Hoy, junto a un equipo de fotógrafos y videógrafos que comparte nuestra misma esencia, seguimos creando recuerdos con un enfoque artístico, pero a la vez cercano, buscando que cada pareja se sienta libre y genuina en cada momento.',
  ],
  primerPaso: [
    'Cada historia de amor tiene su ritmo, sus miradas, sus silencios. Nuestro trabajo es capturar eso que no se repite y transformarlo en memorias vivas, elegantes y sinceras.',
    'No se trata solo de imágenes, sino de emociones que perduran.',
    'Queremos que al ver su video o sus fotos revivan ese día con la misma alegría, el mismo amor y el mismo corazón.',
  ],
  formaDeTrabajo: {
    titulo: 'Nos enfocamos en momentos, no en relojes',
    parrafos: [
      'Sabemos que cada boda es única y que cada momento merece ser vivido sin relojes ni apuros. Por eso no trabajamos por horas, sino por etapas.',
      'Dividimos la cobertura según las partes más importantes del día, desde los preparativos hasta la fiesta. Esto nos permite acompañarlos de manera más auténtica, sin presión de tiempo y con la libertad de estar realmente presentes en cada momento.',
      'Entre más etapas incluya la experiencia que elijan, mayor será la cobertura. Así, ustedes deciden cuánto quieren que contemos de su historia.',
    ],
  },
} as const;

// Lista de servicios de la portada del brochure.
export const servicios = [
  'Video de bodas',
  'Video Save the Date',
  'Video y fotografía de Engagement',
  'Fotografía de boda',
  'Fotografía de preboda',
  'Fotografía de parejas',
  'Fotografía y video de aniversarios',
  'Photobook',
] as const;

// ---------------------------------------------------------------------------
// Contacto
// ---------------------------------------------------------------------------

// El brochure no trae ningún canal de contacto. El propietario confirmó la
// cuenta de Instagram. El formulario usa el primer canal disponible en este
// orden: WhatsApp, correo, Instagram (copia el mensaje y abre el chat).
// whatsapp: número con código de país y sin signos, por ejemplo '51999999999'.
export const contacto: {
  whatsapp: string | null;
  correo: string | null;
  instagram: string | null;
} = {
  whatsapp: '51915141721', // +51 915 141 721, confirmado por el propietario
  correo: null,
  instagram: 'altarwedding',
};

export const urlInstagram = contacto.instagram ? `https://www.instagram.com/${contacto.instagram}/` : null;

// ---------------------------------------------------------------------------
// Películas publicadas en Instagram
// ---------------------------------------------------------------------------

// Nombres y lugares tal como los publicó la cuenta de ALTAR en cada post.
export interface Pelicula {
  tipo: string;
  pareja: string;
  lugar: string;
  // Post de Instagram. Obligatorio si la película no tiene video propio.
  url?: string;
  // Video propio servido desde web/public. Si existe, se reproduce en la página
  // en lugar de enlazar a Instagram. Mantener cada archivo por debajo de 25 MiB
  // (límite de Cloudflare por archivo).
  video?: {
    src: string;
    poster: string;
    duracion: string; // m:ss, se muestra en la portada
  };
}

export const peliculas: Pelicula[] = [
  {
    tipo: 'Save the Date',
    pareja: 'Maya & Josué',
    lugar: 'Lima',
    video: {
      src: '/videos/save-the-date-maya-josue.mp4',
      poster: '/videos/save-the-date-maya-josue.jpg',
      duracion: '1:38',
    },
  },
  {
    tipo: 'Save the Date',
    pareja: 'Lucero & José',
    lugar: 'Arequipa',
    url: 'https://www.instagram.com/p/DUrlExhiixi/',
    video: {
      src: '/videos/save-the-date-lucero-jose.mp4',
      poster: '/videos/save-the-date-lucero-jose.jpg',
      duracion: '1:49',
    },
  },
  {
    tipo: 'Save the Date',
    pareja: 'Estrella & Erick',
    lugar: 'Huancaya',
    video: {
      src: '/videos/save-the-date-estrella-erick.mp4',
      poster: '/videos/save-the-date-estrella-erick.jpg',
      duracion: '1:32',
    },
  },
  {
    tipo: 'Save the Date',
    pareja: 'Mayra & Richard',
    lugar: 'Lima',
    video: {
      src: '/videos/save-the-date-mayra-richard.mp4',
      poster: '/videos/save-the-date-mayra-richard.jpg',
      duracion: '1:35',
    },
  },
];

// ---------------------------------------------------------------------------
// Etapas de la boda
// ---------------------------------------------------------------------------

export interface Etapa {
  nombre: string;
  descripcion: string;
}

export const etapas: Etapa[] = [
  { nombre: 'Preparativos', descripcion: 'Preparación de los novios, detalles íntimos y emociones antes del gran momento.' },
  { nombre: 'First look', descripcion: 'Un encuentro lleno de emoción donde se ven por primera vez antes de la ceremonia.' },
  { nombre: 'First touch', descripcion: 'Un momento íntimo y emotivo, donde se toman de la mano sin verse.' },
  { nombre: 'Votos privados', descripcion: 'Un momento íntimo para decirse lo que no se dice frente a todos.' },
  { nombre: 'Ceremonia civil', descripcion: 'El acto legal que sella su compromiso ante la ley y sus testigos.' },
  { nombre: 'Ceremonia religiosa', descripcion: 'Donde el amor se consagra frente a su fe y las personas que más aman.' },
  { nombre: 'Retrato de esposos', descripcion: 'Luego de la ceremonia, un momento solo para ustedes y su historia.' },
  { nombre: 'Recepción', descripcion: 'El primer encuentro con sus invitados, brindis y abrazos inolvidables.' },
  { nombre: 'Instantes compartidos', descripcion: 'El encuentro con quienes acompañan su historia. Risas, abrazos, un dulce ritual y detalles que se viven juntos.' },
  { nombre: 'Fiesta', descripcion: 'La celebración viva, espontánea y auténtica. Baile, risas y energía.' },
];

// ---------------------------------------------------------------------------
// Experiencias de boda (video y fotografía)
// ---------------------------------------------------------------------------

export interface Experiencia {
  slug: string;
  nombre: string;
  lema: string;
  descripcion: string;
  cobertura: string;
  /** Etapas que cubre; 10 = toda la boda. Lo usa el configurador «Arma tu boda». */
  etapas: number;
  /** Si ya incluye tomas aéreas con dron. */
  incluyeDron: boolean;
  pelicula: string;
  trailer: string;
  fotos: number;
  galeria: string;
  reserva: number; // porcentaje
  precio: number; // soles
  extras: string[];
  foto: Foto;
}

export const experiencias: Experiencia[] = [
  {
    slug: 'primer-instante',
    nombre: 'Primer Instante',
    lema: 'Para parejas que valoran lo esencial',
    descripcion:
      'Ideal para quienes quieren capturar los momentos clave de su boda sin perder autenticidad. Pensado para ceremonias íntimas, bodas civiles o celebraciones más breves, donde cada instante cuenta.',
    cobertura: 'Eligen 4 etapas',
    etapas: 4,
    incluyeDron: false,
    pelicula: '40 minutos',
    trailer: '1 minuto',
    fotos: 400,
    galeria: '1 mes',
    reserva: 50,
    precio: 3500,
    extras: [],
    foto: fotos.iglesiaAltar,
  },
  {
    slug: 'nuestra-historia',
    nombre: 'Nuestra Historia',
    lema: 'Para parejas que buscan contar su historia',
    descripcion:
      'Pensado para quienes desean capturar lo esencial de su boda sin dejar de lado los detalles importantes. Un equilibrio entre lo íntimo y lo memorable, con la libertad de enfocarse en los momentos que más los representan.',
    cobertura: 'Eligen 6 etapas',
    etapas: 6,
    incluyeDron: false,
    pelicula: '50 minutos',
    trailer: '2 minutos',
    fotos: 600,
    galeria: '2 meses',
    reserva: 50,
    precio: 4500,
    extras: [],
    foto: fotos.noviaTorre,
  },
  {
    slug: 'la-historia-completa',
    nombre: 'La Historia Completa',
    lema: 'Para parejas que quieren revivirlo todo',
    descripcion:
      'Diseñado para quienes desean una cobertura total, sin omitir ningún detalle. Desde los preparativos hasta la última canción, cada etapa es parte del legado visual que recordarán por siempre. Una experiencia cinematográfica completa.',
    cobertura: 'Toda la boda',
    etapas: 10,
    incluyeDron: true,
    pelicula: '1 hora',
    trailer: '3 minutos',
    fotos: 900,
    galeria: '6 meses',
    reserva: 40,
    precio: 6000,
    // «Recuerdos por un año» se conserva tal cual: el brochure no detalla qué incluye.
    extras: ['10 fotos al día siguiente', 'Tomas aéreas', 'Recuerdos por un año'],
    foto: fotos.noviaLago,
  },
];

// ---------------------------------------------------------------------------
// Antes del sí
// ---------------------------------------------------------------------------

export interface Sesion {
  slug: string;
  nombre: string;
  formato: string;
  descripcion: string;
  incluye: string[];
  precio: number | null; // null = se cotiza según el proyecto
  fotos: Foto[];
  /** Fotos en formato de cine (16:9): fotogramas de video, se muestran sin recortar. */
  fotosCine?: boolean;
}

export const sesiones: Sesion[] = [
  {
    slug: 'engagement',
    nombre: 'Engagement',
    formato: 'Video y fotografía',
    descripcion:
      'Una pedida de mano en secreto: capturamos la sorpresa, la emoción y cada instante de ese momento especial.',
    incluye: [
      '70 fotos editadas y retocadas',
      'Video de hasta 2 minutos',
      'Asesoría de vestuario',
      'Galería digital',
      'Recomendaciones de escenarios',
      '2 horas de sesión',
    ],
    precio: 800,
    fotos: [fotos.engPedida, fotos.engAnillo, fotos.engPaseo],
  },
  {
    slug: 'preboda',
    nombre: 'Preboda',
    formato: 'Fotografía',
    descripcion:
      'Más que una sesión, la preboda es una pausa para conectar, reír y guardar recuerdos de esta etapa tan especial antes del «sí, acepto».',
    incluye: [
      '60 fotos editadas y retocadas',
      'Asesoría de vestuario',
      'Galería digital',
      'Recomendaciones de escenarios',
      '2 horas de sesión',
    ],
    precio: 600,
    fotos: [fotos.prebodaPlaya, fotos.prebodaTocador, fotos.prebodaAuto],
  },
  {
    slug: 'save-the-date',
    nombre: 'Save the Date',
    formato: 'Video',
    descripcion:
      'Más que un video, es un recuerdo cinematográfico: una pieza que captura la esencia de su amor y la emoción de lo que están a punto de vivir juntos.',
    incluye: [
      'Video Save the Date',
      'Tomas aéreas',
      'Asesoría de vestuario',
      'Galería digital',
      'Recomendaciones de escenarios',
      '2 horas de grabación',
    ],
    precio: 900,
    fotos: [fotos.stdTorre, fotos.stdCalle],
  },
  {
    slug: 'destino',
    nombre: 'Preboda & Save the Date Destino',
    formato: 'Foto y video',
    descripcion:
      'Una experiencia exclusiva para quienes desean llevar su historia a nuevos escenarios. Ya sea en la ciudad, en el campo o en cualquier destino especial para ustedes, capturamos su esencia en paisajes que suman emoción y significado a sus recuerdos.',
    incluye: [
      'Reuniones virtuales',
      'Scouting presencial',
      'Video destino',
      'Fotos digitales editadas',
      'Asesoría de vestuario',
      'Recomendaciones de destinos',
      'Tomas aéreas',
    ],
    precio: null,
    fotos: [fotos.huancayaCabana, fotos.huancayaVentana, fotos.huancayaAbrazo],
    fotosCine: true,
  },
];

// Servicios que el brochure nombra sin detallar: solo se mencionan.
export const otrosServicios = [
  'Fotografía de parejas',
  'Fotografía y video de aniversarios (bodas de algodón, plata y más)',
  'Photobook',
];

// ---------------------------------------------------------------------------
// Adicionales y condiciones («Detalles importantes» del brochure)
// ---------------------------------------------------------------------------

export const adicionales = [
  {
    id: 'etapa',
    nombre: 'Etapa adicional',
    detalle: 'Si desean capturar más momentos de su boda, pueden sumar etapas a su experiencia.',
    precio: 400,
    unidad: 'por etapa',
  },
  {
    id: 'dron',
    nombre: 'Drone',
    detalle: 'Para incorporar tomas aéreas a su historia cuando su experiencia no las incluye.',
    precio: 400,
    unidad: '',
  },
];

const precioAdicional = (id: string) => adicionales.find((a) => a.id === id)!.precio;

// ---------------------------------------------------------------------------
// Configurador «Arma tu boda»
// ---------------------------------------------------------------------------

export const configurador = {
  precioEtapaAdicional: precioAdicional('etapa'),
  precioDron: precioAdicional('dron'),
  // Si el paquete superior cuesta esta cantidad o menos que el paquete armado
  // con etapas adicionales, se recomienda el superior. Decisión de ALTAR.
  umbralSubirPaquete: 300,
  // «Ver más opciones»: la opción más económica solo se ofrece si obliga a dejar
  // fuera como mucho esta cantidad de etapas. Más que eso cambiaría demasiado su boda.
  maxEtapasAQuitar: 2,
};

// Extras que la pareja puede pedir al final. precio null = a cotizar.
// PENDIENTE: el brochure no da precio para estos tres; pedírselo a ALTAR.
export const extrasConfigurador: { id: string; nombre: string; detalle: string; precio: number | null }[] = [
  {
    id: 'segundo-fotografo',
    nombre: 'Segundo fotógrafo',
    detalle: 'Más ángulos y dos momentos a la vez, por ejemplo los preparativos de cada uno.',
    precio: null,
  },
  {
    id: 'videografo-adicional',
    nombre: 'Videógrafo adicional',
    detalle: 'Una segunda cámara de video para la ceremonia y la fiesta.',
    precio: null,
  },
  {
    id: 'photobook',
    nombre: 'Photobook',
    detalle: 'Sus fotos impresas en un libro.',
    precio: null,
  },
];

export const condiciones = [
  {
    titulo: 'Movilidad',
    texto:
      'Todos nuestros servicios están sujetos a un costo adicional por movilidad, que se calcula según la ubicación del evento. La sesión preboda incluida como obsequio no contempla cargos adicionales por movilidad dentro de Lima Metropolitana (no incluye playas ni zonas rurales).',
  },
  {
    titulo: 'Galería virtual',
    texto:
      'Cada boda cuenta con una galería privada en Pic-Time, donde podrán disfrutar y compartir sus recuerdos de una manera práctica y especial.',
  },
  {
    titulo: 'Preboda',
    texto: 'Es una sesión fotográfica de dos horas de duración.',
  },
  {
    titulo: 'Medios de pago',
    texto: 'Aceptamos diversos medios de pago.',
  },
];

// ---------------------------------------------------------------------------
// Proceso de trabajo
// ---------------------------------------------------------------------------

export const proceso = [
  { titulo: 'Conversemos', texto: 'Un primer encuentro para escuchar sus ideas y sueños, y resolver sus dudas.' },
  { titulo: 'Elijan su experiencia', texto: 'Les ayudamos a elegir la experiencia que mejor se adapte a su boda.' },
  { titulo: 'Preboda', texto: 'Creamos juntos una sesión previa que captura su esencia como pareja antes del gran día.' },
  { titulo: 'Reuniones virtuales', texto: 'Nos mantenemos en contacto para pulir cada detalle antes de la boda.' },
  { titulo: 'Cobertura de boda', texto: 'Estaremos presentes capturando cada instante con discreción y sensibilidad.' },
  { titulo: 'Edición & entrega', texto: 'Seleccionamos cuidadosamente lo mejor y lo convertimos en memorias que trascienden el tiempo.' },
];

// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------

/** 3500 -> "S/ 3 500" (espacio fino de miles, como en la tabla de la skill). */
export const soles = (monto: number) =>
  `S/ ${String(Math.round(monto)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}`;

/** Opciones del formulario de consulta, en el orden del sitio. */
export const opcionesConsulta = [
  ...experiencias.map((e) => ({
    valor: e.slug,
    etiqueta: MOSTRAR_PRECIOS ? `${e.nombre} · ${soles(e.precio)}` : e.nombre,
  })),
  ...sesiones.map((s) => ({
    valor: s.slug,
    etiqueta:
      MOSTRAR_PRECIOS && s.precio !== null ? `${s.nombre} · ${soles(s.precio)}` : s.nombre,
  })),
  { valor: 'otro', etiqueta: 'Otro servicio o aún no lo sé' },
];
