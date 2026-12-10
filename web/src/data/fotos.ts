// Fotografías reales de ALTAR, extraídas del brochure 2027.
// Los originales sin tocar están en ../originales/brochure (fuera del sitio).
// Regla de la skill: no atribuir nombres, lugares ni fechas a estas imágenes.
import type { ImageMetadata } from 'astro';

import noviaVentanal from '../assets/fotos/novia-ventanal.jpg';
import tulipanes from '../assets/fotos/tulipanes.jpg';
import parejaIntimidad from '../assets/fotos/pareja-intimidad.png';
import noviaVeloCampo from '../assets/fotos/novia-velo-campo.jpg';
import vestidoSillon from '../assets/fotos/vestido-sillon.jpg';
import besoJardin from '../assets/fotos/beso-jardin.jpg';
import ceremoniaJardin from '../assets/fotos/ceremonia-jardin.jpg';
import besoInvitados from '../assets/fotos/beso-invitados.jpg';
import detallesInvitacion from '../assets/fotos/detalles-invitacion.jpg';
import novioRetrato from '../assets/fotos/novio-retrato.jpg';
import iglesiaAltar from '../assets/fotos/iglesia-altar.jpg';
import ramoFlores from '../assets/fotos/ramo-flores.jpg';
import esposTorre from '../assets/fotos/esposos-torre.jpg';
import noviaTorre from '../assets/fotos/novia-torre.jpg';
import noviaSofa from '../assets/fotos/novia-sofa.jpg';
import detallesRamo from '../assets/fotos/detalles-ramo.jpg';
import esposCipreses from '../assets/fotos/esposos-cipreses.jpg';
import iglesiaPasillo from '../assets/fotos/iglesia-pasillo.jpg';
import noviaLago from '../assets/fotos/novia-lago.jpg';
import montanaPareja from '../assets/fotos/montana-pareja.jpg';
import engAbrazo from '../assets/fotos/engagement-abrazo.jpg';
import engEncuentro from '../assets/fotos/engagement-encuentro.jpg';
import engPedida from '../assets/fotos/engagement-pedida.jpg';
import engPaseo from '../assets/fotos/engagement-paseo.jpg';
import prebodaCalle from '../assets/fotos/preboda-calle.jpg';
import prebodaTocador from '../assets/fotos/preboda-tocador.jpg';
import prebodaPlaya from '../assets/fotos/preboda-playa.jpg';
import prebodaAuto from '../assets/fotos/preboda-auto.jpg';
import stdCalle from '../assets/fotos/std-fotograma-calle.png';
import stdTorre from '../assets/fotos/std-fotograma-torre.png';
import stdMuro from '../assets/fotos/std-fotograma-muro.png';
import stdVolcan from '../assets/fotos/std-fotograma-volcan.png';
import destinoVolcan from '../assets/fotos/destino-volcan.jpg';
import destinoBosque from '../assets/fotos/destino-bosque.jpg';
import destinoCallejon from '../assets/fotos/destino-callejon.jpg';
import destinoEscalinata from '../assets/fotos/destino-escalinata.jpg';
import destinoCabana from '../assets/fotos/destino-cabana.jpg';
// Fotogramas de los Save the Date en video (1920 × 1080): Huancaya y el anillo de una pedida.
import huancayaCabana from '../assets/fotos/destino-huancaya-cabana.jpg';
import huancayaVentana from '../assets/fotos/destino-huancaya-ventana.jpg';
import huancayaAbrazo from '../assets/fotos/destino-huancaya-abrazo.jpg';
import engAnillo from '../assets/fotos/engagement-anillo-compromiso.jpg';
// Mosaico de 32 parejas de la galería (generado con originales/mosaico.py).
import mosaicoParejas from '../assets/fotos/mosaico-parejas.jpg';

export interface Foto {
  src: ImageMetadata;
  alt: string;
}

const f = (src: ImageMetadata, alt: string): Foto => ({ src, alt });

