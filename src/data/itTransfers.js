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
    publicTransport: "Un autobus diretto Flibco arriva a Bruges in circa 2h20. In treno servono l'autobus A1 fino a Charleroi-Central, un treno per Bruxelles e poi un secondo treno per Bruges.",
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
    publicTransport: "Un autobus diretto Flibco arriva a Gand in circa 1h40 e si ferma vicino alla stazione Gent-Sint-Pieters, fuori dal centro storico. In treno servono l'autobus A1 fino a Charleroi-Central e almeno un cambio, spesso a Bruxelles.",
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
    publicTransport: "Flibco propone un autobus diretto per Anversa (circa 1h45): verifica che circoli nella tua data. In treno servono l'autobus A1 fino a Charleroi-Central e un cambio, di solito a Bruxelles.",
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
      'Profondeville e la valle della Mosa',
      'Hotel e case vacanza nelle Ardenne su richiesta'
    ],
    publicTransport: 'Con i mezzi pubblici servono un autobus fino a Charleroi-Central e poi un treno per Namur: facile da soli, meno con una famiglia e le valigie.',
    tip: 'Namur è la porta della valle della Mosa e delle Ardenne. Soggiorni più lontano? Abbiamo prezzi fissi anche per Dinant e Durbuy.',
    intro: 'Il modo più rapido per andare dall\'aeroporto di Charleroi a Namur e nella valle della Mosa, con un autista del posto che conosce la regione.',
    highlights: ['Centro di Namur, Cittadella e dintorni', 'Autisti del posto, con base vicino all\'aeroporto', 'Ideale per famiglie e gruppi fino a 8 persone']
  },
  pairidaiza: {
    slug: "pairi-daiza",
    name: "Pairi Daiza",
    travelTime: "35–40 min",
    areas: ["Ingresso del parco Pairi Daiza", "Lodge e hotel all'interno del parco", "Hotel a Brugelette, Ath e Mons", "Case vacanza nella campagna dell'Hainaut"],
    publicTransport: "Con i mezzi pubblici servono un autobus fino a Charleroi-Central, poi treni con almeno un cambio fino alla stazione di Cambron-Casteau e infine un tratto a piedi fino all'ingresso: lungo con bambini e valigie.",
    tip: "Dormi in uno dei lodge del parco? Il tuo autista ti lascia all'ingresso principale, il punto più vicino alla reception.",
    intro: "Dall'aeroporto di Charleroi direttamente a Pairi Daiza, uno dei parchi zoologici più amati d'Europa, senza cambi di treno con bambini e bagagli.",
    highlights: ["Arrivo all'ingresso del parco o al tuo hotel", "Ideale per famiglie con bambini", "Prezzo fisso per veicolo, fino a 8 passeggeri"]
  },
  dinant: {
    slug: "dinant",
    name: "Dinant",
    travelTime: "50 min",
    areas: ["Centro di Dinant e la Collegiata", "La Cittadella e le rive della Mosa", "Anseremme e la valle della Lesse (kayak)", "Hotel e case vacanza nei dintorni di Dinant"],
    publicTransport: "Con i mezzi pubblici servono un autobus fino a Charleroi-Central, un treno fino a Namur e un secondo treno per Dinant, poi un tratto a piedi o in taxi fino all'alloggio.",
    tip: "Dinant è un'ottima base per le grotte di Han-sur-Lesse e la valle della Lesse. Il tuo autista può anche lasciarti direttamente in una casa vacanza fuori città.",
    intro: "Dall'aeroporto di Charleroi a Dinant e alla valle della Mosa in meno di un'ora, porta a porta, senza cambio di treno a Namur.",
    highlights: ["Hotel, B&B e case vacanza", "Porta della valle della Mosa e delle Ardenne", "Ideale per famiglie e gruppi fino a 8 persone"]
  },
  waterloo: {
    slug: "waterloo",
    name: "Waterloo",
    travelTime: "30–35 min",
    areas: ["Centro di Waterloo", "La Collina del Leone e il Memoriale 1815", "Braine-l'Alleud", "Lasne, Genval e il lago"],
    publicTransport: "Con i mezzi pubblici servono un autobus fino a Charleroi-Central e un treno con cambio, di solito a Bruxelles o a Braine-l'Alleud, prima di arrivare a Waterloo.",
    tip: "Visiti il campo di battaglia? Il Memoriale 1815 e la Collina del Leone sono a pochi minuti dal centro: il tuo autista può lasciarti all'hotel o direttamente sul posto.",
    intro: "Il più breve dei nostri transfer: dall'aeroporto di Charleroi a Waterloo e al suo celebre campo di battaglia in circa mezz'ora.",
    highlights: ["Hotel, abitazioni e uffici a Waterloo", "Campo di battaglia, Collina del Leone e Memoriale 1815", "Ideale per famiglie e gruppi fino a 8 persone"]
  },
  lln: {
    slug: "louvain-la-neuve",
    name: "Louvain-la-Neuve",
    travelTime: "35–40 min",
    areas: ["Campus UCLouvain e residenze studentesche", "Centro e stazione di Louvain-la-Neuve", "Ottignies e la sua stazione", "Wavre e Walibi Belgium"],
    publicTransport: "Con i mezzi pubblici servono un autobus fino a Charleroi-Central e un treno con cambio a Ottignies: faticoso con i bagagli di un intero semestre.",
    tip: "Inizi un semestre alla UCLouvain? Il tuo autista ti porta direttamente alla tua residenza o al tuo kot, con tutte le valigie.",
    intro: "Dall'aeroporto di Charleroi a Louvain-la-Neuve e al campus UCLouvain in circa 40 minuti: ideale per gli studenti Erasmus e internazionali.",
    highlights: ["Residenze studentesche, kot e hotel", "Campus UCLouvain e stazione di Ottignies", "Spazio per le valigie grandi a inizio semestre"]
  },
  durbuy: {
    slug: "durbuy",
    name: "Durbuy",
    travelTime: "1h15",
    areas: ["Centro storico di Durbuy", "Barvaux-sur-Ourthe", "Case vacanza nella valle dell'Ourthe", "Cottage e chalet nelle Ardenne vicine"],
    publicTransport: "Durbuy non ha una stazione: con i mezzi pubblici servono un autobus fino a Charleroi-Central, treni via Namur fino a Barvaux e poi un autobus locale o un taxi.",
    tip: "Hai affittato una casa vacanza nelle Ardenne? Indicaci l'indirizzo esatto: il tuo autista ti porta fino alla porta, anche su strade di campagna.",
    intro: "Dall'aeroporto di Charleroi a Durbuy, «la più piccola città del mondo», e alle case vacanza delle Ardenne intorno, senza noleggiare un'auto.",
    highlights: ["Hotel, cottage e case vacanza", "Nessuna stazione a Durbuy: ti portiamo fino alla porta", "Ideale per famiglie e gruppi fino a 8 persone"]
  },
  leuven: {
    slug: "lovanio",
    name: "Lovanio",
    travelTime: "1h",
    areas: ["Grote Markt e il Municipio", "Campus della KU Leuven e residenze studentesche", "Stazione di Lovanio", "Heverlee, campus Arenberg e ospedale Gasthuisberg"],
    publicTransport: "Con i mezzi pubblici servono un autobus fino a Charleroi-Central e un treno con cambio a Bruxelles prima di arrivare a Lovanio.",
    tip: "Il centro storico di Lovanio ha una zona a traffico limitato. Il tuo autista conosce gli accessi e ti lascia il più vicino possibile alla residenza o all'hotel.",
    intro: "Dall'aeroporto di Charleroi a Lovanio e alla KU Leuven in circa un'ora: per studenti internazionali, ricercatori e visitatori.",
    highlights: ["Residenze studentesche, hotel e appartamenti", "Campus della KU Leuven e Gasthuisberg", "Spazio per le valigie grandi a inizio semestre"]
  },
  liege: {
    slug: "liegi",
    name: "Liegi",
    travelTime: "1h15",
    areas: ["Stazione di Liegi-Guillemins e il centro", "Le Carré e il quartiere Outremeuse", "Seraing, Herstal e Ans", "Abitazioni e hotel in tutta l'area di Liegi"],
    publicTransport: "Con i mezzi pubblici servono un autobus fino a Charleroi-Central, un treno fino a Namur e un secondo treno fino a Liegi-Guillemins, poi i mezzi locali fino al tuo indirizzo.",
    tip: "Vieni a trovare la famiglia nella zona di Liegi? Indicaci l'indirizzo completo: il tuo autista ti porta fino alla porta, a Liegi o nei comuni vicini.",
    intro: "Dall'aeroporto di Charleroi a Liegi e dintorni in circa un'ora e un quarto, porta a porta, a prezzo fisso per veicolo.",
    highlights: ["Qualsiasi indirizzo a Liegi e nei comuni vicini", "Ideale per andare a trovare la famiglia con i bagagli", "Prezzo fisso, qualunque sia il traffico sulla E42"]
  },
  spa: {
    slug: "spa-francorchamps",
    name: "Spa-Francorchamps",
    travelTime: "1h30–1h45",
    areas: ["Circuito di Spa-Francorchamps", "Centro di Spa e le terme", "Stavelot e Malmedy", "Campeggi, hotel e case vacanza intorno al circuito"],
    publicTransport: "Con i mezzi pubblici servono un autobus fino a Charleroi-Central e diversi treni via Namur e Liegi fino a Spa, e nei weekend di gara non c'è un modo semplice per raggiungere il circuito.",
    tip: "Nei weekend di gara (Gran Premio del Belgio di Formula 1, 24 Ore di Spa) il traffico intorno al circuito è limitato. Prenota in anticipo: il tuo autista ti lascia il più vicino possibile.",
    intro: "Dall'aeroporto di Charleroi a Spa-Francorchamps per il Gran Premio, la 24 Ore o un soggiorno a Spa: il tuo gruppo viaggia insieme, porta a porta.",
    highlights: ["Weekend di gara: F1, 24 Ore di Spa, WEC", "Spa, Stavelot, Malmedy e dintorni", "Ideale per gruppi di tifosi fino a 8 persone"]
  },
  luxembourg: {
    slug: "lussemburgo",
    name: "Lussemburgo",
    travelTime: "2h30",
    areas: ["Centro di Lussemburgo (Ville-Haute)", "Kirchberg e le istituzioni europee", "Quartiere della stazione di Lussemburgo", "Hotel e abitazioni intorno alla città di Lussemburgo"],
    publicTransport: "Un autobus diretto Flibco arriva al P+R Bouillon, a Lussemburgo, in circa 2h30. In treno servono l'autobus A1 fino a Charleroi-Central, un treno per Namur e poi un lungo viaggio fino a Lussemburgo.",
    tip: "I voli per Charleroi costano spesso molto meno di quelli per Lussemburgo. Con un prezzo fisso per veicolo, il transfer si divide facilmente in famiglia o tra colleghi.",
    intro: "Dall'aeroporto di Charleroi alla città di Lussemburgo in circa due ore e mezza, porta a porta, a prezzo fisso per l'intero veicolo.",
    highlights: ["Città di Lussemburgo, Kirchberg e quartiere della stazione", "Prezzo fisso per veicolo, non a persona", "Ideale per famiglie e gruppi fino a 8 persone"]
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
