import React from 'react';
import { COACH, ONE_TRAIN, CITY_FAQ, TRANSIT_CHECKED, AIRPORT_BUS_PRICE } from '../../data/transitInfo';
import { aCity } from '../../data/itTransfers';

const eur = (lang, n) => {
  const s = Number.isInteger(n) ? String(n) : n.toFixed(2);
  return lang === 'en' ? `€${s}` : `${s.replace('.', ',')} €`;
};

// Une phrase complète et autonome : prix, durée, ce qui est compris
export const answerText = (lang, d) => ({
  en: `A private transfer from Charleroi Airport (CRL) to ${d.name} costs €${d.small} per vehicle for 1 to 4 passengers and €${d.large} for 5 to 8, with luggage and child seats included. The drive takes about ${d.travelTime}, door to door.`,
  it: `Un transfer privato dall'aeroporto di Charleroi (CRL) ${aCity(d.name)} costa ${d.small} € per veicolo da 1 a 4 passeggeri e ${d.large} € da 5 a 8, con bagagli e seggiolini per bambini inclusi. Il viaggio dura circa ${d.travelTime}, porta a porta.`,
  es: `Un traslado privado del aeropuerto de Charleroi (CRL) a ${d.name} cuesta ${d.small} € por vehículo de 1 a 4 pasajeros y ${d.large} € de 5 a 8, con equipaje y sillas infantiles incluidos. El trayecto dura unos ${d.travelTime}, puerta a puerta.`,
  pt: `Um transfer privado do aeroporto de Charleroi (CRL) para ${d.name} custa ${d.small} € por veículo de 1 a 4 passageiros e ${d.large} € de 5 a 8, com bagagem e cadeiras de criança incluídas. A viagem dura cerca de ${d.travelTime}, porta a porta.`
}[lang]);

const directQuestion = (lang, d) => {
  const c = COACH[d.key];
  const one = ONE_TRAIN.includes(d.key);
  const q = {
    en: `Is there a direct bus or train from Charleroi Airport to ${d.name}?`,
    it: `C'è un autobus o un treno diretto dall'aeroporto di Charleroi ${aCity(d.name)}?`,
    es: `¿Hay autobús o tren directo del aeropuerto de Charleroi a ${d.name}?`,
    pt: `Há autocarro ou comboio direto do aeroporto de Charleroi para ${d.name}?`
  }[lang];
  const coach = c ? {
    en: `There is a direct Flibco coach (about ${c.time}); check the timetable for your date. `,
    it: `C'è un autobus diretto Flibco (circa ${c.time}); verifica gli orari per la tua data. `,
    es: `Hay un autobús directo de Flibco (unos ${c.time}); consulta los horarios de tu fecha. `,
    pt: `Há um autocarro direto da Flibco (cerca de ${c.time}); consulte os horários para a sua data. `
  }[lang] : { en: 'We know of no direct coach. ', it: 'Non ci risulta alcun autobus diretto. ', es: 'No nos consta ningún autobús directo. ', pt: 'Não temos conhecimento de nenhum autocarro direto. ' }[lang];
  const train = {
    en: `There is no train station at the airport: you first take bus A1 to Charleroi-Central, then ${one ? 'a train' : 'at least two trains'}.`,
    it: `In aeroporto non c'è una stazione ferroviaria: prima si prende l'autobus A1 fino a Charleroi-Central, poi ${one ? 'un treno' : 'almeno due treni'}.`,
    es: `En el aeropuerto no hay estación de tren: primero se toma el autobús A1 hasta Charleroi-Central y luego ${one ? 'un tren' : 'al menos dos trenes'}.`,
    pt: `No aeroporto não há estação de comboios: primeiro apanha-se o autocarro A1 até Charleroi-Central e depois ${one ? 'um comboio' : 'pelo menos dois comboios'}.`
  }[lang];
  return [q, coach + train];
};

export const cityFaq = (lang, d) => [directQuestion(lang, d), ...CITY_FAQ[lang][d.key]];