export const fotos = {
  noviaVentanal: f(noviaVentanal, 'Novia de espaldas frente a un ventanal, con el velo extendido sobre el suelo, en blanco y negro'),
  tulipanes: f(tulipanes, 'Tulipanes blancos en primer plano, en blanco y negro'),
  parejaIntimidad: f(parejaIntimidad, 'Pareja sentada frente a frente, mirándose de cerca bajo una luz cálida'),
  noviaVeloCampo: f(noviaVeloCampo, 'Novia de espaldas con un velo larguísimo extendido sobre el césped; el novio la espera al otro lado del jardín'),
  vestidoSillon: f(vestidoSillon, 'Vestido de novia sobre una silla, en una habitación con cuadros y flores'),
  besoJardin: f(besoJardin, 'Novios besándose entre burbujas en un jardín, ella inclinada hacia atrás con el ramo en la mano y los invitados alrededor'),
  ceremoniaJardin: f(ceremoniaJardin, 'Novios caminando entre los invitados en una ceremonia al aire libre'),
  besoInvitados: f(besoInvitados, 'Novios besándose rodeados de invitados en un jardín'),
  detallesInvitacion: f(detallesInvitacion, 'Invitación, anillos y zapatos dispuestos sobre un fondo oscuro'),
  novioRetrato: f(novioRetrato, 'Retrato del novio con saco claro, apoyado en una consola antigua'),
  iglesiaAltar: f(iglesiaAltar, 'Novios en el pasillo de una iglesia con alfombra roja, frente al altar'),
  ramoFlores: f(ramoFlores, 'Ramo de flores de colores junto a la invitación y los zapatos de la novia, sobre una piedra'),
  esposTorre: f(esposTorre, 'Esposos abrazados junto a una torre de piedra en un jardín'),
  noviaTorre: f(noviaTorre, 'Novia con el ramo y el velo extendido sobre el césped, junto a una torre de piedra'),
  noviaSofa: f(noviaSofa, 'Novia sentada en un sofá, iluminada por la luz de una ventana'),
  detallesRamo: f(detallesRamo, 'Ramo de flores y zapatos en el suelo, con luz lateral'),
  esposCipreses: f(esposCipreses, 'Esposos tomados del brazo entre cipreses, él con saco blanco'),
  iglesiaPasillo: f(iglesiaPasillo, 'Esposos de la mano recorriendo el pasillo de la iglesia'),
  noviaLago: f(noviaLago, 'Novia de pie sobre un muelle de piedra en un lago rodeado de montañas'),
  montanaPareja: f(montanaPareja, 'Pareja sentada en la hierba de un valle entre montañas, junto a un animal que pasta'),
  engAbrazo: f(engAbrazo, 'Pareja abrazada en un camino de grava entre cipreses'),
  engEncuentro: f(engEncuentro, 'Pareja caminando el uno hacia el otro por un camino entre cipreses'),
  engPedida: f(engPedida, 'Él, arrodillado frente a ella en un camino entre cipreses, en el momento de la pedida'),
  engPaseo: f(engPaseo, 'Pareja tomada de la mano y riendo en un camino entre cipreses'),
  prebodaCalle: f(prebodaCalle, 'Pareja abrazada en una calle con portales de piedra, a contraluz'),
  prebodaTocador: f(prebodaTocador, 'Pareja frente a un tocador antiguo, en una habitación con vigas de madera'),
  prebodaPlaya: f(prebodaPlaya, 'Pareja abrazada en la orilla de la playa, junto a las rocas'),
  prebodaAuto: f(prebodaAuto, 'Pareja junto a un auto clásico descapotable, en una calle de fachadas de colores'),
  stdCalle: f(stdCalle, 'Fotograma panorámico: la pareja al fondo de una calle de muros de piedra'),
  stdTorre: f(stdTorre, 'Fotograma panorámico: campanario blanco con la ciudad y las montañas al fondo'),
  stdMuro: f(stdMuro, 'Fotograma panorámico: callejón de muros claros con macetas de flores rojas'),
  stdVolcan: f(stdVolcan, 'Fotograma panorámico: volcán sobre una llanura dorada'),
  destinoVolcan: f(destinoVolcan, 'Pareja de pie en un campo de hierba dorada, con un volcán al fondo'),
  destinoBosque: f(destinoBosque, 'Pequeña cabaña iluminada en medio de un bosque'),
  destinoCallejon: f(destinoCallejon, 'Pareja en un callejón de muros blancos con faroles y macetas'),
  destinoEscalinata: f(destinoEscalinata, 'Pareja sentada en una escalinata de piedra junto a una reja'),
  destinoCabana: f(destinoCabana, 'Cabaña con la luz encendida en medio de un bosque frondoso'),
  huancayaCabana: f(huancayaCabana, 'Pareja sentada frente a una cabaña de madera en medio de un bosque, tomados de las manos'),
  huancayaVentana: f(huancayaVentana, 'Pareja sentada en un tronco del bosque, vista a través de la ventana de una cabaña; él le ofrece una flor'),
  huancayaAbrazo: f(huancayaAbrazo, 'Pareja abrazada frente con frente junto a un árbol, en un bosque con una cabaña al fondo'),
  engAnillo: f(engAnillo, 'Primer plano de una mano con el anillo de compromiso'),
  mosaicoParejas: f(mosaicoParejas, 'Mosaico de pequeñas fotos de muchas parejas distintas fotografiadas por ALTAR'),
} satisfies Record<string, Foto>;

// Agrupación según la página del brochure donde aparece cada foto.
export const galeriaBodas: Foto[] = [
  fotos.noviaVentanal,
  fotos.iglesiaAltar,
  fotos.besoJardin,
  fotos.detallesInvitacion,
  fotos.esposCipreses,
  fotos.noviaSofa,
  fotos.ceremoniaJardin,
  fotos.noviaTorre,
  fotos.novioRetrato,
  fotos.ramoFlores,
  fotos.iglesiaPasillo,
  fotos.vestidoSillon,
  fotos.besoInvitados,
  fotos.esposTorre,
  fotos.detallesRamo,
  fotos.noviaLago,
  fotos.noviaVeloCampo,
];

export const fotogramas: Foto[] = [fotos.stdTorre, fotos.stdCalle, fotos.stdMuro, fotos.stdVolcan];
