import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import SEO from '../../components/SEO';
import NeedLinks from '../../components/en/NeedLinks';
import EnBookingForm from '../../components/en/EnBookingForm';
import { Answer, TransitTable, cityFaq } from '../../components/en/TransitInfo';
import { EN_DESTINATIONS, EN_PHONE, EN_PHONE_HREF } from '../../data/enTransfers';
import { IT_DESTINATIONS, itPath, aCity } from '../../data/itTransfers';
import { ES_DESTINATIONS, esPath } from '../../data/esTransfers';
import { ptUrl } from '../../data/ptTransfers';
import { WhyUs, RatingLine, PriceTable, Cancellation, Faq, faqJsonLd } from './ItShared';

const ItDestination = () => {
  const { route } = useParams();
  const slug = (route || '').replace(/^aeroporto-charleroi-/, '');
  const d = route?.startsWith('aeroporto-charleroi-') ? IT_DESTINATIONS.find((x) => x.slug === slug) : null;
  if (!d) return <Navigate to="/it" replace />;
  const url = `https://spero-navette.be${itPath(d)}`;
  const en = EN_DESTINATIONS.find((x) => x.key === d.key);
  const perPerson4 = (d.small / 4).toFixed(2).replace(/\.00$/, '').replace('.', ',');
  const perPerson8 = (d.large / 8).toFixed(2).replace(/\.00$/, '').replace('.', ',');
  const others = IT_DESTINATIONS.filter((x) => x.key !== d.key);

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TaxiService',
    name: `Transfer privato aeroporto di Charleroi – ${d.name}`,
    url,
    inLanguage: 'it',
    provider: { '@type': 'LocalBusiness', name: 'Spero Navette', telephone: '+32490197914', url: 'https://spero-navette.be' },
    areaServed: [{ '@type': 'City', name: d.name }, { '@type': 'Airport', name: 'Brussels South Charleroi Airport', iataCode: 'CRL' }],
    offers: [
      { '@type': 'Offer', name: '1–4 passeggeri', price: d.small, priceCurrency: 'EUR' },
      { '@type': 'Offer', name: '5–8 passeggeri', price: d.large, priceCurrency: 'EUR' }
    ]
  };
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Transfer aeroporto di Charleroi', item: 'https://spero-navette.be/it' },
      { '@type': 'ListItem', position: 2, name: d.name, item: url }
    ]
  };

  return (
    <>
      <SEO
        title={`Transfer aeroporto di Charleroi – ${d.name} da ${d.small} €`}
        description={`Transfer privato dall'aeroporto di Charleroi (CRL) ${aCity(d.name)}: ${d.small} € da 1 a 4 passeggeri, ${d.large} € da 5 a 8, per veicolo. Il tuo autista ti aspetta. Prenota online.`}
        keywords={`aeroporto Charleroi ${d.name}, transfer Charleroi ${d.name}, navetta Charleroi ${d.name}, taxi aeroporto Charleroi ${d.name}`}
        canonicalUrl={url}
        alternates={{ en: `https://spero-navette.be/en/charleroi-airport-to-${en.slug}`, it: url, es: `https://spero-navette.be${esPath(ES_DESTINATIONS.find((x) => x.key === d.key))}`, pt: ptUrl(d.key) }}
        isEnglish
      >
        <html lang="it" />
        <script type="application/ld+json">{JSON.stringify(faqJsonLd(cityFaq('it', d)))}</script>
        <script type="application/ld+json">{JSON.stringify(serviceJsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbJsonLd)}</script>
      </SEO>

      <div className="max-w-6xl mx-auto py-8 space-y-10">
        <nav className="text-sm text-gray-600" aria-label="Breadcrumb">
          <Link to="/it" className="underline">Transfer aeroporto di Charleroi</Link> › {d.name}
        </nav>

        <header className="space-y-4">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Dall'aeroporto di Charleroi {aCity(d.name)}</h1>
          <Answer lang="it" d={d} />
          <div className="bg-white rounded-lg border-2 border-spero/30 p-5 max-w-xl">
            <p className="text-sm text-gray-700">Transfer privato, prezzo per veicolo</p>
            <div className="grid grid-cols-2 gap-4 my-3">
              <div><p className="text-sm text-gray-700">1–4 passeggeri</p><p className="text-3xl font-bold">{d.small} €</p></div>
              <div><p className="text-sm text-gray-700">5–8 passeggeri</p><p className="text-3xl font-bold">{d.large} €</p></div>
            </div>
            <p className="text-sm text-gray-700">Durata {d.travelTime} · bagagli inclusi · nessun supplemento notturno · stesso prezzo in entrambe le direzioni</p>
            <p className="mt-2 text-sm font-semibold text-gray-800">Prenota almeno 48 ore prima: autista garantito.</p>
          </div>
          <RatingLine />
        </header>

        <section id="book" className="bg-white rounded-lg shadow-lg border border-gray-100 p-6 md:p-8 scroll-mt-24">
          <h2 className="text-2xl font-semibold mb-6">Prenota il tuo transfer per {d.name}</h2>
          <EnBookingForm key={d.key} defaultDestination={d.key} lang="it" />
        </section>

        <section className="text-gray-700 space-y-3">
          <p className="text-lg text-gray-700">{d.intro}</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              {d.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
        </section>

        <WhyUs />

        <section className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold mb-3">Come andare dall'aeroporto di Charleroi {aCity(d.name)}</h2>
            <p className="text-gray-700 mb-3">
              {d.name} dista circa {d.distanceKm} km dall'aeroporto di Charleroi (CRL), circa {d.travelTime} in auto. {d.publicTransport}
            </p>
            <p className="text-gray-700">
              Con un transfer privato, il tuo autista ti porta direttamente dall'aeroporto alla tua porta {aCity(d.name)}, con i tuoi bagagli,
              a qualsiasi ora del giorno e della notte.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold mb-3">Prezzo per veicolo, non a persona</h2>
            <p className="text-gray-700 mb-3">
              Il prezzo copre l'intero veicolo: {d.small} € da 1 a 4 passeggeri, {d.large} € da 5 a 8 passeggeri.
              Per un gruppo di 4 sono circa {perPerson4} € a persona; per un gruppo di 8, circa {perPerson8} € a persona, bagagli inclusi.
            </p>
            <p className="text-gray-700">
              Nessun supplemento notturno, nessuna tariffa dinamica e stesso prezzo in entrambe le direzioni. Prenota anche il ritorno e risparmi il 5%.
            </p>
          </div>
        </section>

        <TransitTable lang="it" d={d} />

        <section>
          <h2 className="text-2xl font-semibold mb-3">Zone di arrivo più richieste {aCity(d.name)}</h2>
          <ul className="grid gap-2 sm:grid-cols-2 list-disc pl-6 text-gray-700">
            {d.areas.map((a) => <li key={a}>{a}</li>)}
          </ul>
          <p className="text-gray-700 mt-3">{d.tip}</p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Altre destinazioni dall'aeroporto di Charleroi</h2>
          <p className="text-gray-700 mb-4">
            Andiamo anche a {others.map((o, i) => (
              <React.Fragment key={o.key}>
                {i > 0 && (i === others.length - 1 ? ' e ' : ', ')}
                <Link to={itPath(o)} className="text-spero underline">{o.name}</Link>
              </React.Fragment>
            ))}.
          </p>
          <PriceTable />
        </section>

        <Cancellation />
        <Faq extra={cityFaq('it', d)} />
        <NeedLinks lang="it" />

        <p className="text-center text-gray-700">
          Domande? Chiamaci al <a className="text-spero underline" href={EN_PHONE_HREF}>{EN_PHONE}</a>.
        </p>
      </div>
    </>
  );
};

export default ItDestination;
