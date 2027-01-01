import React from 'react';
import { Link } from 'react-router-dom';
import { EN_PHONE, EN_EMAIL, EN_WHATSAPP_HREF } from '../../data/enTransfers';
import { IT_DESTINATIONS, itPath } from '../../data/itTransfers';
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '../../data/business';

export const WhyUs = () => (
  <section className="grid gap-4 sm:grid-cols-3">
    {[
      ['Prezzo fisso per veicolo', 'Un prezzo da 1 a 4 passeggeri, un altro da 5 a 8. Non a persona, senza tariffe dinamiche e senza supplemento notturno.'],
      ['Ti aspettiamo noi', 'Il tuo autista segue il tuo volo e si adatta all\'orario reale di atterraggio. Se il volo è in ritardo, potresti dover attendere qualche minuto all\'uscita.'],
      ['Punto d\'incontro semplice', 'Il tuo autista ti aspetta davanti agli ascensori, all\'esterno dopo i tornelli, con un cartello con il tuo nome, e ti aiuta con i bagagli.']
    ].map(([t, d]) => (
      <div key={t} className="bg-white rounded-lg border border-gray-200 p-5">
        <h3 className="font-semibold text-gray-900 mb-1">{t}</h3>
        <p className="text-sm text-gray-700">{d}</p>
      </div>
    ))}
  </section>
);

export const PriceTable = () => (
  <div className="overflow-x-auto">
    <table className="w-full text-left bg-white rounded-lg border border-gray-200">
      <caption className="sr-only">Prezzi dei transfer privati dall'aeroporto di Charleroi, per veicolo</caption>
      <thead className="bg-gray-50 text-sm text-gray-700">
        <tr>
          <th scope="col" className="p-3">Aeroporto di Charleroi ↔</th>
          <th scope="col" className="p-3">1–4 passeggeri</th>
          <th scope="col" className="p-3">5–8 passeggeri</th>
          <th scope="col" className="p-3 hidden sm:table-cell">Durata</th>
        </tr>
      </thead>
      <tbody>
        {IT_DESTINATIONS.map((d) => (
          <tr key={d.key} className="border-t border-gray-100">
            <th scope="row" className="p-3 font-semibold">
              <Link to={itPath(d)} className="text-spero hover:underline">{d.name}</Link>
            </th>
            <td className="p-3 font-bold">{d.small} €</td>
            <td className="p-3 font-bold">{d.large} €</td>
            <td className="p-3 text-gray-700 hidden sm:table-cell">{d.travelTime}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs text-gray-600 mt-2">Stesso prezzo in entrambe le direzioni. Prenota anche il ritorno e risparmi il 5%. Un'altra destinazione? Chiedi un preventivo via <a className="underline" href={`mailto:${EN_EMAIL}`}>e-mail</a> o <a className="underline" href={EN_WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">WhatsApp</a>.</p>
  </div>
);

export const Cancellation = () => (
  <section className="bg-white rounded-lg border border-gray-200 p-6">
    <h2 className="text-xl font-semibold mb-3">Condizioni di cancellazione</h2>
    <ul className="list-disc pl-6 space-y-1 text-gray-700">
      <li>Oltre 48 ore prima del ritiro: rimborso totale</li>
      <li>Tra 48 e 24 ore prima del ritiro: rimborso del 50%</li>
      <li>Meno di 24 ore prima del ritiro o mancata presentazione: nessun rimborso</li>
    </ul>
    <p className="mt-3 text-gray-700">
      <strong>L'andata e ritorno</strong> si prenota come un unico pacchetto a prezzo scontato. Se uno dei due transfer viene
      cancellato a meno di 24 ore dal ritiro, o in caso di mancata presentazione, l'intero andata e ritorno non è rimborsabile.
    </p>
  </section>
);

export const itFaq = [
  ['Il prezzo è a persona o per veicolo?', 'Per veicolo. Un prezzo da 1 a 4 passeggeri, un altro da 5 a 8 passeggeri, bagagli inclusi.'],
  ['Cosa succede se il mio volo è in ritardo?', 'Il tuo autista segue il volo e si adatta all\'orario reale di atterraggio, senza limite di attesa e senza costi aggiuntivi. Se il volo è in ritardo, potresti dover attendere qualche minuto il tuo autista all\'uscita.'],
  ['Dove incontro il mio autista?', 'All\'aeroporto di Charleroi, davanti agli ascensori, all\'esterno dopo i tornelli. Il tuo autista ha un cartello con il tuo nome e ti contatta per telefono o SMS.'],
  ['C\'è un supplemento notturno?', 'No. Il prezzo è lo stesso di giorno e di notte. Solo le feste di fine anno hanno un supplemento del 50%: dalle 14:00 del 24 dicembre a tutto il 25 dicembre, e dalle 14:00 del 31 dicembre a tutto il 1° gennaio.'],
  ['C\'è uno sconto per l\'andata e ritorno?', 'Sì. Prenota insieme il transfer di arrivo e quello di partenza e risparmi il 5% sul totale.'],
  ['Posso prenotare all\'ultimo minuto?', `Scrivici su WhatsApp (${EN_PHONE}): se un autista è libero, ti confermiamo subito. Prenotando almeno 48 ore prima, l'autista è garantito.`],
  ['Potete portarmi in un\'altra destinazione?', `Sì, ovunque in Belgio e nei paesi vicini su richiesta. Inviaci i dettagli via e-mail (${EN_EMAIL}) o WhatsApp (${EN_PHONE}) per un preventivo a prezzo fisso.`],
  ['Come si paga?', 'Online con carta al momento della prenotazione (Visa, Mastercard e altre carte accettate dal nostro fornitore di pagamenti Stripe). Ricevi subito un\'e-mail di conferma.'],
  ['Fornite seggiolini per bambini?', 'Sì, gratuitamente: fino a due seggiolini per veicolo, più i rialzi. Basta selezionarli al momento della prenotazione.'],
  ['Parlate italiano?', 'Sì, puoi scriverci in italiano su WhatsApp o via e-mail.']
];

export const Faq = ({ extra = [] }) => (
  <section>
    <h2 className="text-2xl font-semibold mb-4">Domande frequenti</h2>
    <div className="space-y-3">
      {[...extra, ...itFaq].map(([q, a]) => (
        <details key={q} className="bg-white rounded-lg border border-gray-200 p-4">
          <summary className="font-medium cursor-pointer">{q}</summary>
          <p className="mt-2 text-gray-700">{a}</p>
        </details>
      ))}
    </div>
  </section>
);

export const faqJsonLd = (extra = []) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage: 'it',
  mainEntity: [...extra, ...itFaq].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
});

export const RatingLine = () => (
  <p className="text-sm text-gray-800"><span className="text-yellow-500">★★★★★</span> <strong>{GOOGLE_RATING}/5 su Google</strong> · {GOOGLE_REVIEW_COUNT} recensioni</p>
);
