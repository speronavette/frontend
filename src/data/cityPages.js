// Pages « Navette aéroport depuis … » pour les communes d'où viennent la plupart des clients.
// Les prix sont lus dans la grille (prices.js) : ils se mettent à jour tout seuls.

export const CITY_PAGES = [
  {
    slug: 'charleroi',
    name: 'Charleroi',
    postalCodes: ['6000', '6001', '6010', '6020', '6030', '6031', '6032', '6040', '6041', '6042', '6043', '6044', '6060', '6061'],
    localities: ['Charleroi centre', 'Marcinelle', 'Couillet', 'Dampremy', 'Marchienne-au-Pont', 'Monceau-sur-Sambre', 'Mont-sur-Marchienne', 'Jumet', 'Gosselies', 'Lodelinsart', 'Ransart', 'Roux', 'Gilly', 'Montignies-sur-Sambre'],
    intro: "Spero Navette est installée à Mont-sur-Marchienne : le Grand Charleroi, c'est chez nous. Nous venons vous chercher à votre porte, dans toutes les sections de Charleroi, pour vous conduire à l'aéroport de Charleroi, de Bruxelles-Zaventem ou de Paris."
  },
  {
    slug: 'nalinnes',
    name: 'Nalinnes',
    title: 'Nalinnes et Ham-sur-Heure',
    fullName: 'Ham-sur-Heure-Nalinnes',
    postalCodes: ['6120'],
    localities: ['Nalinnes', 'Ham-sur-Heure', 'Jamioulx', 'Marbaix-la-Tour', 'Cour-sur-Heure'],
    intro: "Depuis Nalinnes et toute l'entité de Ham-sur-Heure-Nalinnes, nous vous conduisons à l'aéroport sans que vous ayez à prendre votre voiture ni à payer de parking."
  },
  {
    slug: 'gerpinnes',
    name: 'Gerpinnes',
    postalCodes: ['6280'],
    localities: ['Gerpinnes', 'Acoz', 'Gougnies', 'Joncret', 'Loverval', 'Villers-Poterie', 'Hymiée', 'Fromiée'],
    intro: "Depuis Gerpinnes, Loverval, Acoz et les villages de l'entité, nous venons vous chercher à domicile et vous déposons devant votre terminal."
  },
  {
    slug: 'couvin',
    name: 'Couvin',
    postalCodes: ['5660'],
    localities: ['Couvin', 'Mariembourg', 'Nismes', 'Pesche', 'Frasnes', 'Petigny', 'Cul-des-Sarts', 'Brûly', 'Dailly', 'Boussu-en-Fagne'],
    intro: "Depuis Couvin et toute la Botte du Hainaut, la route vers l'aéroport est longue : laissez-nous conduire. Prise en charge à domicile, même pour les vols très tôt le matin."
  },
  {
    slug: 'chimay',
    name: 'Chimay',
    postalCodes: ['6460', '6461', '6462', '6463', '6464'],
    localities: ['Chimay', 'Virelles', 'Vaulx-lez-Chimay', 'Lompret', 'Baileux', 'Bourlers', 'Salles', 'Forges'],
    intro: "Depuis Chimay et ses villages, nous assurons vos trajets vers les aéroports de Charleroi, Bruxelles et Paris, à prix fixe et à toute heure."
  },
  {
    slug: 'thuin',
    name: "Thuin",
    postalCodes: ['6530', '6531', '6532', '6533', '6534', '6536'],
    localities: ["Thuin", "Leers-et-Fosteau", "Biesme-sous-Thuin", "Ragnies", "Biercée", "Gozée", "Thuillies", "Donstiennes"],
    villages: {"6530": ["Thuin", "Leers-et-Fosteau"], "6531": ["Biesme-sous-Thuin"], "6532": ["Ragnies"], "6533": ["Biercée"], "6534": ["Gozée"], "6536": ["Thuillies", "Donstiennes"]},
    intro: "De la ville haute à la ville basse, et dans les villages de l'entité comme Gozée, Thuillies ou Ragnies, nous venons vous chercher à votre porte pour vous conduire à l'aéroport de Charleroi, de Bruxelles-Zaventem ou de Paris.",
    local: "En train, rejoindre Zaventem depuis Thuin demande au moins un changement, avec les valises à porter d'un quai à l'autre. Avec la navette, vos bagages sont chargés devant chez vous et déchargés devant le terminal."
  },
  {
    slug: 'walcourt',
    name: "Walcourt",
    postalCodes: ['5650', '5651'],
    localities: ["Walcourt", "Fraire", "Yves-Gomezée", "Chastrès", "Clermont", "Pry", "Vogenée", "Fontenelle", "Castillon", "Thy-le-Château", "Tarcienne", "Somzée", "Laneffe", "Berzée", "Gourdinne", "Rognée"],
    villages: {"5650": ["Walcourt", "Fraire", "Yves-Gomezée", "Chastrès", "Clermont", "Pry", "Vogenée", "Fontenelle", "Castillon"], "5651": ["Thy-le-Château", "Tarcienne", "Somzée", "Laneffe", "Berzée", "Gourdinne", "Rognée"]},
    intro: "Walcourt, Thy-le-Château, Tarcienne, Somzée, Yves-Gomezée : nous desservons tous les villages de l'entité et vous conduisons directement à l'aéroport, sans détour par la gare et sans parking à payer.",
    local: "Le prix vers Zaventem n'est pas le même dans toute l'entité : il dépend du code postal, 5650 ou 5651. Le tableau ci-dessus vous donne le prix de départ pour votre village."
  },
  {
    slug: 'philippeville',
    name: "Philippeville",
    postalCodes: ['5600'],
    localities: ["Philippeville", "Villers-le-Gambon", "Neuville", "Jamagne", "Jamiolle", "Romedenne", "Surice", "Franchimont", "Merlemont", "Sautour", "Samart", "Roly", "Fagnolle", "Sart-en-Fagne", "Vodecée", "Omezée", "Villers-en-Fagne"],
    villages: {"5600": ["Philippeville", "Villers-le-Gambon", "Neuville", "Jamagne", "Jamiolle", "Romedenne", "Surice", "Franchimont", "Merlemont", "Sautour", "Samart", "Roly", "Fagnolle", "Sart-en-Fagne", "Vodecée", "Omezée", "Villers-en-Fagne"]},
    intro: "L'entité de Philippeville compte dix-sept localités, toutes loin des grands aéroports. Que vous habitiez le centre, Romedenne, Surice ou Villers-le-Gambon, nous venons vous chercher à domicile, même pour un départ en pleine nuit.",
    local: "En train, rejoindre Zaventem depuis Philippeville demande au moins un changement, et c'est encore plus compliqué pour un vol tôt le matin. La navette part à l'heure qu'il vous faut, calculée d'après votre vol, et le prix est le même dans toute l'entité."
  },
  {
    slug: 'beaumont',
    name: "Beaumont",
    postalCodes: ['6500', '6511'],
    localities: ["Beaumont", "Barbençon", "Renlies", "Solre-Saint-Géry", "Leval-Chaudeville", "Thirimont", "Leugnies", "Strée"],
    villages: {"6500": ["Beaumont", "Barbençon", "Renlies", "Solre-Saint-Géry", "Leval-Chaudeville", "Thirimont", "Leugnies"], "6511": ["Strée"]},
    intro: "Depuis Beaumont, Strée, Barbençon ou Solre-Saint-Géry, nous assurons vos trajets vers les aéroports de Charleroi, de Bruxelles-Zaventem et de Paris, avec prise en charge à votre domicile.",
    local: "Beaumont n'a pas de gare : pour prendre l'avion, il faut une voiture ou quelqu'un pour vous conduire. La navette vous évite de laisser votre voiture au parking de l'aéroport ou de déranger un proche à l'aube."
  },
  {
    slug: 'chatelet',
    name: "Châtelet",
    postalCodes: ['6200'],
    localities: ["Châtelet", "Châtelineau", "Bouffioulx"],
    villages: {"6200": ["Châtelet", "Châtelineau", "Bouffioulx"]},
    intro: "Châtelet, Châtelineau, Bouffioulx : vous êtes à deux pas de chez nous. Nos chauffeurs viennent vous chercher à votre porte et vous déposent devant votre terminal, à Charleroi, Zaventem ou Paris.",
    local: "Le prix est identique à Châtelet, Châtelineau et Bouffioulx. Vers l'aéroport de Charleroi, il reste le même de 1 à 3 personnes : pratique pour un couple avec un enfant."
  },
  {
    slug: 'fleurus',
    name: "Fleurus",
    postalCodes: ['6220', '6221', '6222', '6223', '6224'],
    localities: ["Fleurus", "Heppignies", "Lambusart", "Wangenies", "Saint-Amand", "Brye", "Wagnelée", "Wanfercée-Baulet"],
    villages: {"6220": ["Fleurus", "Heppignies", "Lambusart", "Wangenies"], "6221": ["Saint-Amand"], "6222": ["Brye"], "6223": ["Wagnelée"], "6224": ["Wanfercée-Baulet"]},
    intro: "Fleurus est voisine de l'aéroport de Charleroi, mais on n'y va pas à pied avec des valises. Nous venons vous chercher à Fleurus, Wanfercée-Baulet, Lambusart ou Heppignies, et nous vous conduisons aussi à Zaventem et à Paris.",
    local: "Pour un séjour d'une semaine ou plus, comparez le prix de la navette aller-retour avec celui du parking de l'aéroport : vous évitez aussi la marche ou le bus depuis le parking, et votre voiture reste chez vous."
  },
  {
    slug: 'montigny-le-tilleul',
    name: "Montigny-le-Tilleul",
    postalCodes: ['6110', '6111'],
    localities: ["Montigny-le-Tilleul", "Landelies"],
    villages: {"6110": ["Montigny-le-Tilleul"], "6111": ["Landelies"]},
    intro: "Montigny-le-Tilleul et Landelies sont tout près de notre base de Mont-sur-Marchienne. Nous venons vous chercher à domicile et vous conduisons à l'aéroport de Charleroi, de Bruxelles-Zaventem ou de Paris.",
    local: "Montigny-le-Tilleul et Landelies sont au même prix. Vers Zaventem, vous bénéficiez de notre tarif de départ, l'un des plus bas de notre grille."
  }
];

// Aéroports affichés sur les pages de commune
export const CITY_AIRPORTS = [
  { code: 'CRL', name: 'Aéroport de Charleroi', link: '/navette-aeroport-charleroi' },
  { code: 'BRU', name: 'Aéroport de Bruxelles-Zaventem', link: '/navette-aeroport-bruxelles-zaventem' },
  { code: 'CDG', name: 'Paris Charles-de-Gaulle', link: '/navette-aeroport-paris-cdg' },
  { code: 'ORY', name: 'Paris Orly' },
  { code: 'LGG', name: 'Aéroport de Liège' }
];
