// Adresses des pages « par besoin » (fichier léger, chargé partout ; les textes sont dans needPages.js)
export const NEED_KEYS = ['family', 'group', 'late', 'compare'];

const SLUGS = {
  en: {
    family: 'charleroi-airport-transfer-with-child-seats',
    group: 'charleroi-airport-minibus-transfer-groups',
    late: 'charleroi-airport-late-night-transfer',
    compare: 'charleroi-airport-bus-train-or-private-transfer'
  },
  it: {
    family: 'transfer-aeroporto-charleroi-seggiolini-bambini',
    group: 'minibus-aeroporto-charleroi-gruppi',
    late: 'transfer-notturno-aeroporto-charleroi',
    compare: 'aeroporto-charleroi-autobus-treno-o-transfer-privato'
  },
  es: {
    family: 'traslado-aeropuerto-charleroi-sillas-infantiles',
    group: 'minibus-aeropuerto-charleroi-grupos',
    late: 'traslado-nocturno-aeropuerto-charleroi',
    compare: 'aeropuerto-charleroi-autobus-tren-o-traslado-privado'
  }
};

export const needPath = (lang, key) => `/${lang}/${SLUGS[lang][key]}`;