const T = {
  en: {
    h: (d) => `Coach, train or private transfer to ${d.name}?`, cols: ['Option', 'Travel time', 'Price', 'Takes you to'],
    priv: 'Private transfer', door: 'Your address', perVeh: 'per vehicle', coach: 'Direct coach (Flibco)', from: 'from', pp: 'per person', varies: 'varies by date, per person',
    train: (n) => `Bus A1 + ${n === 1 ? 'train' : 'two or more trains'}`, depends: 'depends on connections', rail: (p) => `${p} airport bus + train ticket`, station: 'The station',
    advice: (c) => c
      ? 'Travelling alone or as a couple with light luggage, in the daytime? The coach is usually cheaper. A private transfer makes sense for families, groups, late arrivals, or to go straight to your door.'
      : 'Travelling alone with light luggage, in the daytime? The train is usually cheaper. A private transfer makes sense for families, groups, late arrivals, or to avoid the changes.',
    checked: 'Coach and airport bus details checked in', on: 'on', and: 'and', change: 'They may change.'
  },
  it: {
    h: (d) => `Autobus, treno o transfer privato per ${d.name}?`, cols: ['Opzione', 'Durata', 'Prezzo', 'Ti porta a'],
    priv: 'Transfer privato', door: 'Il tuo indirizzo', perVeh: 'per veicolo', coach: 'Autobus diretto (Flibco)', from: 'da', pp: 'a persona', varies: 'variabile secondo la data, a persona',
    train: (n) => `Autobus A1 + ${n === 1 ? 'treno' : 'due o più treni'}`, depends: 'secondo le coincidenze', rail: (p) => `${p} autobus dell'aeroporto + biglietto del treno`, station: 'La stazione',
    advice: (c) => c
      ? 'Viaggi da solo o in coppia, di giorno e con pochi bagagli? L\'autobus di solito costa meno. Il transfer privato conviene a famiglie e gruppi, per chi arriva tardi o vuole arrivare direttamente alla porta.'
      : 'Viaggi da solo, di giorno e con pochi bagagli? Il treno di solito costa meno. Il transfer privato conviene a famiglie e gruppi, per chi arriva tardi o vuole evitare i cambi.',
    checked: 'Dati su autobus diretto e autobus dell\'aeroporto verificati a', on: 'su', and: 'e', change: 'Possono cambiare.'
  },
  es: {
    h: (d) => `¿Autobús, tren o traslado privado a ${d.name}?`, cols: ['Opción', 'Duración', 'Precio', 'Te lleva a'],
    priv: 'Traslado privado', door: 'Tu dirección', perVeh: 'por vehículo', coach: 'Autobús directo (Flibco)', from: 'desde', pp: 'por persona', varies: 'varía según la fecha, por persona',
    train: (n) => `Autobús A1 + ${n === 1 ? 'tren' : 'dos o más trenes'}`, depends: 'según las conexiones', rail: (p) => `${p} autobús del aeropuerto + billete de tren`, station: 'La estación',
    advice: (c) => c
      ? '¿Viajas solo o en pareja, de día y con poco equipaje? El autobús suele ser más barato. El traslado privado compensa para familias y grupos, si llegas tarde o si quieres ir directamente a tu puerta.'
      : '¿Viajas solo, de día y con poco equipaje? El tren suele ser más barato. El traslado privado compensa para familias y grupos, si llegas tarde o si quieres evitar los transbordos.',
    checked: 'Datos del autobús directo y del autobús del aeropuerto comprobados en', on: 'en', and: 'y', change: 'Pueden cambiar.'
  },
  pt: {
    h: (d) => `Autocarro, comboio ou transfer privado para ${d.name}?`, cols: ['Opção', 'Duração', 'Preço', 'Leva-o até'],
    priv: 'Transfer privado', door: 'À sua morada', perVeh: 'por veículo', coach: 'Autocarro direto (Flibco)', from: 'desde', pp: 'por pessoa', varies: 'varia consoante a data, por pessoa',
    train: (n) => `Autocarro A1 + ${n === 1 ? 'comboio' : 'dois ou mais comboios'}`, depends: 'consoante as ligações', rail: (p) => `${p} autocarro do aeroporto + bilhete de comboio`, station: 'À estação',
    advice: (c) => c
      ? 'Viaja sozinho ou a dois, de dia e com pouca bagagem? O autocarro costuma ser mais barato. O transfer privado compensa para famílias e grupos, se chegar tarde ou se quiser ir diretamente até à sua porta.'
      : 'Viaja sozinho, de dia e com pouca bagagem? O comboio costuma ser mais barato. O transfer privado compensa para famílias e grupos, se chegar tarde ou se quiser evitar as mudanças.',
    checked: 'Dados do autocarro direto e do autocarro do aeroporto verificados em', on: 'em', and: 'e', change: 'Podem mudar.'
  }
};

export const Answer = ({ lang, d }) => <p className="text-lg text-gray-900 max-w-3xl">{answerText(lang, d)}</p>;

export const TransitTable = ({ lang, d, title }) => {
  const t = T[lang];
  const c = COACH[d.key];
  const rows = [
    [t.priv, d.travelTime, `${eur(lang, d.small)} (1–4) · ${eur(lang, d.large)} (5–8) ${t.perVeh}`, t.door],
    c && [t.coach, c.time, c.from ? `${t.from} ${eur(lang, c.from)} ${t.pp}` : t.varies, c.stop[lang]],
    [t.train(ONE_TRAIN.includes(d.key) ? 1 : 2), t.depends, t.rail(eur(lang, AIRPORT_BUS_PRICE)), t.station]
  ].filter(Boolean);
  return (
    <section>
      <h2 className="text-2xl font-semibold mb-3">{title || t.h(d)}</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm sm:text-base bg-white rounded-lg border border-gray-200">
          <thead className="bg-gray-50 text-sm text-gray-700"><tr>{t.cols.map((x) => <th key={x} scope="col" className="p-3">{x}</th>)}</tr></thead>
          <tbody>
            {rows.map(([a, ...rest]) => (
              <tr key={a} className="border-t border-gray-100 align-top">
                <th scope="row" className="p-3 font-semibold">{a}</th>
                {rest.map((x, i) => <td key={i} className="p-3 text-gray-700">{x.charAt(0).toUpperCase() + x.slice(1)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-gray-700 mt-3">{t.advice(c)}</p>
      <p className="text-xs text-gray-600 mt-2">
        {t.checked} {TRANSIT_CHECKED[lang]} {t.on} <a className="underline" href="https://www.flibco.com" target="_blank" rel="noopener noreferrer">flibco.com</a> {t.and} <a className="underline" href="https://www.belgiantrain.be" target="_blank" rel="noopener noreferrer">belgiantrain.be</a>. {t.change}
      </p>
    </section>
  );
};
