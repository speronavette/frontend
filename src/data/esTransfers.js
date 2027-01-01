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
    publicTransport: "Un autobús directo de Flibco llega a Brujas en unas 2h20. En tren necesitas el autobús A1 hasta Charleroi-Central, un tren a Bruselas y luego un segundo tren a Brujas.",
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
    publicTransport: "Un autobús directo de Flibco llega a Gante en unas 1h40 y para cerca de la estación Gent-Sint-Pieters, fuera del casco histórico. En tren necesitas el autobús A1 hasta Charleroi-Central y al menos un transbordo, a menudo en Bruselas.",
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
    publicTransport: "Flibco anuncia un autobús directo a Amberes (unas 1h45): comprueba que circule en tu fecha. En tren necesitas el autobús A1 hasta Charleroi-Central y un transbordo, normalmente en Bruselas.",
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
      'Profondeville y el valle del Mosa',
      'Hoteles y casas rurales en las Ardenas bajo petición'
    ],
    publicTransport: 'En transporte público necesitas un autobús hasta Charleroi-Central y luego un tren a Namur: fácil si viajas solo, menos con familia y maletas.',
    tip: 'Namur es la puerta del valle del Mosa y de las Ardenas. ¿Te alojas más lejos? También tenemos precios fijos a Dinant y Durbuy.',
    intro: 'La forma más rápida de ir del aeropuerto de Charleroi a Namur y al valle del Mosa, con un conductor local que conoce la región.',
    highlights: ['Centro de Namur, Ciudadela y alrededores', 'Conductores locales, con base cerca del aeropuerto', 'Ideal para familias y grupos de hasta 8 personas']
  },
  pairidaiza: {
    slug: "pairi-daiza",
    name: "Pairi Daiza",
    travelTime: "35–40 min",
    areas: ["Entrada del parque Pairi Daiza", "Lodges y hoteles dentro del parque", "Hoteles en Brugelette, Ath y Mons", "Casas rurales en el campo de Henao"],
    publicTransport: "En transporte público necesitas un autobús hasta Charleroi-Central, luego trenes con al menos un transbordo hasta la estación de Cambron-Casteau y después ir a pie hasta la entrada: largo con niños y maletas.",
    tip: "¿Te alojas en uno de los lodges del parque? Tu conductor te deja en la entrada principal, el punto más cercano a la recepción.",
    intro: "Del aeropuerto de Charleroi directamente a Pairi Daiza, uno de los parques de animales favoritos de Europa, sin transbordos con niños y equipaje.",
    highlights: ["Llegada a la entrada del parque o a tu hotel", "Ideal para familias con niños", "Precio fijo por vehículo, hasta 8 pasajeros"]
  },
  dinant: {
    slug: "dinant",
    name: "Dinant",
    travelTime: "50 min",
    areas: ["Centro de Dinant y la Colegiata", "La Ciudadela y la orilla del Mosa", "Anseremme y el valle del Lesse (kayak)", "Hoteles y casas rurales en los alrededores de Dinant"],
    publicTransport: "En transporte público necesitas un autobús hasta Charleroi-Central, un tren a Namur y un segundo tren a Dinant, y luego ir a pie o en taxi hasta tu alojamiento.",
    tip: "Dinant es una buena base para visitar las grutas de Han-sur-Lesse y el valle del Lesse. Tu conductor también puede dejarte directamente en una casa rural fuera de la ciudad.",
    intro: "Del aeropuerto de Charleroi a Dinant y el valle del Mosa en menos de una hora, puerta a puerta, sin transbordo en Namur.",
    highlights: ["Hoteles, casas de huéspedes y casas rurales", "Puerta del valle del Mosa y de las Ardenas", "Ideal para familias y grupos de hasta 8 personas"]
  },
  waterloo: {
    slug: "waterloo",
    name: "Waterloo",
    travelTime: "30–35 min",
    areas: ["Centro de Waterloo", "La Colina del León y el Memorial 1815", "Braine-l'Alleud", "Lasne, Genval y el lago"],
    publicTransport: "En transporte público necesitas un autobús hasta Charleroi-Central y un tren con transbordo, normalmente en Bruselas o en Braine-l'Alleud, antes de llegar a Waterloo.",
    tip: "¿Vas a visitar el campo de batalla? El Memorial 1815 y la Colina del León están a pocos minutos del centro: tu conductor puede dejarte en el hotel o directamente allí.",
    intro: "El más corto de nuestros traslados: del aeropuerto de Charleroi a Waterloo y su famoso campo de batalla en una media hora.",
    highlights: ["Hoteles, viviendas y oficinas en Waterloo", "Campo de batalla, Colina del León y Memorial 1815", "Ideal para familias y grupos de hasta 8 personas"]
  },
  lln: {
    slug: "louvain-la-neuve",
    name: "Louvain-la-Neuve",
    travelTime: "35–40 min",
    areas: ["Campus de la UCLouvain y residencias de estudiantes", "Centro y estación de Louvain-la-Neuve", "Ottignies y su estación", "Wavre y Walibi Belgium"],
    publicTransport: "En transporte público necesitas un autobús hasta Charleroi-Central y un tren con transbordo en Ottignies: agotador con el equipaje de todo un semestre.",
    tip: "¿Empiezas un semestre en la UCLouvain? Tu conductor te lleva directamente a tu residencia o a tu kot, con todas tus maletas.",
    intro: "Del aeropuerto de Charleroi a Louvain-la-Neuve y al campus de la UCLouvain en unos 40 minutos: ideal para estudiantes Erasmus e internacionales.",
    highlights: ["Residencias de estudiantes, kots y hoteles", "Campus de la UCLouvain y estación de Ottignies", "Espacio para maletas grandes a principio de curso"]
  },
  durbuy: {
    slug: "durbuy",
    name: "Durbuy",
    travelTime: "1h15",
    areas: ["Casco antiguo de Durbuy", "Barvaux-sur-Ourthe", "Casas rurales en el valle del Ourthe", "Cabañas y chalets en las Ardenas cercanas"],
    publicTransport: "Durbuy no tiene estación: en transporte público necesitas un autobús hasta Charleroi-Central, trenes vía Namur hasta Barvaux y luego un autobús local o un taxi.",
    tip: "¿Has alquilado una casa rural en las Ardenas? Danos la dirección exacta: tu conductor te lleva hasta la puerta, incluso por caminos rurales.",
    intro: "Del aeropuerto de Charleroi a Durbuy, «la ciudad más pequeña del mundo», y a las casas rurales de las Ardenas de alrededor, sin alquilar coche.",
    highlights: ["Hoteles, cabañas y casas rurales", "Durbuy no tiene estación: te llevamos hasta la puerta", "Ideal para familias y grupos de hasta 8 personas"]
  },
  leuven: {
    slug: "lovaina",
    name: "Lovaina",
    travelTime: "1h",
    areas: ["Grote Markt y el Ayuntamiento", "Campus de la KU Leuven y residencias de estudiantes", "Estación de Lovaina", "Heverlee, campus Arenberg y hospital Gasthuisberg"],
    publicTransport: "En transporte público necesitas un autobús hasta Charleroi-Central y un tren con transbordo en Bruselas antes de llegar a Lovaina.",
    tip: "El centro histórico de Lovaina tiene una zona de acceso restringido. Tu conductor conoce los accesos y te deja lo más cerca posible de tu residencia u hotel.",
    intro: "Del aeropuerto de Charleroi a Lovaina y la KU Leuven en una hora: para estudiantes internacionales, investigadores y visitantes.",
    highlights: ["Residencias de estudiantes, hoteles y apartamentos", "Campus de la KU Leuven y Gasthuisberg", "Espacio para maletas grandes a principio de curso"]
  },
  liege: {
    slug: "lieja",
    name: "Lieja",
    travelTime: "1h15",
    areas: ["Estación de Lieja-Guillemins y el centro", "Le Carré y el barrio de Outremeuse", "Seraing, Herstal y Ans", "Viviendas y hoteles en toda la zona de Lieja"],
    publicTransport: "En transporte público necesitas un autobús hasta Charleroi-Central, un tren a Namur y un segundo tren a Lieja-Guillemins, y luego transporte local hasta tu dirección.",
    tip: "¿Vienes a ver a tu familia en la zona de Lieja? Danos la dirección completa: tu conductor te lleva hasta la puerta, en Lieja o en los municipios de alrededor.",
    intro: "Del aeropuerto de Charleroi a Lieja y alrededores en una hora y cuarto, puerta a puerta, con precio fijo por vehículo.",
    highlights: ["Cualquier dirección en Lieja y alrededores", "Ideal para visitar a la familia con equipaje", "Precio fijo, sea cual sea el tráfico en la E42"]
  },
  spa: {
    slug: "spa-francorchamps",
    name: "Spa-Francorchamps",
    travelTime: "1h30–1h45",
    areas: ["Circuito de Spa-Francorchamps", "Centro de Spa y las termas", "Stavelot y Malmedy", "Campings, hoteles y casas rurales alrededor del circuito"],
    publicTransport: "En transporte público necesitas un autobús hasta Charleroi-Central y varios trenes vía Namur y Lieja hasta Spa, y los fines de semana de carreras no hay una forma sencilla de llegar al circuito.",
    tip: "Los fines de semana de carreras (Gran Premio de Bélgica de Fórmula 1, 24 Horas de Spa) el tráfico alrededor del circuito está restringido. Reserva con antelación: tu conductor te deja lo más cerca posible.",
    intro: "Del aeropuerto de Charleroi a Spa-Francorchamps para el Gran Premio, las 24 Horas o una estancia en Spa: tu grupo viaja junto, puerta a puerta.",
    highlights: ["Fines de semana de carreras: F1, 24 Horas de Spa, WEC", "Spa, Stavelot, Malmedy y alrededores", "Ideal para grupos de aficionados de hasta 8 personas"]
  },
  luxembourg: {
    slug: "luxemburgo",
    name: "Luxemburgo",
    travelTime: "2h30",
    areas: ["Centro de Luxemburgo (Ville-Haute)", "Kirchberg y las instituciones europeas", "Barrio de la estación de Luxemburgo", "Hoteles y viviendas alrededor de la ciudad de Luxemburgo"],
    publicTransport: "Un autobús directo de Flibco llega al P+R Bouillon, en Luxemburgo, en unas 2h30. En tren necesitas el autobús A1 hasta Charleroi-Central, un tren a Namur y luego un largo trayecto hasta Luxemburgo.",
    tip: "Los vuelos a Charleroi suelen ser mucho más baratos que a Luxemburgo. Con un precio fijo por vehículo, el traslado se comparte fácilmente en familia o entre compañeros.",
    intro: "Del aeropuerto de Charleroi a la ciudad de Luxemburgo en unas dos horas y media, puerta a puerta, con precio fijo por todo el vehículo.",
    highlights: ["Ciudad de Luxemburgo, Kirchberg y barrio de la estación", "Precio fijo por vehículo, no por persona", "Ideal para familias y grupos de hasta 8 personas"]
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
