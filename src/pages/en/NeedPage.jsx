import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import EnBookingForm from '../../components/en/EnBookingForm';
import NeedLinks from '../../components/en/NeedLinks';
import { TransitTable } from '../../components/en/TransitInfo';
import { NEEDS } from '../../data/needPages';
import { needPath } from '../../data/needSlugs';
import { EN_DESTINATIONS } from '../../data/enTransfers';
import { IT_DESTINATIONS } from '../../data/itTransfers';
import { ES_DESTINATIONS } from '../../data/esTransfers';
import * as En from './EnShared';
import * as It from '../it/ItShared';
import * as Es from '../es/EsShared';

const L = {
  en: { S: En, home: 'Charleroi Airport transfers', prices: 'Prices per vehicle', book: 'Book your transfer', dest: EN_DESTINATIONS },
  it: { S: It, home: 'Transfer aeroporto di Charleroi', prices: 'Prezzi per veicolo', book: 'Prenota il tuo transfer', dest: IT_DESTINATIONS },
  es: { S: Es, home: 'Traslado aeropuerto de Charleroi', prices: 'Precios por vehículo', book: 'Reserva tu traslado', dest: ES_DESTINATIONS }
};
const SITE = 'https://spero-navette.be';

// Page « par besoin » (familles, groupes, nuit, comparatif), une seule structure pour les trois langues
const NeedPage = ({ lang, need }) => {
  const n = NEEDS[lang][need];
  const { S, home, prices, book, dest } = L[lang];
  const url = SITE + needPath(lang, need);
  const breadcrumb = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: home, item: `${SITE}/${lang}` },
      { '@type': 'ListItem', position: 2, name: n.link, item: url }
    ]
  };
  return (
    <>
      <SEO
        title={n.title}
        description={n.description}
        canonicalUrl={url}
        alternates={{ en: SITE + needPath('en', need), it: SITE + needPath('it', need), es: SITE + needPath('es', need) }}
        isEnglish
      >
        <html lang={lang} />
        <script type="application/ld+json">{JSON.stringify(S.faqJsonLd(n.faq))}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumb)}</script>
      </SEO>

      <div className="max-w-6xl mx-auto py-8 space-y-10">
        <nav className="text-sm text-gray-600" aria-label="Breadcrumb">
          <Link to={`/${lang}`} className="underline">{home}</Link> › {n.link}
        </nav>
        <header className="space-y-4 max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{n.h1}</h1>
          <p className="text-lg text-gray-900">{n.lead}</p>
          <p><a href="#book" className="inline-block bg-spero text-white font-semibold px-5 py-3 rounded-lg">{book}</a></p>
          <S.RatingLine />
        </header>

        {n.table && <TransitTable lang={lang} d={dest.find((x) => x.key === 'brussels')} />}

        {n.sections.map(([h, ps]) => (
          <section key={h} className="max-w-3xl">
            <h2 className="text-2xl font-semibold mb-3">{h}</h2>
            <div className="space-y-3 text-gray-700">{ps.map((p) => <p key={p}>{p}</p>)}</div>
          </section>
        ))}

        <section>
          <h2 className="text-2xl font-semibold mb-4">{prices}</h2>
          <S.PriceTable />
        </section>

        <section id="book" className="bg-white rounded-lg shadow-lg border border-gray-100 p-6 md:p-8 scroll-mt-24">
          <h2 className="text-2xl font-semibold mb-6">{book}</h2>
          <EnBookingForm lang={lang} />
        </section>

        <S.Faq extra={n.faq} />
        <NeedLinks lang={lang} except={need} />
      </div>
    </>
  );
};

export default NeedPage;
