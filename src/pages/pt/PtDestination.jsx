import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import SEO from '../../components/SEO';
import EnBookingForm from '../../components/en/EnBookingForm';
import { Answer, TransitTable, cityFaq } from '../../components/en/TransitInfo';
import { EN_DESTINATIONS, EN_PHONE, EN_PHONE_HREF } from '../../data/enTransfers';
import { PT_DESTINATIONS, ptPath } from '../../data/ptTransfers';
import { ES_DESTINATIONS, esPath } from '../../data/esTransfers';
import { IT_DESTINATIONS, itPath } from '../../data/itTransfers';
import { WhyUs, RatingLine, PriceTable, Cancellation, Faq, faqJsonLd } from './PtShared';

const PREFIX = 'aeroporto-charleroi-';
const perPerson = (total, n) => (total / n).toFixed(2).replace(/\.00$/, '').replace('.', ',');

const PtDestination = () => {
  const { route = '' } = useParams();
  const d = route.startsWith(PREFIX) ? PT_DESTINATIONS.find((x) => x.slug && x.slug === route.slice(PREFIX.length)) : null;
  if (!d) return <Navigate to="/pt" replace />;
  const same = (list) => list.find((x) => x.key === d.key);
  const url = `https://spero-navette.be${ptPath(d)}`;
  const others = PT_DESTINATIONS.filter((x) => x.slug && x.key !== d.key);

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TaxiService',
    name: `Transfer privado aeroporto de Charleroi – ${d.name}`,
    url,
    inLanguage: 'pt-PT',
    provider: { '@type': 'LocalBusiness', name: 'Spero Navette', telephone: '+32490197914', url: 'https://spero-navette.be' },
    areaServed: [{ '@type': 'City', name: d.name }, { '@type': 'Airport', name: 'Brussels South Charleroi Airport', iataCode: 'CRL' }],
    offers: [
      { '@type': 'Offer', name: '1–4 passageiros', price: d.small, priceCurrency: 'EUR' },
      { '@type': 'Offer', name: '5–8 passageiros', price: d.large, priceCurrency: 'EUR' }
    ]
  };
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Transfer aeroporto de Charleroi', item: 'https://spero-navette.be/pt' },
      { '@type': 'ListItem', position: 2, name: d.name, item: url }
    ]
  };

  return (
    <>
      <SEO
        title={`Transfer aeroporto de Charleroi – ${d.name} desde ${d.small} €`}
        description={`Transfer privado do aeroporto de Charleroi (CRL) para ${d.name}: ${d.small} € de 1 a 4 passageiros, ${d.large} € de 5 a 8, por veículo. O motorista espera por si. Reserve online.`}
        keywords={`aeroporto Charleroi ${d.name}, transfer Charleroi ${d.name}, táxi aeroporto Charleroi ${d.name}, como ir de Charleroi para ${d.name}`}
        canonicalUrl={url}
        alternates={{
          en: `https://spero-navette.be/en/charleroi-airport-to-${same(EN_DESTINATIONS).slug}`,
          it: `https://spero-navette.be${itPath(same(IT_DESTINATIONS))}`,
          es: `https://spero-navette.be${esPath(same(ES_DESTINATIONS))}`,
          pt: url
        }}
        isEnglish
      >
        <html lang="pt-PT" />
        <script type="application/ld+json">{JSON.stringify(faqJsonLd(cityFaq('pt', d)))}</script>
        <script type="application/ld+json">{JSON.stringify(serviceJsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbJsonLd)}</script>
      </SEO>

      <div className="max-w-6xl mx-auto py-8 space-y-10">
        <nav className="text-sm text-gray-600" aria-label="Navegação estrutural">
          <Link to="/pt" className="underline">Transfer aeroporto de Charleroi</Link> › {d.name}
        </nav>

        <header className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Do aeroporto de Charleroi para {d.name}</h1>
          <Answer lang="pt" d={d} />
          <div className="bg-white rounded-lg border-2 border-spero/30 p-5 max-w-xl">
            <p className="text-sm text-gray-700">Transfer privado, preço por veículo</p>
            <div className="grid grid-cols-2 gap-4 my-3">
              <div><p className="text-sm text-gray-700">1–4 passageiros</p><p className="text-3xl font-bold">{d.small} €</p></div>
              <div><p className="text-sm text-gray-700">5–8 passageiros</p><p className="text-3xl font-bold">{d.large} €</p></div>
            </div>
            <p className="text-sm text-gray-700">Duração {d.travelTime} · bagagem incluída · sem suplemento noturno · o mesmo preço nos dois sentidos</p>
            <p className="mt-2 text-sm font-semibold text-gray-800">Reserve com pelo menos 48 horas de antecedência: motorista garantido.</p>
          </div>
          <RatingLine />
        </header>

        <section id="book" className="bg-white rounded-lg shadow-lg border border-gray-100 p-6 md:p-8 scroll-mt-24">
          <h2 className="text-2xl font-semibold mb-6">Reserve o seu transfer para {d.name}</h2>
          <EnBookingForm key={d.key} defaultDestination={d.key} lang="pt" />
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
            <h2 className="text-2xl font-semibold mb-3">Como ir do aeroporto de Charleroi para {d.name}</h2>
            <p className="text-gray-700 mb-3">
              {d.name} fica a cerca de {d.distanceKm} km do aeroporto de Charleroi (CRL), cerca de {d.travelTime} de carro. {d.publicTransport}
            </p>
            <p className="text-gray-700">
              Com um transfer privado, o motorista leva-o diretamente do aeroporto à sua porta em {d.name}, com a sua bagagem,
              a qualquer hora do dia e da noite.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold mb-3">Preço por veículo, não por pessoa</h2>
            <p className="text-gray-700 mb-3">
              O preço cobre todo o veículo: {d.small} € de 1 a 4 passageiros, {d.large} € de 5 a 8 passageiros.
              Para um grupo de 4, são cerca de {perPerson(d.small, 4)} € por pessoa; para um grupo de 8, cerca de {perPerson(d.large, 8)} € por pessoa, bagagem incluída.
            </p>
            <p className="text-gray-700">
              Sem suplemento noturno, sem tarifas dinâmicas e com o mesmo preço nos dois sentidos. Reserve também o regresso e poupe 5 %.
            </p>
          </div>
        </section>

        <TransitTable lang="pt" d={d} />

        <section>
          <h2 className="text-2xl font-semibold mb-3">Zonas de chegada mais pedidas em {d.name}</h2>
          <ul className="grid gap-2 sm:grid-cols-2 list-disc pl-6 text-gray-700">
            {d.areas.map((a) => <li key={a}>{a}</li>)}
          </ul>
          <p className="text-gray-700 mt-3">{d.tip}</p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Outros destinos a partir do aeroporto de Charleroi</h2>
          <p className="text-gray-700 mb-4">
            Veja também {others.map((o, i) => (
              <React.Fragment key={o.key}>
                {i > 0 && (i === others.length - 1 ? ' e ' : ', ')}
                <Link to={ptPath(o)} className="text-spero underline">{o.name}</Link>
              </React.Fragment>
            ))}. Todos os destinos da tabela podem ser reservados no formulário desta página.
          </p>
          <PriceTable />
        </section>

        <Cancellation />
        <Faq extra={cityFaq('pt', d)} />

        <p className="text-center text-gray-700">
          Dúvidas? Ligue para o <a className="text-spero underline" href={EN_PHONE_HREF}>{EN_PHONE}</a>.
        </p>
      </div>
    </>
  );
};

export default PtDestination;
