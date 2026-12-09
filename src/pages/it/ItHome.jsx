import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import EnBookingForm from '../../components/en/EnBookingForm';
import { EN_PHONE, EN_PHONE_HREF, EN_WHATSAPP_HREF } from '../../data/enTransfers';
import { IT_DESTINATIONS, itPath } from '../../data/itTransfers';
import { WhyUs, PriceTable, Cancellation, Faq, faqJsonLd } from './ItShared';

const ItHome = () => (
  <>
    <SEO
      title="Transfer privato dall'aeroporto di Charleroi"
      description="Transfer privato dall'aeroporto di Charleroi (CRL) a Bruxelles, Bruges, Gand, Anversa e Namur. Prezzo fisso per veicolo, autista che ti aspetta, nessun supplemento notturno, -5% sull'andata e ritorno."
      keywords="transfer aeroporto Charleroi, navetta Charleroi Bruxelles, aeroporto Charleroi Bruxelles, taxi aeroporto Charleroi, transfer privato Belgio"
      canonicalUrl="https://spero-navette.be/it"
      alternates={{ en: 'https://spero-navette.be/en', it: 'https://spero-navette.be/it', es: 'https://spero-navette.be/es' }}
      isEnglish
    >
      <html lang="it" />
      <script type="application/ld+json">{JSON.stringify(faqJsonLd())}</script>
    </SEO>

    <div className="max-w-6xl mx-auto py-8 space-y-12">
      <header className="text-center max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Il tuo autista privato dall'aeroporto di Charleroi
        </h1>
        <p className="text-lg text-gray-700">
          Prezzo fisso per veicolo per Bruxelles, Bruges, Gand, Anversa e Namur. Il tuo autista ti aspetta con un cartello
          con il tuo nome, anche se il volo è in ritardo.
        </p>
        <a href="#book" className="inline-block mt-6 px-8 py-3 rounded-md bg-spero text-white font-semibold">Prenota il tuo transfer</a>
        <p className="mt-2 text-sm font-semibold text-gray-800">Prenota almeno 48 ore prima: autista garantito.</p>
        <p className="mt-3 text-sm text-gray-700">
          Parliamo italiano: scrivici su <a className="underline" href={EN_WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">WhatsApp</a>.
        </p>
      </header>

      <WhyUs />

      <section className="max-w-3xl mx-auto text-gray-700 space-y-3">
        <h2 className="text-2xl font-semibold text-gray-900">Un transfer privato dall'aeroporto di Charleroi (CRL)</h2>
        <p>
          L'aeroporto di Bruxelles-Charleroi dista circa 70 km da Bruxelles e tra 40 e 150 km dalle principali città del Belgio.
          Con i mezzi pubblici di solito servono un autobus fino alla stazione di Charleroi-Central e uno o due treni, con le valigie.
        </p>
        <p>
          Spero Navette è un'azienda locale di navette aeroportuali con sede vicino a Charleroi. Il tuo autista ti accoglie
          all'aeroporto e ti porta direttamente al tuo hotel, appartamento o ufficio, e poi di nuovo in aeroporto per il volo di ritorno.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Prezzi</h2>
        <PriceTable />
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {IT_DESTINATIONS.map((d) => (
          <Link key={d.key} to={itPath(d)} className="block bg-white rounded-lg border border-gray-200 p-5 hover:border-spero">
            <h3 className="font-semibold text-lg text-gray-900">Aeroporto di Charleroi → {d.name}</h3>
            <p className="text-sm text-gray-700 mt-1">{d.travelTime} · da {d.small} € per veicolo</p>
          </Link>
        ))}
      </section>

      <section id="book" className="bg-white rounded-lg shadow-lg border border-gray-100 p-6 md:p-8 scroll-mt-24">
        <h2 className="text-2xl font-semibold mb-6">Prenota il tuo transfer</h2>
        <EnBookingForm lang="it" />
      </section>

      <Cancellation />
      <Faq />

      <p className="text-center text-gray-700">
        Domande? Chiamaci al <a className="text-spero underline" href={EN_PHONE_HREF}>{EN_PHONE}</a>.
      </p>
    </div>
  </>
);

export default ItHome;
