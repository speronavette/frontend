// Contenus italiens des pages /it. Les prix viennent de enTransfers.js (une seule source de prix,
// identique au serveur backend/src/config/transferPrices.js).
import { EN_DESTINATIONS } from './enTransfers';

const IT_CONTENT = {
  brussels: {
    slug: 'bruxelles',
    name: 'Bruxelles',
    travelTime: '50–60 min',
    areas: [
      'Grand-Place e centro storico',
      'Quartiere europeo (istituzioni UE)',
      'Stazione Bruxelles-Midi / Bruxelles-Sud',
      'Louise, Ixelles e Saint-Gilles',
      'Brussels Expo e Heysel'
    ],
    publicTransport: 'Una navetta collega l\'aeroporto alla stazione di Bruxelles-Midi, oppure puoi prendere un autobus fino alla stazione di Charleroi-Central e poi un treno. In entrambi i casi devi poi raggiungere il tuo hotel dalla stazione.',
    tip: 'Nei giorni feriali il traffico sulla tangenziale di Bruxelles (R0) può essere intenso nelle ore di punta. Il tuo autista sceglie il percorso migliore: il prezzo non cambia.',
    intro: 'Dall\'aeroporto di Charleroi direttamente al tuo hotel, appartamento o ufficio a Bruxelles: niente autobus fino a Bruxelles-Midi, niente metro con le valigie.',
    highlights: ['Qualsiasi indirizzo nei 19 comuni di Bruxelles', 'Grand-Place, quartiere europeo, stazione Bruxelles-Midi', 'Ideale per gli arrivi in tarda serata, quando gli autobus non passano più']
  },
  bruges: {
    slug: 'bruges',
    name: 'Bruges',
    travelTime: '1h30–1h45',
    areas: [
      'Markt e il Campanile (Belfort)',
      'Piazza Burg e i canali',
      'Zona della stazione di Bruges',
      'Hotel nel centro storico',
      'Zeebrugge e la costa su richiesta'
    ],
    publicTransport: 'Con i mezzi pubblici servono un autobus fino a Charleroi-Central, un treno fino a Bruxelles e poi un secondo treno per Bruges, spesso cambiando binario con le valigie.',
    tip: 'Alcune zone del centro storico di Bruges sono a traffico limitato. Il tuo autista ti lascia il più vicino possibile all\'ingresso dell\'hotel.',
    intro: 'Dall\'aereo direttamente al centro medievale di Bruges, senza cambi di treno a Bruxelles e senza trascinare le valigie sui ciottoli.',
    highlights: ['Arrivo al tuo hotel nel centro storico', 'Nessun cambio di treno a Bruxelles', 'Ideale per famiglie e gruppi fino a 8 persone']
  },
  ghent: {
    slug: 'gand',
    name: 'Gand',
    travelTime: '1h15',
    areas: [
      'Korenmarkt e Graslei',
      'Zona del castello Gravensteen',
      'Stazione Gent-Sint-Pieters',
      'Zona universitaria e Citadelpark',
      'Flanders Expo'
    ],
    publicTransport: 'Con i mezzi pubblici servono un autobus fino a Charleroi-Central e almeno un cambio di treno, spesso a Bruxelles, prima di arrivare a Gand.',
    tip: 'Il centro di Gand ha zone pedonali e un piano di circolazione particolare. Il tuo autista conosce gli accessi agli hotel del centro.',
    intro: 'Un transfer privato diretto dall\'aeroporto di Charleroi a Gand, a prezzo fisso per veicolo e non a persona.',
    highlights: ['Arrivo davanti alla tua porta a Gand', 'Prezzo fisso, qualunque sia il traffico', 'Ideale per famiglie e gruppi fino a 8 persone']
  },
  antwerp: {
    slug: 'anversa',
    name: 'Anversa',
    travelTime: '1h15–1h30',
    areas: [
      'Stazione Antwerpen-Centraal e quartiere dei diamanti',
      'Grote Markt e la Cattedrale',
      'Het Eilandje e il museo MAS',
      'Porto di Anversa e zone d\'affari',
      'Quartiere Zuid'
    ],
    publicTransport: 'Con i mezzi pubblici servono un autobus fino a Charleroi-Central e un treno con cambio, di solito a Bruxelles, prima di arrivare ad Anversa.',
    tip: 'Nelle ore di punta le tangenziali di Bruxelles e Anversa possono essere trafficate. Il tuo autista adatta il percorso: il prezzo è fissato in anticipo.',
    intro: 'Dall\'aeroporto di Charleroi ad Anversa senza cambiare autobus o treno: il tuo autista ti porta direttamente al tuo indirizzo.',
    highlights: ['Hotel, stazione centrale, porto e zone d\'affari', 'Prezzo fisso, qualunque sia il traffico', 'Ideale per famiglie e gruppi fino a 8 persone']
  },
  namur: {
    slug: 'namur',
    name: 'Namur',
    travelTime: '35 min',
    areas: [
      'Centro di Namur e la stazione',
      'La Cittadella di Namur',
      'Jambes e le rive della Mosa',
      'Dinant e la valle della Mosa su richiesta',
      'Hotel e case vacanza nelle Ardenne su richiesta'
    ],
    publicTransport: 'Con i mezzi pubblici servono un autobus fino a Charleroi-Central e poi un treno per Namur: facile da soli, meno con una famiglia e le valigie.',
    tip: 'Namur è la porta della valle della Mosa e delle Ardenne. Chiedici un preventivo se soggiorni più lontano, a Dinant, Durbuy o nelle Ardenne.',
    intro: 'Il modo più rapido per andare dall\'aeroporto di Charleroi a Namur e nella valle della Mosa, con un autista del posto che conosce la regione.',
    highlights: ['Centro di Namur, Cittadella e dintorni', 'Autisti del posto, con base vicino all\'aeroporto', 'Ideale per famiglie e gruppi fino a 8 persone']
  }
};

// Mêmes clés et prix que l'anglais, textes italiens
export const IT_DESTINATIONS = EN_DESTINATIONS.map((d) => ({
  key: d.key,
  distanceKm: d.distanceKm,
  small: d.small,
  large: d.large,
  ...IT_CONTENT[d.key]
}));

export const itPath = (d) => `/it/aeroporto-charleroi-${d.slug}`;

// "a Bruxelles", mais "ad Anversa" (devant une voyelle)
export const aCity = (name) => `${/^[aeiou]/i.test(name) ? 'ad' : 'a'} ${name}`;
