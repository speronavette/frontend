// Transferts privés pour visiteurs étrangers (pages anglaises /en).
// Prix par véhicule, identiques dans les deux sens. Doivent rester identiques à
// backend/src/config/transferPrices.js (c'est le serveur qui fixe le montant payé).

// Mettre à true quand Stripe est validé et les vraies clés en place :
// affiche le lien EN dans le menu et laisse Google indexer les pages anglaises.
export const EN_LIVE = true;

export const EN_DESTINATIONS = [
  {
    key: 'brussels',
    distanceKm: 70,
    areas: [
      'Grand-Place and the historic centre',
      'European Quarter (EU institutions)',
      'Brussels-Midi / Brussels-South station',
      'Louise, Ixelles and Saint-Gilles',
      'Brussels Expo and Heysel'
    ],
    publicTransport: 'An airport shuttle bus runs to Brussels-Midi station, or you can take a local bus to Charleroi-Central station and then a train. Either way, you still need to get from the station to your hotel.',
    tip: 'On weekdays, traffic around the Brussels ring road (R0) can be heavy at rush hour. Your driver plans the route accordingly — the price stays the same.',
    slug: 'brussels',
    name: 'Brussels',
    small: 125,
    large: 160,
    travelTime: '50–60 min',
    intro: 'Door-to-door from Charleroi Airport to your hotel, apartment or office anywhere in Brussels — no bus to Brussels-Midi, no metro with your suitcases.',
    highlights: ['Any address in the 19 Brussels municipalities', 'Grand-Place, EU district, Brussels-Midi station', 'Perfect for late-night arrivals when buses stop']
  },
  {
    key: 'bruges',
    distanceKm: 150,
    areas: [
      'Markt and the Belfry',
      'Burg square and the canals',
      'Bruges railway station area',
      'Hotels inside the historic ring (the "egg")',
      'Zeebrugge and the coast on request'
    ],
    publicTransport: "A direct Flibco coach runs to Bruges in about 2h20. By train, you need bus A1 to Charleroi-Central, a train to Brussels and then a second train to Bruges.",
    tip: 'Parts of Bruges\' historic centre have restricted car access. Your driver drops you as close as possible to your hotel entrance.',
    slug: 'bruges',
    name: 'Bruges',
    small: 225,
    large: 260,
    travelTime: '1h30–1h45',
    intro: 'Go straight from your plane to the medieval centre of Bruges, with no train changes in Brussels and no luggage on cobblestones.',
    highlights: ['Drop-off at your hotel in the historic centre', 'No change of train in Brussels', 'Ideal for families and groups up to 8']
  },
  {
    key: 'ghent',
    distanceKm: 110,
    areas: [
      'Korenmarkt and Graslei',
      'Gravensteen castle area',
      'Gent-Sint-Pieters station',
      'University and Citadelpark area',
      'Ghent Expo (Flanders Expo)'
    ],
    publicTransport: "A direct Flibco coach runs to Ghent in about 1h40 and stops near Gent-Sint-Pieters station, outside the historic centre. By train, you need bus A1 to Charleroi-Central and at least one change, often in Brussels.",
    tip: 'Ghent city centre has a traffic circulation plan with car-free zones. Your driver knows the access routes to hotels in the centre.',
    slug: 'ghent',
    name: 'Ghent',
    small: 165,
    large: 200,
    travelTime: '1h15',
    intro: 'A direct private transfer from Charleroi Airport to Ghent, at a fixed price per vehicle — not per person.',
    highlights: ['Drop-off at your door in Ghent', 'Fixed price, whatever the traffic', 'Ideal for families and groups up to 8']
  },
  {
    key: 'antwerp',
    distanceKm: 100,
    areas: [
      'Antwerpen-Centraal station and the Diamond district',
      'Grote Markt and the Cathedral',
      'Het Eilandje and the MAS museum',
      'Port of Antwerp and business areas',
      'Zuid district'
    ],
    publicTransport: "Flibco lists a direct coach to Antwerp (about 1h45); check that it runs on your date. By train, you need bus A1 to Charleroi-Central and a change, usually in Brussels.",
    tip: 'Allow extra time at rush hour on the Brussels and Antwerp ring roads. Your driver adapts the route — the price is fixed in advance.',
    slug: 'antwerp',
    name: 'Antwerp',
    small: 165,
    large: 200,
    travelTime: '1h15–1h30',
    intro: 'From Charleroi Airport to Antwerp without changing buses or trains: your driver takes you directly to your address.',
    highlights: ['Hotels, Antwerp-Central station, port and business areas', 'Fixed price, whatever the traffic', 'Ideal for families and groups up to 8']
  },
  {
    key: 'namur',
    distanceKm: 40,
    areas: [
      'Namur city centre and the station',
      'The Citadel of Namur',
      'Jambes and the Meuse riverside',
      'Profondeville and the Meuse valley',
      'Hotels and holiday homes in the Ardennes on request'
    ],
    publicTransport: 'By public transport you need a bus to Charleroi-Central and then a train to Namur — easy for one traveller, less so for a family with suitcases.',
    tip: 'Namur is the gateway to the Meuse valley and the Ardennes. Staying further away? We also have fixed prices to Dinant and Durbuy.',
    slug: 'namur',
    name: 'Namur',
    small: 102,
    large: 122,
    travelTime: '35 min',
    intro: 'The quickest way from Charleroi Airport to Namur and the Meuse valley, with a local driver who knows the region.',
    highlights: ['Namur city centre, Citadel and surroundings', 'Local drivers based near the airport', 'Ideal for families and groups up to 8']
  }
,
  {
    key: "pairidaiza",
    distanceKm: 45,
    areas: ["Pairi Daiza park entrance", "Lodges and hotels inside the park", "Brugelette, Ath and Mons hotels", "Holiday homes in the Hainaut countryside"],
    publicTransport: "By public transport you need a bus to Charleroi-Central, then trains with at least one change to Cambron-Casteau station, followed by a walk to the park entrance — long with children and suitcases.",
    tip: "Staying overnight in one of the park's lodges? Your driver drops you at the main entrance, the closest point to reception.",
    slug: "pairi-daiza",
    name: "Pairi Daiza",
    small: 110,
    large: 145,
    travelTime: "35–40 min",
    intro: "From Charleroi Airport straight to Pairi Daiza, one of Europe's favourite animal parks — no train changes with children and luggage.",
    highlights: ["Drop-off at the park entrance or your hotel", "Ideal for families with children", "Fixed price per vehicle, up to 8 passengers"]
  },
  {
    key: "dinant",
    distanceKm: 60,
    areas: ["Dinant town centre and the Collegiate Church", "The Citadel and the Meuse riverside", "Anseremme and the Lesse valley (kayaking)", "Hotels and holiday homes around Dinant"],
    publicTransport: "By public transport you need a bus to Charleroi-Central, a train to Namur and a second train to Dinant, then a walk or taxi to your accommodation.",
    tip: "Dinant is a good base for the Han-sur-Lesse caves and the Lesse valley. Your driver can also drop you directly at a holiday home outside town.",
    slug: "dinant",
    name: "Dinant",
    small: 122,
    large: 157,
    travelTime: "50 min",
    intro: "From Charleroi Airport to Dinant and the Meuse valley in under an hour, door to door, with no train change in Namur.",
    highlights: ["Hotels, guesthouses and holiday homes", "Gateway to the Meuse valley and the Ardennes", "Ideal for families and groups up to 8"]
  },
  {
    key: "waterloo",
    distanceKm: 40,
    areas: ["Waterloo town centre", "Lion's Mound and the 1815 Memorial", "Braine-l'Alleud", "Lasne, Genval and the lake"],
    publicTransport: "By public transport you need a bus to Charleroi-Central and a train with a change, usually via Brussels or Braine-l'Alleud, before reaching Waterloo.",
    tip: "Visiting the battlefield? The Memorial 1815 and the Lion's Mound are a short drive from the town centre — your driver can drop you at your hotel or directly at the site.",
    slug: "waterloo",
    name: "Waterloo",
    small: 92,
    large: 127,
    travelTime: "30–35 min",
    intro: "The shortest of our transfers: from Charleroi Airport to Waterloo and its famous battlefield in about half an hour.",
    highlights: ["Hotels, homes and offices in Waterloo", "Battlefield, Lion's Mound and Memorial 1815", "Ideal for families and groups up to 8"]
  },
  {
    key: "lln",
    distanceKm: 45,
    areas: ["UCLouvain campus and student residences", "Louvain-la-Neuve town centre and station", "Ottignies and its railway station", "Wavre and Walibi Belgium"],
    publicTransport: "By public transport you need a bus to Charleroi-Central and a train with a change in Ottignies — tiring with a semester's worth of luggage.",
    tip: "Starting a semester at UCLouvain? Your driver takes you straight to your student residence or kot, with all your suitcases.",
    slug: "louvain-la-neuve",
    name: "Louvain-la-Neuve",
    small: 107,
    large: 142,
    travelTime: "35–40 min",
    intro: "From Charleroi Airport to Louvain-la-Neuve and the UCLouvain campus in about 40 minutes — ideal for Erasmus and international students.",
    highlights: ["Student residences, kots and hotels", "UCLouvain campus and Ottignies station", "Room for big suitcases at the start of term"]
  },
  {
    key: "durbuy",
    distanceKm: 100,
    areas: ["Durbuy old town", "Barvaux-sur-Ourthe", "Holiday homes in the Ourthe valley", "Ardennes cottages and chalets nearby"],
    publicTransport: "Durbuy has no railway station: by public transport you need a bus to Charleroi-Central, trains via Namur to Barvaux, then a local bus or taxi.",
    tip: "Renting a holiday home in the Ardennes? Give us the exact address — your driver takes you right to the door, even down country lanes.",
    slug: "durbuy",
    name: "Durbuy",
    small: 157,
    large: 192,
    travelTime: "1h15",
    intro: "From Charleroi Airport to Durbuy, \"the smallest town in the world\", and the Ardennes holiday homes around it — no car hire needed.",
    highlights: ["Hotels, cottages and holiday homes", "No railway station in Durbuy — we drive you to the door", "Ideal for families and groups up to 8"]
  },
  {
    key: "leuven",
    distanceKm: 80,
    areas: ["Grote Markt and the Town Hall", "KU Leuven city campus and student residences", "Leuven railway station", "Heverlee, Arenberg campus and Gasthuisberg hospital"],
    publicTransport: "By public transport you need a bus to Charleroi-Central and a train with a change in Brussels before reaching Leuven.",
    tip: "Leuven's historic centre has a car-restricted zone. Your driver knows the access routes and drops you as close as possible to your residence or hotel.",
    slug: "leuven",
    name: "Leuven",
    small: 127,
    large: 162,
    travelTime: "1h",
    intro: "From Charleroi Airport to Leuven and KU Leuven in about an hour — for international students, researchers and visitors.",
    highlights: ["Student residences, hotels and apartments", "KU Leuven campuses and Gasthuisberg", "Room for big suitcases at the start of term"]
  },
  {
    key: "liege",
    distanceKm: 110,
    areas: ["Liège-Guillemins station and the city centre", "Le Carré and the Outremeuse district", "Seraing, Herstal and Ans", "Homes and hotels across the Liège area"],
    publicTransport: "By public transport you need a bus to Charleroi-Central, a train to Namur and a second train to Liège-Guillemins, then local transport to your address.",
    tip: "Visiting family in the Liège area? Give us the full address — your driver takes you to the door, in Liège or in the surrounding towns.",
    slug: "liege",
    name: "Liège",
    small: 143,
    large: 178,
    travelTime: "1h15",
    intro: "From Charleroi Airport to Liège and its surroundings in about an hour and a quarter, door to door, at a fixed price per vehicle.",
    highlights: ["Any address in Liège and surrounding towns", "Ideal for visiting family with luggage", "Fixed price, whatever the traffic on the E42"]
  },
  {
    key: "spa",
    distanceKm: 150,
    areas: ["Circuit de Spa-Francorchamps", "Spa town centre and the thermal baths", "Stavelot and Malmedy", "Campsites, hotels and holiday homes around the circuit"],
    publicTransport: "By public transport you need a bus to Charleroi-Central and several trains via Namur and Liège to Spa — and on race weekends there is no simple way to reach the circuit.",
    tip: "On race weekends (Formula 1 Belgian Grand Prix, 24 Hours of Spa) traffic around the circuit is restricted. Book early: your driver drops you as close as access allows.",
    slug: "spa-francorchamps",
    name: "Spa-Francorchamps",
    small: 207,
    large: 242,
    travelTime: "1h30–1h45",
    intro: "From Charleroi Airport to Spa-Francorchamps for the Grand Prix, the 24 Hours or a stay in Spa — your group travels together, door to door.",
    highlights: ["Race weekends: F1, 24 Hours of Spa, WEC", "Spa, Stavelot, Malmedy and surroundings", "Ideal for groups of fans up to 8"]
  },
  {
    key: "luxembourg",
    distanceKm: 250,
    areas: ["Luxembourg City centre (Ville-Haute)", "Kirchberg and the European institutions", "Luxembourg railway station district", "Hotels and homes around Luxembourg City"],
    publicTransport: "A direct Flibco coach runs to the Bouillon P+R in Luxembourg in about 2h30. By train, you need bus A1 to Charleroi-Central, a train to Namur and then a long train journey to Luxembourg.",
    tip: "Flights to Charleroi are often much cheaper than to Luxembourg. With a fixed price per vehicle, the transfer is easily shared by a family or a group of colleagues.",
    slug: "luxembourg",
    name: "Luxembourg",
    small: 320,
    large: 355,
    travelTime: "2h30",
    intro: "From Charleroi Airport to Luxembourg City in about two and a half hours, door to door, at a fixed price for the whole vehicle.",
    highlights: ["Luxembourg City, Kirchberg and the station district", "Fixed price per vehicle, not per person", "Ideal for families and groups up to 8"]
  }
];

