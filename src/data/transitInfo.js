// Comparatif transports depuis l'aéroport de Charleroi + questions propres à chaque ville (EN / IT / ES).
// Bus : durées et liaisons relevées sur flibco.com ; billet de bus A1 (6 €) sur belgiantrain.be. Relevé : janvier 2027.
// À revérifier une ou deux fois par an.
export const TRANSIT_CHECKED = { en: 'January 2027', it: 'gennaio 2027', es: 'enero de 2027', pt: 'janeiro de 2027' };
export const AIRPORT_BUS_PRICE = 6;

// Bus directs Flibco depuis l'aéroport (les prix varient selon la date ; « from » seulement s'il est publié)
export const COACH = {
  brussels: { time: '55–60 min', from: 14.99, stop: { en: 'Brussels-Midi station', it: 'stazione di Bruxelles-Midi', es: 'estación de Bruselas-Midi', pt: 'estação de Bruxelas-Midi' } },
  bruges: { time: '2h20', stop: { en: 'a coach stop in Bruges', it: 'fermata dell\'autobus a Bruges', es: 'parada de autobús en Brujas', pt: 'paragem de autocarro em Bruges' } },
  ghent: { time: '1h40', stop: { en: 'near Gent-Sint-Pieters station', it: 'vicino alla stazione Gent-Sint-Pieters', es: 'cerca de la estación Gent-Sint-Pieters', pt: 'perto da estação Gent-Sint-Pieters' } },
  antwerp: { time: '1h45', stop: { en: 'a coach stop in Antwerp', it: 'fermata dell\'autobus ad Anversa', es: 'parada de autobús en Amberes' } },
  luxembourg: { time: '2h30', from: 20.5, stop: { en: 'Bouillon P+R, Luxembourg', it: 'P+R Bouillon, Lussemburgo', es: 'P+R Bouillon, Luxemburgo' } }
};
// Destinations avec un seul train après le bus A1 (sinon : au moins deux trains)
export const ONE_TRAIN = ['brussels', 'namur'];

