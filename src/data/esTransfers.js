// Contenidos en español de las páginas /es. Los precios vienen de enTransfers.js (única fuente de precios,
// idéntica al servidor backend/src/config/transferPrices.js).
import { EN_DESTINATIONS } from './enTransfers';

const ES_CONTENT = {
  brussels: {
    slug: 'bruselas',
    name: 'Bruselas',
    travelTime: '50–60 min',
    areas: [
      'Grand-Place y centro histórico',
      'Barrio europeo (instituciones de la UE)',
      'Estación Bruselas-Midi / Bruselas-Sur',
      'Louise, Ixelles y Saint-Gilles',
      'Brussels Expo y Heysel'
    ],
    publicTransport: 'Un autobús lanzadera une el aeropuerto con la estación de Bruselas-Midi, o puedes tomar un autobús hasta la estación de Charleroi-Central y luego un tren. En ambos casos, después tienes que llegar a tu hotel desde la estación.',
    tip: 'Entre semana, el tráfico en la circunvalación de Bruselas (R0) puede ser denso en horas punta. Tu conductor elige la mejor ruta: el precio no cambia.',
    intro: 'Del aeropuerto de Charleroi directamente a tu hotel, apartamento u oficina en Bruselas: sin autobús hasta Bruselas-Midi y sin metro con las maletas.',
    highlights: ['Cualquier dirección en los 19 municipios de Bruselas', 'Grand-Place, barrio europeo, estación Bruselas-Midi', 'Ideal para llegadas tarde por la noche, cuando ya no hay autobuses']
  },
  bruges: {
    slug: 'brujas',
    name: 'Brujas',
    travelTime: '1h30–1h45',
    areas: [
      'Markt y el Campanario (Belfort)',
      'Plaza Burg y los canales',
      'Zona de la estación de Brujas',
      'Hoteles del casco histórico',
      'Zeebrugge y la costa bajo petición'
    ],
    publicTransport: 'En transporte público necesitas un autobús hasta Charleroi-Central, un tren hasta Bruselas y luego un segundo tren a Brujas, a menudo cambiando de andén con las maletas.',
    tip: 'Algunas zonas del casco histórico de Brujas tienen el tráfico restringido. Tu conductor te deja lo más cerca posible de la entrada del hotel.',
    intro: 'Del avión directamente al centro medieval de Brujas, sin cambiar de tren en Bruselas y sin arrastrar las maletas por los adoquines.',
    highlights: ['Llegada a tu hotel en el casco histórico', 'Sin cambio de tren en Bruselas', 'Ideal para familias y grupos de hasta 8 personas']
  },
  ghent: {
    slug: 'gante',
    name: 'Gante',
    travelTime: '1h15',
    areas: [
      'Korenmarkt y Graslei',
      'Zona del castillo de Gravensteen',
      'Estación Gent-Sint-Pieters',
      'Zona universitaria y Citadelpark',
      'Flanders Expo'
    ],
    publicTransport: 'En transporte público necesitas un autobús hasta Charleroi-Central y al menos un cambio de tren, a menudo en Bruselas, antes de llegar a Gante.',
    tip: 'El centro de Gante tiene zonas peatonales y un plan de circulación particular. Tu conductor conoce los accesos a los hoteles del centro.',
    intro: 'Un traslado privado directo del aeropuerto de Charleroi a Gante, con precio fijo por vehículo y no por persona.',
    highlights: ['Llegada hasta tu puerta en Gante', 'Precio fijo, haya el tráfico que haya', 'Ideal para familias y grupos de hasta 8 personas']
  },
  antwerp: {
    slug: 'amberes',
    name: 'Amberes',
    travelTime: '1h15–1h30',
    areas: [
      'Estación Antwerpen-Centraal y barrio de los diamantes',
      'Grote Markt y la Catedral',
      'Het Eilandje y el museo MAS',
      'Puerto de Amberes y zonas de negocios',
      'Barrio Zuid'
    ],
    publicTransport: 'En transporte público necesitas un autobús hasta Charleroi-Central y un tren con transbordo, normalmente en Bruselas, antes de llegar a Amberes.',
    tip: 'En horas punta, las circunvalaciones de Bruselas y Amberes pueden estar congestionadas. Tu conductor adapta la ruta: el precio se fija de antemano.',
    intro: 'Del aeropuerto de Charleroi a Amberes sin cambiar de autobús ni de tren: tu conductor te lleva directamente a tu dirección.',
    highlights: ['Hoteles, estación central, puerto y zonas de negocios', 'Precio fijo, haya el tráfico que haya', 'Ideal para familias y grupos de hasta 8 personas']
  },
  namur: {
    slug: 'namur',
    name: 'Namur',
    travelTime: '35 min',
    areas: [
      'Centro de Namur y la estación',
      'La Ciudadela de Namur',
      'Jambes y las orillas del Mosa',
      'Dinant y el valle del Mosa bajo petición',
      'Hoteles y casas rurales en las Ardenas bajo petición'
    ],
    publicTransport: 'En transporte público necesitas un autobús hasta Charleroi-Central y luego un tren a Namur: fácil si viajas solo, menos con familia y maletas.',
    tip: 'Namur es la puerta del valle del Mosa y de las Ardenas. Pídenos presupuesto si te alojas más lejos, en Dinant, Durbuy o en las Ardenas.',
    intro: 'La forma más rápida de ir del aeropuerto de Charleroi a Namur y al valle del Mosa, con un conductor local que conoce la región.',
    highlights: ['Centro de Namur, Ciudadela y alrededores', 'Conductores locales, con base cerca del aeropuerto', 'Ideal para familias y grupos de hasta 8 personas']
  }
};

// Mismas claves y precios que el inglés, textos en español
export const ES_DESTINATIONS = EN_DESTINATIONS.map((d) => ({
  key: d.key,
  distanceKm: d.distanceKm,
  small: d.small,
  large: d.large,
  ...ES_CONTENT[d.key]
}));

export const esPath = (d) => `/es/aeropuerto-charleroi-${d.slug}`;