export const EN_MIN_HOURS_AHEAD = 24;
export const EN_ROUND_TRIP_DISCOUNT = 0.05;

export const getEnPrice = (key, passengers) => {
  const d = EN_DESTINATIONS.find((x) => x.key === key);
  const n = Number(passengers);
  if (!d || !n) return null;
  return n <= 4 ? d.small : d.large;
};

// Supplément fêtes (identique au serveur) : +50 % du 24/12 à 14h00 au 25/12 inclus
// et du 31/12 à 14h00 au 01/01 inclus, selon l'heure de prise en charge.
export const EN_HOLIDAY_SURCHARGE = 0.5;

export const isEnHolidaySurcharge = (date, time) => {
  const md = String(date || '').slice(5, 10);
  const t = String(time || '');
  return (md === '12-24' && t >= '14:00') || md === '12-25'
    || (md === '12-31' && t >= '14:00') || md === '01-01';
};

// Devis : supplément trajet par trajet, puis remise aller-retour -5 % arrondie à l'euro inférieur (identique au serveur)
// legs = [{ date, time }] : 1 trajet, ou 2 pour un aller-retour (arrivée puis départ)
export const getEnQuote = (key, passengers, roundTrip, legs = []) => {
  const one = getEnPrice(key, passengers);
  if (one === null) return null;
  const count = roundTrip ? 2 : 1;
  const surcharged = [];
  const legPrices = [];
  for (let i = 0; i < count; i += 1) {
    const leg = legs[i] || {};
    const s = isEnHolidaySurcharge(leg.date, leg.time);
    surcharged.push(s);
    legPrices.push(s ? Math.round(one * (1 + EN_HOLIDAY_SURCHARGE)) : one);
  }
  const sum = legPrices.reduce((a, b) => a + b, 0);
  const total = roundTrip ? Math.floor(Math.round(sum * (1 - EN_ROUND_TRIP_DISCOUNT) * 100) / 100) : sum;
  return { total, fullPrice: sum, legPrices, surcharged, hasSurcharge: surcharged.some(Boolean) };
};

// Prix total (sans dates : prix normal, sans supplément)
export const getEnTotal = (key, passengers, roundTrip, legs) => {
  const q = getEnQuote(key, passengers, roundTrip, legs);
  return q ? q.total : null;
};

export const EN_PHONE = '+32 490 19 79 14';
export const EN_PHONE_HREF = 'tel:+32490197914';
export const EN_EMAIL = 'info@spero-navette.be';
export const EN_WHATSAPP_HREF = 'https://wa.me/32490197914';
