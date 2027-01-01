import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import SEO from '../../components/SEO';
import NeedLinks from '../../components/en/NeedLinks';
import EnBookingForm from '../../components/en/EnBookingForm';
import { Answer, TransitTable, cityFaq } from '../../components/en/TransitInfo';
import { EN_DESTINATIONS, EN_PHONE, EN_PHONE_HREF } from '../../data/enTransfers';
import { ES_DESTINATIONS, esPath } from '../../data/esTransfers';
import { IT_DESTINATIONS, itPath } from '../../data/itTransfers';
import { ptUrl } from '../../data/ptTransfers';
import { WhyUs, RatingLine, PriceTable, Cancellation, Faq, faqJsonLd } from './EsShared';

const EsDestination = () => {
  const { route } = useParams();
  const slug = (route || '').replace(/^aeropuerto-charleroi-/, '');
  const d = route?.startsWith('aeropuerto-charleroi-') ? ES_DESTINATIONS.find((x) => x.slug === slug) : null;
  if (!d) return <Navigate to="/es" replace />;
  const url = `https://spero-navette.be${esPath(d)}`;
  const itD = IT_DESTINATIONS.find((x) => x.key === d.key);
  const en = EN_DESTINATIONS.find((x) => x.key === d.key);
  const perPerson4 = (d.small / 4).toFixed(2).replace(/\.00$/, '').replace('.', ',');
  const perPerson8 = (d.large / 8).toFixed(2).replace(/\.00$/, '').replace('.', ',');
  const others = ES_DESTINATIONS.filter((x) => x.key !== d.key);

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TaxiService',
    name: `Traslado privado aeropuerto de Charleroi – ${d.name}`,
    url,
    inLanguage: 'es',
    provider: { '@type': 'LocalBusiness', name: 'Spero Navette', telephone: '+32490197914', url: 'https://spero-navette.be' },
    areaServed: [{ '@type': 'City', name: d.name }, { '@type': 'Airport', name: 'Brussels South Charleroi Airport', iataCode: 'CRL' }],
    offers: [
      { '@type': 'Offer', name: '1–4 pasajeros', price: d.small, priceCurrency: 'EUR' },
      { '@type': 'Offer', name: '5–8 pasajeros', price: d.large, priceCurrency: 'EUR' }
    ]
  };
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Traslado aeropuerto de Charleroi', item: 'https://spero-navette.be/es' },
      { '@type': 'ListItem', position: 2, name: d.name, item: url }
    ]
  };

  return (
    <>
      <SEO
        title={`Traslado aeropuerto de Charleroi – ${d.name} desde ${d.small} €`}
        description={`Traslado privado desde el aeropuerto de Charleroi (CRL) a ${d.name}: ${d.small} € de 1 a 4 pasajeros, ${d.large} € de 5 a 8, por vehículo. Tu conductor te espera. Reserva en línea.`}
        keywords={`aeropuerto Charleroi ${d.name}, traslado Charleroi ${d.name}, transfer Charleroi ${d.name}, taxi aeropuerto Charleroi ${d.name}`}
        canonicalUrl={url}
        alternates={{ en: `https://spero-navette.be/en/charleroi-airport-to-${en.slug}`, it: `https://spero-navette.be${itPath(itD)}`, es: url, pt: ptUrl(d.key) }}
        isEnglish
      >
        <html lang="es" />
        <script type="application/ld+json">{JSON.stringify(faqJsonLd(cityFaq('es', d)))}</script>
        <script type="application/ld+json">{JSON.stringify(serviceJsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbJsonLd)}</script>
      </SEO>

      <div className="max-w-6xl mx-auto py-8 space-y-10">
        <nav className="text-sm text-gray-600" aria-label="Breadcrumb">
          <Link to="/es" className="underline">Traslado aeropuerto de Charleroi</Link> › {d.name}
        </nav>

        <header className="space-y-4">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Del aeropuerto de Charleroi a {d.name}</h1>
          <Answer lang="es" d={d} />
          <div className="bg-white rounded-lg border-2 border-spero/30 p-5 max-w-xl">
            <p className="text-sm text-gray-700">Traslado privado, precio por vehículo</p>
            <div className="grid grid-cols-2 gap-4 my-3">
              <div><p className="text-sm text-gray-700">1–4 pasajeros</p><p className="text-3xl font-bold">{d.small} €</p></div>
              <div><p className="text-sm text-gray-700">5–8 pasajeros</p><p className="text-3xl font-bold">{d.large} €</p></div>
            </div>
            <p className="text-sm text-gray-700">Duración {d.travelTime} · equipaje incluido · sin recargo nocturno · mismo precio en ambos sentidos</p>
            <p className="mt-2 text-sm font-semibold text-gray-800">Reserva con al menos 48 horas de antelación: conductor garantizado.</p>
          </div>
          <RatingLine />
        </header>

        <section id="book" className="bg-white rounded-lg shadow-lg border border-gray-100 p-6 md:p-8 scroll-mt-24">
          <h2 className="text-2xl font-semibold mb-6">Reserva tu traslado a {d.name}</h2>
          <EnBookingForm key={d.key} defaultDestination={d.key} lang="es" />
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
            <h2 className="text-2xl font-semibold mb-3">Cómo ir del aeropuerto de Charleroi a {d.name}</h2>
            <p className="text-gray-700 mb-3">
              {d.name} está a unos {d.distanceKm} km del aeropuerto de Charleroi (CRL), unos {d.travelTime} en coche. {d.publicTransport}
            </p>
            <p className="text-gray-700">
              Con un traslado privado, tu conductor te lleva directamente del aeropuerto a tu puerta en {d.name}, con tu equipaje,
              a cualquier hora del día y de la noche.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold mb-3">Precio por vehículo, no por persona</h2>
            <p className="text-gray-700 mb-3">
              El precio cubre todo el vehículo: {d.small} € de 1 a 4 pasajeros, {d.large} € de 5 a 8 pasajeros.
              Para un grupo de 4 son unos {perPerson4} € por persona; para un grupo de 8, unos {perPerson8} € por persona, equipaje incluido.
            </p>
            <p className="text-gray-700">
              Sin recargo nocturno, sin tarifas dinámicas y mismo precio en ambos sentidos. Reserva también la vuelta y ahorra un 5 %.
            </p>
          </div>
        </section>

        <TransitTable lang="es" d={d} />

        <section>
          <h2 className="text-2xl font-semibold mb-3">Zonas de llegada más solicitadas en {d.name}</h2>
          <ul className="grid gap-2 sm:grid-cols-2 list-disc pl-6 text-gray-700">
            {d.areas.map((a) => <li key={a}>{a}</li>)}
          </ul>
          <p className="text-gray-700 mt-3">{d.tip}</p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Otros destinos desde el aeropuerto de Charleroi</h2>
          <p className="text-gray-700 mb-4">
            También vamos a {others.map((o, i) => (
              <React.Fragment key={o.key}>
                {i > 0 && (i === others.length - 1 ? ' y ' : ', ')}
                <Link to={esPath(o)} className="text-spero underline">{o.name}</Link>
              </React.Fragment>
            ))}.
          </p>
          <PriceTable />
        </section>

        <Cancellation />
        <Faq extra={cityFaq('es', d)} />
        <NeedLinks lang="es" />

        <p className="text-center text-gray-700">
          ¿Preguntas? Llámanos al <a className="text-spero underline" href={EN_PHONE_HREF}>{EN_PHONE}</a>.
        </p>
      </div>
    </>
  );
};

export default EsDestination;
