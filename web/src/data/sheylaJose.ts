// Boda de Sheyla & José: 40 fotos elegidas de su galería de Pic-Time (tamaño web).
// A diferencia de las fotos del brochure, esta historia sí lleva nombres: es su boda.
import type { ImageMetadata } from 'astro';
import type { Foto } from './fotos';

const archivos = import.meta.glob<{ default: ImageMetadata }>('../assets/fotos/sheyla-jose/*.jpg', { eager: true });

const foto = (nombre: string, alt: string): Foto => {
  const m = archivos[`../assets/fotos/sheyla-jose/sheyla-jose-${nombre}.jpg`];
  if (!m) throw new Error(`Falta la foto sheyla-jose-${nombre}.jpg`);
  return { src: m.default, alt };
};

export interface Capitulo {
  id: string;
  titulo: string;
  /** Texto corto de la página crema del pliego. */
  texto: string;
  /** Índices dentro de `fotos`: la foto grande del pliego y la pequeña de la página crema. */
  portada: number;
  detalle: number;
  fotos: Foto[];
}

export const sheylaJose: Capitulo[] = [
  {
    id: 'prewedding',
    titulo: 'Prewedding',
    texto: 'Una tarde de feria antes del gran día: carruseles, juegos y un helado compartido. Así empezó todo.',
    portada: 4,
    detalle: 7,
    fotos: [
      foto('prewedding-01', 'Sheyla y José juegan en un puesto de feria'),
      foto('prewedding-02', 'Sheyla y José frente a un carrusel'),
      foto('prewedding-03', 'Sheyla y José ríen junto a un dinosaurio de feria'),
      foto('prewedding-04', 'Sheyla y José abrazados bajo un árbol con cara'),
      foto('prewedding-05', 'Sheyla y José se besan frente al carrusel'),
      foto('prewedding-06', 'José carga a Sheyla en la espalda frente al carrusel'),
      foto('prewedding-07', 'José levanta a Sheyla en brazos frente a un juego mecánico'),
      foto('prewedding-08', 'Sheyla y José se toman una foto con helado'),
    ],
  },
  {
    id: 'previos',
    titulo: 'Previos',
    texto: 'Las horas antes del sí. El vestido esperando, el ramo listo, los nervios y las manos que ayudan a terminar de vestirse.',
    portada: 2,
    detalle: 3,
    fotos: [
      foto('previos-01', 'El vestido de novia colgado en la escalera'),
      foto('previos-02', 'Retrato en blanco y negro de Sheyla junto a una celosía'),
      foto('previos-03', 'Sheyla sostiene su ramo de flores frente al rostro'),
      foto('previos-04', 'El ramo de la novia junto a la invitación'),
      foto('previos-05', 'Sheyla reflejada en un espejo de mano'),
      foto('previos-06', 'Sheyla junto a una ventana de piedra, en blanco y negro'),
      foto('previos-07', 'Unas manos abrochan el saco del novio'),
      foto('previos-08', 'Sheyla comparte un momento con un familiar antes de la ceremonia'),
    ],
  },
  {
    id: 'religioso',
    titulo: 'Religioso',
    texto: 'Un jardín, un altar entre flores y su gente alrededor. Él la espera sonriendo; ella llega bajo los árboles.',
    portada: 6,
    detalle: 0,
    fotos: [
      foto('religioso-01', 'El altar de la ceremonia en el jardín, entre flores'),
      foto('religioso-02', 'José sonríe mientras espera en el altar'),
      foto('religioso-03', 'Sheyla avanza por el pasillo bajo un árbol'),
      foto('religioso-04', 'El perro de la pareja, vestido para la ceremonia'),
      foto('religioso-05', 'Sheyla mira a José durante la ceremonia'),
      foto('religioso-06', 'Sheyla y José durante la ceremonia, en blanco y negro'),
      foto('religioso-07', 'José inclina a Sheyla para besarla en el pasillo'),
      foto('religioso-08', 'Los recién casados celebran, en blanco y negro'),
    ],
  },
  {
    id: 'retrato',
    titulo: 'Retrato de esposos',
    texto: 'Solo ellos dos. Piedra, encaje y un velo que el viento no dejó quieto.',
    portada: 3,
    detalle: 0,
    fotos: [
      foto('retrato-01', 'Los esposos junto a una torre de piedra, con la cola del vestido sobre el pasto'),
      foto('retrato-02', 'Sheyla en una escalinata de piedra con su velo largo'),
      foto('retrato-03', 'Retrato de Sheyla con velo de encaje'),
      foto('retrato-04', 'Sheyla sonríe detrás de su velo'),
      foto('retrato-05', 'José lleva a Sheyla de la mano por el jardín mientras el velo vuela'),
      foto('retrato-06', 'Sheyla y José frente con frente bajo el velo'),
      foto('retrato-07', 'Sheyla y José abrazados, en blanco y negro'),
      foto('retrato-08', 'Los esposos sentados en un sofá con el ramo'),
    ],
  },
  {
    id: 'fiesta',
    titulo: 'Recepción y fiesta',
    texto: 'Mesas llenas de color, un árbol encendido y una pista que no se vació hasta la última canción.',
    portada: 5,
    detalle: 0,
    fotos: [
      foto('fiesta-01', 'Centro de mesa con flores de colores'),
      foto('fiesta-02', 'La mesa de la recepción con un camino de colores'),
      foto('fiesta-03', 'Los esposos bajo un árbol iluminado de noche'),
      foto('fiesta-04', 'Sheyla ríe con sus amigas, en blanco y negro'),
      foto('fiesta-05', 'Sheyla baila con un familiar en la recepción'),
      foto('fiesta-06', 'Sheyla baila en la pista bajo las luces'),
      foto('fiesta-07', 'Sheyla baila en la fiesta, en blanco y negro'),
      foto('fiesta-08', 'Sheyla baila en la hora loca'),
    ],
  },
];

// Pliego de apertura: la foto grande, la pequeña y el fondo en blanco y negro.
const buscar = (id: string, n: number) => sheylaJose.find((c) => c.id === id)!.fotos[n];
export const aperturaSheylaJose = {
  grande: buscar('retrato', 5),
  detalle: buscar('fiesta', 2),
  fondo: buscar('retrato', 2),
};
