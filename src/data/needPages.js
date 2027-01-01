// Pages « par besoin » pour les visiteurs étrangers (EN / IT / ES). Les prix viennent de enTransfers.js.
import { EN_DESTINATIONS, EN_PHONE } from './enTransfers';
import { COACH } from './transitInfo';

const P = (key) => EN_DESTINATIONS.find((d) => d.key === key);
const bru = P('brussels');
const brg = P('bruges');
const coach = COACH.brussels.from;
const en = (n) => `€${Number.isInteger(n) ? n : n.toFixed(2)}`;
const eu = (n) => `${Number.isInteger(n) ? n : n.toFixed(2).replace('.', ',')} €`;
const per = (n, k) => Math.round(n / k);

export const NEEDS = {
  en: {
    family: {
      link: 'Families and child seats',
      title: 'Charleroi Airport Transfer with Free Child Seats',
      description: `Private family transfer from Charleroi Airport with free child and booster seats. From ${en(bru.small)} to Brussels for up to 4 people, per vehicle.`,
      h1: 'Charleroi Airport transfer with child seats',
      lead: `Yes, you can book a private transfer from Charleroi Airport with child seats. At Spero Navette, child seats and booster seats are free. A family of four pays ${en(bru.small)} to Brussels or ${en(brg.small)} to Bruges, for the whole vehicle.`,
      sections: [
        ['How to book the right seats', ['Choose the number of child seats and booster seats in the booking form. Then tell us each child\'s age, and height or weight if you know it, so that the right seat is ready in the vehicle.', 'Travelling with a baby? Mention it in your booking or on WhatsApp, so we can confirm the seat before you fly.']],
        ['Why it is easier with children', ['Your driver waits for you with a sign showing your name and helps with the luggage. You go straight to your door, with no platform change, no stairs with a pushchair and no second journey from the station.', 'If your flight is late, your driver adapts to the actual landing time at no extra charge.']]
      ],
      faq: [['Are child seats really free?', 'Yes. Up to two child seats per vehicle, plus booster seats, are included in the price. Just select them when you book.'],
        ['Do you have a seat for a baby?', 'Yes, one baby seat per vehicle, free of charge. Tell us your baby\'s age and weight when you book.'],
        ['Does a baby count as a passenger?', 'Yes. Every traveller needs a seat, so count babies and children in the number of passengers.'],
        ['Can we bring a pushchair?', 'Yes. Tell us when you book, so that we plan enough space with your suitcases.']]
    },
    group: {
      link: 'Groups of 5 to 8',
      title: 'Charleroi Airport Minibus Transfer for 5 to 8 People',
      description: `One vehicle for your group of 5 to 8 from Charleroi Airport: ${en(bru.large)} to Brussels, ${en(brg.large)} to Bruges. Price per vehicle, luggage included.`,
      h1: 'Minibus transfer from Charleroi Airport for 5 to 8 people',
      lead: `A group of 5 to 8 can travel together in one vehicle from Charleroi Airport. The price is ${en(bru.large)} to Brussels and ${en(brg.large)} to Bruges for the whole group. For 8 people, that is about ${en(per(bru.large, 8))} or ${en(per(brg.large, 8))} each.`,
      sections: [
        ['Is it worth it for a group?', [`For 8 people, a private minibus to Brussels costs about ${en(per(bru.large, 8))} each, door to door. The direct coach starts at ${en(coach)} each, but it stops at Brussels-Midi station, so you still need to reach your hotel.`, 'The more of you there are, the smaller the difference. For two or three people with light luggage, the coach is usually cheaper.']],
        ['Luggage for 8 people', ['Luggage is included in the price. With 7 or 8 passengers, space is not unlimited: tell us how many large suitcases you have when you book, and mention sports equipment, pushchairs or wheelchairs.']]
      ],
      faq: [['Is the price per person?', 'No. It is one price for the whole vehicle, for 5 to 8 passengers.'],
        ['We are more than 8. Can you help?', `Send us a message on WhatsApp (${EN_PHONE}) with your flight details as early as possible. We can often arrange two vehicles if you book well in advance.`],
        ['Can we make two stops in the same city?', 'Ask us before you book. We will confirm whether it is possible and at what price.']]
    },
    late: {
      link: 'Late arrivals and early flights',
      title: 'Late-Night Transfer from Charleroi Airport',
      description: `Landing late at Charleroi Airport or leaving very early? Private transfer day and night, no night surcharge, from ${en(bru.small)} to Brussels. Your driver follows your flight.`,
      h1: 'Late-night and early-morning transfers at Charleroi Airport',
      lead: `If you land late at Charleroi Airport or have a very early flight, a private transfer runs day and night at the same price: ${en(bru.small)} to Brussels for 1 to 4 people. Your driver follows your flight and waits if it is delayed.`,
      sections: [
        ['What are your options late at night?', ['Direct coaches to Brussels-Midi run until late, but check the last departure for your date. They take you to the station, not to your hotel. Trains are harder: you first need bus A1 to Charleroi-Central, and there are few or no connections late in the evening.', 'With a private transfer, the time of your flight does not matter: you go straight to your address.']],
        ['What if my flight is delayed?', ['Your driver follows your flight and adapts to the actual landing time. There is no maximum waiting time and no extra charge. There may be a short wait once you exit.']],
        ['Early flights from Charleroi', ['Staying in Brussels, Bruges or Ghent before a morning flight? We pick you up at your door. Give us your flight time and we help you choose a safe pick-up time.']]
      ],
      faq: [['Is there a night surcharge?', 'No. The price is the same day and night. Only the end-of-year holidays have a 50% surcharge (from 2 pm on 24 December to the end of 25 December, and from 2 pm on 31 December to the end of 1 January).'],
        ['Can I book for tonight?', `Online booking needs at least 48 hours. For tonight, message us on WhatsApp (${EN_PHONE}): if a driver is free, we confirm right away.`],
        ['Where do I meet my driver at night?', 'In the same place as during the day: in front of the lifts, outside after the turnstiles. Your driver holds a sign with your name.']]
    },
    compare: {
      link: 'Coach, train or private transfer?',
      title: 'Charleroi Airport to Brussels: Coach, Train or Private Transfer?',
      description: `How to get from Charleroi Airport to Brussels: direct coach from ${en(coach)}, bus and train, taxi or private transfer at ${en(bru.small)} per vehicle. An honest comparison.`,
      h1: 'Charleroi Airport to Brussels: coach, train, taxi or private transfer?',
      lead: `The cheapest direct way from Charleroi Airport to Brussels is usually the Flibco coach: from ${en(coach)} per person, about 55 to 60 minutes to Brussels-Midi station. A private transfer costs ${en(bru.small)} per vehicle for up to 4 people and takes you to your door.`,
      table: true,
      sections: [
        ['Which one should you choose?', [`Choose the coach if you are one or two, with light luggage, and your hotel is near Brussels-Midi.`, `Choose the train if you are going to a town with a station on the line, such as Namur, and do not mind changing with your luggage.`, `Choose a private transfer if you travel with children, with a lot of luggage, in a group or late at night. For four people, ${en(bru.small)} is about ${en(per(bru.small, 4))} each.`]],
        ['And a taxi?', ['Taxis wait outside the terminal. Ask for the total price before you get in, as it depends on the destination. With a private transfer, you know the price before you travel.']],
        ['What about Bruges and Ghent?', ['There are direct Flibco coaches to Bruges (about 2h20) and to Ghent (about 1h40). By private transfer, the drive takes about 1h30 to 1h45 to Bruges and 1h15 to Ghent.']]
      ],
      faq: [['Is there a train station at Charleroi Airport?', 'No. Bus A1 connects the airport to Charleroi-Central station. The airport bus ticket costs €6, on top of your train ticket.'],
        ['How far is Charleroi Airport from Brussels?', `About ${bru.distanceKm} km by road, or 50 to 60 minutes without heavy traffic.`],
        ['Is Charleroi Airport the same as Brussels Airport?', 'No. Brussels South Charleroi Airport (CRL) and Brussels Airport in Zaventem (BRU) are two different airports, about an hour apart. Check the code on your ticket.']]
    }
  },
  it: {
    family: {
      link: 'Famiglie e seggiolini',
      title: 'Transfer aeroporto di Charleroi con seggiolini gratuiti',
      description: `Transfer privato per famiglie dall'aeroporto di Charleroi con seggiolini e rialzi gratuiti. Da ${eu(bru.small)} per Bruxelles fino a 4 persone, per veicolo.`,
      h1: 'Transfer dall\'aeroporto di Charleroi con seggiolini per bambini',
      lead: `Sì, puoi prenotare un transfer privato dall'aeroporto di Charleroi con seggiolini per bambini. Con Spero Navette, seggiolini e rialzi sono gratuiti. Una famiglia di quattro persone paga ${eu(bru.small)} per Bruxelles o ${eu(brg.small)} per Bruges, per l'intero veicolo.`,
      sections: [
        ['Come prenotare i seggiolini giusti', ['Scegli il numero di seggiolini e di rialzi nel modulo di prenotazione. Poi indicaci l\'età di ogni bambino e, se li conosci, altezza o peso: così il seggiolino adatto sarà già nel veicolo.', 'Viaggi con un neonato? Scrivilo nella prenotazione o su WhatsApp: ti confermiamo il seggiolino prima della partenza.']],
        ['Perché è più semplice con i bambini', ['L\'autista ti aspetta con un cartello con il tuo nome e ti aiuta con i bagagli. Vai direttamente a destinazione, senza cambiare binario, senza scale con il passeggino e senza un secondo tragitto dalla stazione.', 'Se il volo è in ritardo, l\'autista si adatta all\'orario reale di atterraggio, senza costi aggiuntivi.']]
      ],
      faq: [['I seggiolini sono davvero gratuiti?', 'Sì. Fino a due seggiolini per veicolo, più i rialzi, sono inclusi nel prezzo. Basta selezionarli quando prenoti.'],
        ['Avete un seggiolino per neonati?', 'Sì, uno per veicolo, gratuito. Indicaci l\'età e il peso del bambino quando prenoti.'],
        ['Un neonato conta come passeggero?', 'Sì. Ogni viaggiatore ha bisogno di un posto: conta anche neonati e bambini nel numero di passeggeri.'],
        ['Possiamo portare un passeggino?', 'Sì. Segnalalo quando prenoti, così prevediamo lo spazio necessario insieme alle valigie.']]
    },
    group: {
      link: 'Gruppi da 5 a 8 persone',
      title: 'Minibus dall\'aeroporto di Charleroi per 5-8 persone',
      description: `Un solo veicolo per il tuo gruppo di 5-8 persone dall'aeroporto di Charleroi: ${eu(bru.large)} per Bruxelles, ${eu(brg.large)} per Bruges. Prezzo per veicolo, bagagli inclusi.`,
      h1: 'Minibus dall\'aeroporto di Charleroi per gruppi da 5 a 8 persone',
      lead: `Un gruppo da 5 a 8 persone può viaggiare insieme in un solo veicolo dall'aeroporto di Charleroi. Il prezzo è di ${eu(bru.large)} per Bruxelles e ${eu(brg.large)} per Bruges, per tutto il gruppo. In 8 sono circa ${eu(per(bru.large, 8))} o ${eu(per(brg.large, 8))} a testa.`,
      sections: [
        ['Conviene per un gruppo?', [`In 8, un minibus privato per Bruxelles costa circa ${eu(per(bru.large, 8))} a testa, porta a porta. L'autobus diretto parte da ${eu(coach)} a persona, ma si ferma alla stazione di Bruxelles-Midi: devi ancora raggiungere l'hotel.`, 'Più siete, più la differenza si riduce. Per due o tre persone con pochi bagagli, l\'autobus di solito costa meno.']],
        ['I bagagli di 8 persone', ['I bagagli sono inclusi nel prezzo. Con 7 o 8 passeggeri lo spazio non è illimitato: indicaci quante valigie grandi avete quando prenoti, e segnala attrezzatura sportiva, passeggini o sedie a rotelle.']]
      ],
      faq: [['Il prezzo è a persona?', 'No. È un unico prezzo per l\'intero veicolo, da 5 a 8 passeggeri.'],
        ['Siamo più di 8. Potete aiutarci?', `Scrivici su WhatsApp (${EN_PHONE}) con i dettagli del volo, il prima possibile. Prenotando con largo anticipo, spesso possiamo organizzare due veicoli.`],
        ['Possiamo fare due fermate nella stessa città?', 'Chiedicelo prima di prenotare: ti confermiamo se è possibile e a quale prezzo.']]
    },
    late: {
      link: 'Arrivi in tarda serata e voli all\'alba',
      title: 'Transfer notturno dall\'aeroporto di Charleroi',
      description: `Atterri tardi a Charleroi o parti all'alba? Transfer privato giorno e notte, senza supplemento notturno, da ${eu(bru.small)} per Bruxelles. L'autista segue il tuo volo.`,
      h1: 'Transfer notturni e all\'alba dall\'aeroporto di Charleroi',
      lead: `Se atterri tardi all'aeroporto di Charleroi o parti molto presto, il transfer privato è disponibile giorno e notte allo stesso prezzo: ${eu(bru.small)} per Bruxelles da 1 a 4 persone. L'autista segue il tuo volo e aspetta in caso di ritardo.`,
      sections: [
        ['Quali alternative ci sono in tarda serata?', ['Gli autobus diretti per Bruxelles-Midi circolano fino a tardi, ma verifica l\'ultima partenza per la tua data. Ti portano alla stazione, non all\'hotel. Il treno è più complicato: serve prima l\'autobus A1 fino a Charleroi-Central, e in tarda serata le coincidenze sono poche o assenti.', 'Con un transfer privato, l\'orario del volo non è un problema: vai direttamente al tuo indirizzo.']],
        ['E se il mio volo è in ritardo?', ['L\'autista segue il volo e si adatta all\'orario reale di atterraggio. Non c\'è un limite di attesa né un costo aggiuntivo. Potresti dover attendere qualche minuto all\'uscita.']],
        ['Voli all\'alba da Charleroi', ['Dormi a Bruxelles, Bruges o Gand prima di un volo mattutino? Veniamo a prenderti alla porta. Indicaci l\'orario del volo e ti aiutiamo a scegliere un orario di partenza sicuro.']]
      ],
      faq: [['C\'è un supplemento notturno?', 'No. Il prezzo è lo stesso di giorno e di notte. Solo le feste di fine anno hanno un supplemento del 50% (dalle 14 del 24 dicembre a tutto il 25 dicembre, e dalle 14 del 31 dicembre a tutto il 1° gennaio).'],
        ['Posso prenotare per stasera?', `La prenotazione online richiede almeno 48 ore. Per stasera, scrivici su WhatsApp (${EN_PHONE}): se un autista è libero, ti confermiamo subito.`],
        ['Dove incontro l\'autista di notte?', 'Nello stesso posto che di giorno: davanti agli ascensori, all\'esterno dopo i tornelli. L\'autista ha un cartello con il tuo nome.']]
    },
    compare: {
      link: 'Autobus, treno o transfer privato?',
      title: 'Da Charleroi a Bruxelles: autobus, treno o transfer privato?',
      description: `Come andare dall'aeroporto di Charleroi a Bruxelles: autobus diretto da ${eu(coach)}, autobus e treno, taxi o transfer privato a ${eu(bru.small)} per veicolo. Un confronto onesto.`,
      h1: 'Dall\'aeroporto di Charleroi a Bruxelles: autobus, treno, taxi o transfer privato?',
      lead: `Il modo diretto più economico per andare dall'aeroporto di Charleroi a Bruxelles è di solito l'autobus Flibco: da ${eu(coach)} a persona, circa 55-60 minuti fino alla stazione di Bruxelles-Midi. Un transfer privato costa ${eu(bru.small)} per veicolo fino a 4 persone e ti porta alla porta.`,
      table: true,
      sections: [
        ['Quale scegliere?', ['Scegli l\'autobus se siete in uno o due, con pochi bagagli, e l\'hotel è vicino a Bruxelles-Midi.', 'Scegli il treno se vai in una città con una stazione sulla linea, come Namur, e non ti pesa cambiare con i bagagli.', `Scegli il transfer privato se viaggi con bambini, con molti bagagli, in gruppo o in tarda serata. In quattro, ${eu(bru.small)} sono circa ${eu(per(bru.small, 4))} a testa.`]],
        ['E il taxi?', ['I taxi aspettano fuori dal terminal. Chiedi il prezzo totale prima di salire, perché dipende dalla destinazione. Con un transfer privato conosci il prezzo prima di partire.']],
        ['E per Bruges e Gand?', ['Ci sono autobus diretti Flibco per Bruges (circa 2h20) e per Gand (circa 1h40). Con un transfer privato, il viaggio dura circa 1h30-1h45 per Bruges e 1h15 per Gand.']]
      ],
      faq: [['C\'è una stazione ferroviaria all\'aeroporto di Charleroi?', 'No. L\'autobus A1 collega l\'aeroporto alla stazione di Charleroi-Central. Il biglietto dell\'autobus costa 6 €, oltre a quello del treno.'],
        ['Quanto dista l\'aeroporto di Charleroi da Bruxelles?', `Circa ${bru.distanceKm} km su strada, cioè 50-60 minuti senza traffico intenso.`],
        ['L\'aeroporto di Charleroi è lo stesso di Bruxelles?', 'No. Brussels South Charleroi (CRL) e Brussels Airport a Zaventem (BRU) sono due aeroporti diversi, a circa un\'ora l\'uno dall\'altro. Controlla il codice sul biglietto.']]
    }
  },
  es: {
    family: {
      link: 'Familias y sillas infantiles',
      title: 'Traslado aeropuerto de Charleroi con sillas infantiles gratis',
      description: `Traslado privado para familias desde el aeropuerto de Charleroi con sillas infantiles y elevadores gratis. Desde ${eu(bru.small)} a Bruselas hasta 4 personas, por vehículo.`,
      h1: 'Traslado desde el aeropuerto de Charleroi con sillas infantiles',
      lead: `Sí, puedes reservar un traslado privado desde el aeropuerto de Charleroi con sillas infantiles. En Spero Navette, las sillas y los elevadores son gratis. Una familia de cuatro personas paga ${eu(bru.small)} a Bruselas o ${eu(brg.small)} a Brujas, por todo el vehículo.`,
      sections: [
        ['Cómo reservar las sillas adecuadas', ['Elige el número de sillas infantiles y de elevadores en el formulario de reserva. Después, indícanos la edad de cada niño y, si los sabes, su altura o peso, para que la silla adecuada esté ya en el vehículo.', '¿Viajas con un bebé? Indícalo en la reserva o por WhatsApp y te confirmamos la silla antes del vuelo.']],
        ['Por qué es más fácil con niños', ['El conductor te espera con un cartel con tu nombre y te ayuda con el equipaje. Vas directamente a tu puerta, sin cambiar de andén, sin escaleras con el carrito y sin un segundo trayecto desde la estación.', 'Si el vuelo se retrasa, el conductor se adapta a la hora real de aterrizaje, sin coste adicional.']]
      ],
      faq: [['¿Las sillas infantiles son realmente gratis?', 'Sí. Hasta dos sillas infantiles por vehículo, además de elevadores, están incluidas en el precio. Solo tienes que seleccionarlas al reservar.'],
        ['¿Tenéis silla para bebés?', 'Sí, una por vehículo y gratis. Indícanos la edad y el peso del bebé al reservar.'],
        ['¿Un bebé cuenta como pasajero?', 'Sí. Cada viajero necesita un asiento, así que cuenta también a bebés y niños en el número de pasajeros.'],
        ['¿Podemos llevar un carrito?', 'Sí. Avísanos al reservar para prever espacio suficiente junto a las maletas.']]
    },
    group: {
      link: 'Grupos de 5 a 8 personas',
      title: 'Minibús desde el aeropuerto de Charleroi para 5 a 8 personas',
      description: `Un solo vehículo para tu grupo de 5 a 8 desde el aeropuerto de Charleroi: ${eu(bru.large)} a Bruselas, ${eu(brg.large)} a Brujas. Precio por vehículo, equipaje incluido.`,
      h1: 'Minibús desde el aeropuerto de Charleroi para grupos de 5 a 8 personas',
      lead: `Un grupo de 5 a 8 personas puede viajar junto en un solo vehículo desde el aeropuerto de Charleroi. El precio es de ${eu(bru.large)} a Bruselas y ${eu(brg.large)} a Brujas para todo el grupo. Si sois 8, son unos ${eu(per(bru.large, 8))} o ${eu(per(brg.large, 8))} por persona.`,
      sections: [
        ['¿Compensa para un grupo?', [`Para 8 personas, un minibús privado a Bruselas cuesta unos ${eu(per(bru.large, 8))} por persona, puerta a puerta. El autobús directo cuesta desde ${eu(coach)} por persona, pero para en la estación de Bruselas-Midi y aún tienes que llegar al hotel.`, 'Cuantos más seáis, menor es la diferencia. Para dos o tres personas con poco equipaje, el autobús suele ser más barato.']],
        ['El equipaje de 8 personas', ['El equipaje está incluido en el precio. Con 7 u 8 pasajeros, el espacio no es ilimitado: indícanos cuántas maletas grandes lleváis al reservar y avísanos si hay material deportivo, carritos o sillas de ruedas.']]
      ],
      faq: [['¿El precio es por persona?', 'No. Es un precio único por todo el vehículo, de 5 a 8 pasajeros.'],
        ['Somos más de 8. ¿Podéis ayudarnos?', `Escríbenos por WhatsApp (${EN_PHONE}) con los datos del vuelo lo antes posible. Con suficiente antelación, a menudo podemos organizar dos vehículos.`],
        ['¿Podemos hacer dos paradas en la misma ciudad?', 'Pregúntanos antes de reservar: te confirmamos si es posible y a qué precio.']]
    },
    late: {
      link: 'Llegadas nocturnas y vuelos de madrugada',
      title: 'Traslado nocturno desde el aeropuerto de Charleroi',
      description: `¿Aterrizas tarde en Charleroi o sales de madrugada? Traslado privado de día y de noche, sin recargo nocturno, desde ${eu(bru.small)} a Bruselas. El conductor sigue tu vuelo.`,
      h1: 'Traslados nocturnos y de madrugada en el aeropuerto de Charleroi',
      lead: `Si aterrizas tarde en el aeropuerto de Charleroi o sales muy temprano, el traslado privado funciona de día y de noche al mismo precio: ${eu(bru.small)} a Bruselas de 1 a 4 personas. El conductor sigue tu vuelo y espera si se retrasa.`,
      sections: [
        ['¿Qué opciones hay a última hora de la noche?', ['Los autobuses directos a Bruselas-Midi circulan hasta tarde, pero comprueba la última salida de tu fecha. Te llevan a la estación, no al hotel. El tren es más complicado: primero necesitas el autobús A1 hasta Charleroi-Central, y a última hora hay pocas conexiones o ninguna.', 'Con un traslado privado, la hora del vuelo no importa: vas directamente a tu dirección.']],
        ['¿Y si mi vuelo se retrasa?', ['El conductor sigue el vuelo y se adapta a la hora real de aterrizaje. No hay límite de espera ni coste adicional. Puede que tengas que esperar unos minutos en la salida.']],
        ['Vuelos de madrugada desde Charleroi', ['¿Duermes en Bruselas, Brujas o Gante antes de un vuelo por la mañana? Te recogemos en la puerta. Dinos la hora del vuelo y te ayudamos a elegir una hora de recogida segura.']]
      ],
      faq: [['¿Hay recargo nocturno?', 'No. El precio es el mismo de día y de noche. Solo las fiestas de fin de año tienen un recargo del 50 % (desde las 14:00 del 24 de diciembre hasta el final del 25, y desde las 14:00 del 31 de diciembre hasta el final del 1 de enero).'],
        ['¿Puedo reservar para esta noche?', `La reserva en línea requiere al menos 48 horas. Para esta noche, escríbenos por WhatsApp (${EN_PHONE}): si hay un conductor libre, te lo confirmamos enseguida.`],
        ['¿Dónde me encuentro con el conductor por la noche?', 'En el mismo lugar que de día: delante de los ascensores, en el exterior después de los tornos. El conductor lleva un cartel con tu nombre.']]
    },
    compare: {
      link: '¿Autobús, tren o traslado privado?',
      title: 'De Charleroi a Bruselas: ¿autobús, tren o traslado privado?',
      description: `Cómo ir del aeropuerto de Charleroi a Bruselas: autobús directo desde ${eu(coach)}, autobús y tren, taxi o traslado privado por ${eu(bru.small)} por vehículo. Una comparación honesta.`,
      h1: 'Del aeropuerto de Charleroi a Bruselas: ¿autobús, tren, taxi o traslado privado?',
      lead: `La forma directa más barata de ir del aeropuerto de Charleroi a Bruselas suele ser el autobús Flibco: desde ${eu(coach)} por persona, unos 55-60 minutos hasta la estación de Bruselas-Midi. Un traslado privado cuesta ${eu(bru.small)} por vehículo hasta 4 personas y te lleva a tu puerta.`,
      table: true,
      sections: [
        ['¿Cuál elegir?', ['Elige el autobús si sois una o dos personas con poco equipaje y el hotel está cerca de Bruselas-Midi.', 'Elige el tren si vas a una ciudad con estación en la línea, como Namur, y no te importa hacer transbordo con el equipaje.', `Elige el traslado privado si viajas con niños, con mucho equipaje, en grupo o a última hora de la noche. Para cuatro personas, ${eu(bru.small)} son unos ${eu(per(bru.small, 4))} por persona.`]],
        ['¿Y el taxi?', ['Los taxis esperan fuera de la terminal. Pregunta el precio total antes de subir, porque depende del destino. Con un traslado privado conoces el precio antes de viajar.']],
        ['¿Y para ir a Brujas o Gante?', ['Hay autobuses directos de Flibco a Brujas (unas 2h20) y a Gante (unas 1h40). En traslado privado, el trayecto dura entre 1h30 y 1h45 a Brujas y 1h15 a Gante.']]
      ],
      faq: [['¿Hay estación de tren en el aeropuerto de Charleroi?', 'No. El autobús A1 une el aeropuerto con la estación de Charleroi-Central. El billete de autobús cuesta 6 €, además del billete de tren.'],
        ['¿A qué distancia está el aeropuerto de Charleroi de Bruselas?', `A unos ${bru.distanceKm} km por carretera, es decir, 50-60 minutos sin mucho tráfico.`],
        ['¿El aeropuerto de Charleroi es el mismo que el de Bruselas?', 'No. Brussels South Charleroi (CRL) y Brussels Airport en Zaventem (BRU) son dos aeropuertos distintos, a una hora aproximadamente uno del otro. Comprueba el código de tu billete.']]
    }
  }
};