// Deux questions propres à chaque ville
export const CITY_FAQ = {
  en: {
    brussels: [['Can you drop me at Brussels-Midi station for a Eurostar?', 'Yes. Brussels-Midi is covered by the Brussels price. Allow a comfortable margin: traffic on the Brussels ring can be heavy at rush hour.'],
      ['Is the price the same everywhere in Brussels?', 'Yes, for any address in the 19 municipalities of Brussels. For Brussels Airport (Zaventem) or towns outside Brussels, ask us for a fixed price.']],
    bruges: [['Can the car reach my hotel in the old town of Bruges?', 'In most cases, yes. Some streets have restricted access; your driver then stops as close as possible to the entrance.'],
      ['Can you take us to the Zeebrugge cruise terminal?', 'Yes, on request. Send us the name of your ship and your flight times on WhatsApp and we give you a fixed price.']],
    ghent: [['Is the coach stop close to the historic centre of Ghent?', 'Not quite. The coach stops near Gent-Sint-Pieters station, so you still need a tram or a taxi to the old centre. A private transfer goes to your address.'],
      ['Can you reach hotels in the car-free zone of Ghent?', 'Your driver uses the permitted access routes and drops you as close as possible to your hotel.']],
    antwerp: [['Can you drop me at the port of Antwerp?', 'Yes. The port is very large, so give us the exact quay or company address when you book.'],
      ['Should I allow extra time from Antwerp to Charleroi Airport?', 'Yes, especially at rush hour: the route uses both the Antwerp and the Brussels ring roads. We advise you on the pick-up time.']],
    namur: [['Can you take us to a holiday home near Namur?', 'Yes. Outside the city, send us the address first and we confirm a fixed price before you book.'],
      ['Is Namur a good base for the Ardennes?', 'Yes. It lies where the Sambre meets the Meuse, and Dinant is about half an hour further south.']],
    pairidaiza: [['Can you bring us back to the airport after our visit?', 'Yes. Book both trips together and save 5%. Choose a pick-up time that leaves you enough time before your flight.'],
      ['Are there child seats for the trip to Pairi Daiza?', 'Yes, child seats and booster seats are free. Select them when you book and tell us the children\'s ages.']],
    dinant: [['Can you drop us at a holiday home outside Dinant?', 'Yes. Give us the exact address when you book. For villages further away, ask us to confirm the price first.'],
      ['Can we go to Dinant late in the evening?', 'Yes. We drive day and night, which is useful when there are no more train connections via Namur.']],
    waterloo: [['Can I go straight to the Waterloo battlefield?', 'Yes. Give the Memorial 1815 as your address. It is just south of the town, near the Lion\'s Mound.'],
      ['Can you wait during my visit to the battlefield?', 'The transfer is a drop-off only. If you would like your driver to wait and then take you on, you pay for the next journey plus €60 per hour of waiting. Ask us for a quote on WhatsApp.']],
    lln: [['I am arriving with several large suitcases. Is that a problem?', 'No, but tell us how many you have when you book, so that we send a suitable vehicle.'],
      ['Can you take me directly to my student residence?', 'Yes. The centre of Louvain-la-Neuve is pedestrian, so your driver stops at the nearest point a car can reach.']],
    durbuy: [['Do I need to hire a car in Durbuy?', 'Not for the old town, which is small and easy to walk. To explore the Ardennes every day, a car is more practical.'],
      ['Can you drive to a cottage in the countryside?', 'Yes. Send us the exact address or a map location, because some country houses are hard to find.']],
    leuven: [['Can you take me to my student residence in Leuven?', 'Yes. Give us the full address and your driver stops as close as the traffic rules allow.'],
      ['Can I book if my flight lands in the evening?', 'Yes, at the same price as during the day. Check with your residence how to collect your key late in the evening.']],
    liege: [['Is the price the same for Seraing, Herstal or Ans?', 'Yes, these towns are included in the Liège price. For other towns, ask us to confirm it first.'],
      ['Do you also serve Liège Airport?', 'Yes, on request. Send us your flight details and we give you a fixed price.']],
    spa: [['When should I book for the Belgian Grand Prix?', 'As soon as you have your flights. Demand is very high on race weekends and the number of vehicles is limited.'],
      ['Can you drop us right at the circuit gates?', 'It depends on the traffic plan for the event. Your driver goes as close as the police and organisers allow.']],
    luxembourg: [['Is the coach cheaper than a private transfer to Luxembourg?', 'Yes, for one or two people. A private transfer makes sense for a family or a group, or if you need to reach an exact address.'],
      ['Can you drive to other towns in Luxembourg?', 'Yes, on request. The price shown is for Luxembourg City and its immediate surroundings.']]
  },
  it: {
    brussels: [['Potete lasciarmi alla stazione di Bruxelles-Midi per prendere l\'Eurostar?', 'Sì. Bruxelles-Midi è inclusa nel prezzo per Bruxelles. Prevedi un buon margine: nelle ore di punta la tangenziale può essere molto trafficata.'],
      ['Il prezzo è lo stesso in tutta Bruxelles?', 'Sì, per qualsiasi indirizzo nei 19 comuni di Bruxelles. Per l\'aeroporto di Zaventem o per le località fuori Bruxelles, chiedici un prezzo fisso.']],
    bruges: [['L\'auto può arrivare al mio hotel nel centro storico di Bruges?', 'Nella maggior parte dei casi sì. Alcune strade hanno un accesso limitato: in quel caso l\'autista si ferma il più vicino possibile all\'ingresso.'],
      ['Potete portarci al terminal crociere di Zeebrugge?', 'Sì, su richiesta. Inviaci su WhatsApp il nome della nave e gli orari dei voli: ti diamo un prezzo fisso.']],
    ghent: [['La fermata dell\'autobus è vicina al centro storico di Gand?', 'Non proprio. L\'autobus si ferma vicino alla stazione Gent-Sint-Pieters: per il centro serve ancora un tram o un taxi. Il transfer privato arriva al tuo indirizzo.'],
      ['Potete raggiungere gli hotel nella zona pedonale di Gand?', 'L\'autista usa gli accessi autorizzati e ti lascia il più vicino possibile all\'hotel.']],
    antwerp: [['Potete lasciarmi al porto di Anversa?', 'Sì. Il porto è molto grande: indicaci il molo o l\'indirizzo esatto dell\'azienda quando prenoti.'],
      ['Serve più tempo per andare da Anversa all\'aeroporto di Charleroi?', 'Sì, soprattutto nelle ore di punta: si passa dalle tangenziali di Anversa e di Bruxelles. Ti consigliamo noi l\'orario di partenza.']],
    namur: [['Potete portarci in una casa vacanza vicino a Namur?', 'Sì. Fuori città, inviaci prima l\'indirizzo: ti confermiamo un prezzo fisso prima della prenotazione.'],
      ['Namur è una buona base per visitare le Ardenne?', 'Sì. Si trova dove la Sambre incontra la Mosa, e Dinant è a circa mezz\'ora più a sud.']],
    pairidaiza: [['Potete riportarci in aeroporto dopo la visita?', 'Sì. Prenota insieme andata e ritorno e risparmi il 5%. Scegli un orario che ti lasci abbastanza tempo prima del volo.'],
      ['Ci sono seggiolini per il viaggio a Pairi Daiza?', 'Sì, seggiolini e rialzi sono gratuiti. Selezionali quando prenoti e indicaci l\'età dei bambini.']],
    dinant: [['Potete lasciarci in una casa vacanza fuori Dinant?', 'Sì. Indicaci l\'indirizzo esatto quando prenoti. Per i paesi più lontani, chiedici prima di confermare il prezzo.'],
      ['Possiamo andare a Dinant in tarda serata?', 'Sì. Viaggiamo giorno e notte: è utile quando non ci sono più coincidenze dei treni via Namur.']],
    waterloo: [['Posso andare direttamente al campo di battaglia di Waterloo?', 'Sì. Indica come indirizzo il Memoriale 1815: si trova appena a sud della città, vicino alla Collina del Leone.'],
      ['L\'autista può aspettare durante la visita?', 'Il transfer comprende solo l\'accompagnamento. Se vuoi che l\'autista aspetti e poi ti porti altrove, paghi il tragitto successivo più 60 € per ogni ora di attesa. Chiedici un preventivo su WhatsApp.']],
    lln: [['Arrivo con diverse valigie grandi. È un problema?', 'No, ma indicaci quante sono quando prenoti, così mandiamo un veicolo adatto.'],
      ['Potete portarmi direttamente alla mia residenza studentesca?', 'Sì. Il centro di Louvain-la-Neuve è pedonale: l\'autista si ferma nel punto più vicino raggiungibile in auto.']],
    durbuy: [['Devo noleggiare un\'auto a Durbuy?', 'Non per il centro storico, che è piccolo e si visita a piedi. Per girare le Ardenne ogni giorno, un\'auto è più comoda.'],
      ['Arrivate anche a un cottage in campagna?', 'Sì. Inviaci l\'indirizzo esatto o la posizione sulla mappa, perché alcune case sono difficili da trovare.']],
    leuven: [['Potete portarmi alla mia residenza studentesca a Lovanio?', 'Sì. Indicaci l\'indirizzo completo: l\'autista si ferma il più vicino possibile, secondo le regole del traffico.'],
      ['Posso prenotare se il mio volo atterra di sera?', 'Sì, allo stesso prezzo del giorno. Verifica con la residenza come ritirare la chiave in tarda serata.']],
    liege: [['Il prezzo è lo stesso per Seraing, Herstal o Ans?', 'Sì, questi comuni sono inclusi nel prezzo per Liegi. Per altre località, chiedici prima conferma.'],
      ['Servite anche l\'aeroporto di Liegi?', 'Sì, su richiesta. Inviaci i dettagli del volo e ti diamo un prezzo fisso.']],
    spa: [['Quando conviene prenotare per il Gran Premio del Belgio?', 'Appena hai i voli. Nei weekend di gara la richiesta è molto alta e i veicoli sono limitati.'],
      ['Potete lasciarci proprio davanti al circuito?', 'Dipende dal piano del traffico dell\'evento. L\'autista arriva fin dove polizia e organizzatori lo permettono.']],
    luxembourg: [['L\'autobus costa meno di un transfer privato per Lussemburgo?', 'Sì, per una o due persone. Il transfer privato conviene a una famiglia o a un gruppo, o se devi raggiungere un indirizzo preciso.'],
      ['Andate anche in altre località del Lussemburgo?', 'Sì, su richiesta. Il prezzo indicato vale per la città di Lussemburgo e i suoi immediati dintorni.']]
  },
  es: {
    brussels: [['¿Podéis dejarme en la estación de Bruselas-Midi para tomar el Eurostar?', 'Sí. Bruselas-Midi está incluida en el precio de Bruselas. Calcula un buen margen: en hora punta la circunvalación puede estar muy cargada.'],
      ['¿El precio es el mismo en toda Bruselas?', 'Sí, para cualquier dirección de los 19 municipios de Bruselas. Para el aeropuerto de Zaventem o localidades fuera de Bruselas, pídenos un precio fijo.']],
    bruges: [['¿El coche puede llegar a mi hotel en el casco histórico de Brujas?', 'En la mayoría de los casos, sí. Algunas calles tienen acceso restringido: entonces el conductor para lo más cerca posible de la entrada.'],
      ['¿Podéis llevarnos a la terminal de cruceros de Zeebrugge?', 'Sí, bajo petición. Envíanos por WhatsApp el nombre del barco y los horarios de tus vuelos y te damos un precio fijo.']],
    ghent: [['¿La parada del autobús está cerca del centro histórico de Gante?', 'No del todo. El autobús para cerca de la estación Gent-Sint-Pieters, así que aún necesitas un tranvía o un taxi hasta el centro. El traslado privado llega a tu dirección.'],
      ['¿Podéis llegar a los hoteles de la zona peatonal de Gante?', 'El conductor utiliza los accesos autorizados y te deja lo más cerca posible del hotel.']],
    antwerp: [['¿Podéis dejarme en el puerto de Amberes?', 'Sí. El puerto es muy grande: indícanos el muelle o la dirección exacta de la empresa al reservar.'],
      ['¿Hay que prever más tiempo de Amberes al aeropuerto de Charleroi?', 'Sí, sobre todo en hora punta: la ruta pasa por las circunvalaciones de Amberes y de Bruselas. Te aconsejamos la hora de recogida.']],
    namur: [['¿Podéis llevarnos a una casa rural cerca de Namur?', 'Sí. Fuera de la ciudad, envíanos antes la dirección y te confirmamos un precio fijo antes de reservar.'],
      ['¿Es Namur una buena base para visitar las Ardenas?', 'Sí. Está donde el Sambre se une al Mosa, y Dinant queda a una media hora más al sur.']],
    pairidaiza: [['¿Podéis llevarnos de vuelta al aeropuerto después de la visita?', 'Sí. Reserva juntas la ida y la vuelta y ahorra un 5 %. Elige una hora que te deje tiempo suficiente antes del vuelo.'],
      ['¿Hay sillas infantiles para el viaje a Pairi Daiza?', 'Sí, las sillas y los elevadores son gratuitos. Selecciónalos al reservar e indícanos la edad de los niños.']],
    dinant: [['¿Podéis dejarnos en una casa rural fuera de Dinant?', 'Sí. Danos la dirección exacta al reservar. Para pueblos más alejados, pídenos antes que confirmemos el precio.'],
      ['¿Podemos ir a Dinant a última hora de la noche?', 'Sí. Viajamos de día y de noche, algo útil cuando ya no quedan conexiones de tren vía Namur.']],
    waterloo: [['¿Puedo ir directamente al campo de batalla de Waterloo?', 'Sí. Indica como dirección el Memorial 1815: está justo al sur de la ciudad, junto a la Colina del León.'],
      ['¿El conductor puede esperar durante la visita?', 'El traslado incluye solo el trayecto. Si quieres que el conductor espere y después te lleve a otro lugar, pagas el siguiente trayecto más 60 € por hora de espera. Pídenos un presupuesto por WhatsApp.']],
    lln: [['Llego con varias maletas grandes. ¿Es un problema?', 'No, pero indícanos cuántas son al reservar para que enviemos un vehículo adecuado.'],
      ['¿Podéis llevarme directamente a mi residencia de estudiantes?', 'Sí. El centro de Louvain-la-Neuve es peatonal: el conductor para en el punto más cercano al que puede llegar un coche.']],
    durbuy: [['¿Necesito alquilar un coche en Durbuy?', 'No para el casco antiguo, que es pequeño y se recorre a pie. Para explorar las Ardenas cada día, un coche es más práctico.'],
      ['¿Llegáis hasta una casa rural en el campo?', 'Sí. Envíanos la dirección exacta o la ubicación en el mapa, porque algunas casas son difíciles de encontrar.']],
    leuven: [['¿Podéis llevarme a mi residencia de estudiantes en Lovaina?', 'Sí. Danos la dirección completa y el conductor para lo más cerca que permitan las normas de tráfico.'],
      ['¿Puedo reservar si mi vuelo aterriza por la noche?', 'Sí, al mismo precio que de día. Consulta con tu residencia cómo recoger la llave a última hora.']],
    liege: [['¿El precio es el mismo para Seraing, Herstal o Ans?', 'Sí, estos municipios están incluidos en el precio de Lieja. Para otras localidades, pídenos antes confirmación.'],
      ['¿También vais al aeropuerto de Lieja?', 'Sí, bajo petición. Envíanos los datos de tu vuelo y te damos un precio fijo.']],
    spa: [['¿Cuándo conviene reservar para el Gran Premio de Bélgica?', 'En cuanto tengas los vuelos. Los fines de semana de carreras hay mucha demanda y los vehículos son limitados.'],
      ['¿Podéis dejarnos en la misma puerta del circuito?', 'Depende del plan de tráfico del evento. El conductor llega hasta donde permitan la policía y los organizadores.']],
    luxembourg: [['¿El autobús es más barato que un traslado privado a Luxemburgo?', 'Sí, para una o dos personas. El traslado privado compensa para una familia o un grupo, o si necesitas llegar a una dirección concreta.'],
      ['¿Vais a otras localidades de Luxemburgo?', 'Sí, bajo petición. El precio indicado es para la ciudad de Luxemburgo y sus alrededores inmediatos.']]
  },
  // Português: só as cidades com página própria
  pt: {
    brussels: [['Podem deixar-me na estação de Bruxelas-Midi para apanhar o Eurostar?', 'Sim. Bruxelas-Midi está incluída no preço de Bruxelas. Preveja uma boa margem: nas horas de ponta, a circular pode estar muito congestionada.'],
      ['O preço é o mesmo em toda a cidade de Bruxelas?', 'Sim, para qualquer morada nos 19 municípios de Bruxelas. Para o aeroporto de Zaventem ou localidades fora de Bruxelas, peça-nos um preço fixo.']],
    bruges: [['O carro consegue chegar ao meu hotel no centro histórico de Bruges?', 'Na maioria dos casos, sim. Algumas ruas têm acesso condicionado: nesse caso, o motorista para o mais perto possível da entrada.'],
      ['Podem levar-nos ao terminal de cruzeiros de Zeebrugge?', 'Sim, a pedido. Envie-nos por WhatsApp o nome do navio e os horários dos voos e damos-lhe um preço fixo.']],
    ghent: [['A paragem do autocarro fica perto do centro histórico de Gante?', 'Não propriamente. O autocarro para perto da estação Gent-Sint-Pieters, por isso ainda precisa de um elétrico ou de um táxi até ao centro. O transfer privado vai até à sua morada.'],
      ['Conseguem chegar aos hotéis da zona pedonal de Gante?', 'O motorista utiliza os acessos autorizados e deixa-o o mais perto possível do hotel.']]
  }
};
