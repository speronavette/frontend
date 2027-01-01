import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import NeedLinks from '../../components/en/NeedLinks';
import EnBookingForm from '../../components/en/EnBookingForm';
import { EN_PHONE, EN_PHONE_HREF, EN_WHATSAPP_HREF } from '../../data/enTransfers';
import { ES_DESTINATIONS, esPath } from '../../data/esTransfers';
import { WhyUs, RatingLine, PriceTable, Cancellation, Faq, faqJsonLd } from './EsShared';

const EsHome = () => (
  <>
    <SEO
      title="Traslado privado desde el aeropuerto de Charleroi"
      description="Traslado privado desde el aeropuerto de Charleroi (CRL) a Bruselas, Brujas, Gante, Amberes y Namur. Precio fijo por vehículo, conductor esperándote, sin recargo nocturno, -5 % en ida y vuelta."
      keywords="traslado aeropuerto Charleroi, transfer Charleroi Bruselas, aeropuerto Charleroi Bruselas, taxi aeropuerto Charleroi, traslado privado Bélgica"
      canonicalUrl="https://spero-navette.be/es"
      alternates={{ en: 'https://spero-navette.be/en', it: 'https://spero-navette.be/it', es: 'https://spero-navette.be/es', pt: 'https://spero-navette.be/pt' }}
      isEnglish
    >
      <html lang="es" />
      <script type="application/ld+json">{JSON.stringify(faqJsonLd())}</script>
    </SEO>

    <div className="max-w-6xl mx-auto py-8 space-y-12">
      <header className="text-center max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          Tu conductor privado desde el aeropuerto de Charleroi
        </h1>
        <p className="text-lg text-gray-900">
          <strong>{['brussels', 'ghent', 'bruges'].map((k) => ES_DESTINATIONS.find((d) => d.key === k)).map((d) => `${d.name} ${d.small} €`).join(' · ')}</strong>
          <span className="text-gray-600"> — por vehículo, 1–4 personas</span>
        </p>
        <a href="#prices" className="inline-block mt-1 text-sm font-semibold text-spero underline">Ver todos los destinos ↓</a>
        <div className="mt-3 space-y-1 text-sm text-gray-800">
          <RatingLine />
          <p>Reserva 48 h antes · <a className="font-semibold text-spero underline" href={EN_WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">Contáctanos por WhatsApp</a></p>
        </div>
      </header>

      <section id="book" className="bg-white rounded-lg shadow-lg border border-gray-100 p-6 md:p-8 scroll-mt-24">
        <h2 className="text-2xl font-semibold mb-6">Reserva tu traslado</h2>
        <EnBookingForm lang="es" />
      </section>

      <WhyUs />

      <section id="prices" className="scroll-mt-20">
        <h2 className="text-2xl font-semibold mb-4">Precios</h2>
        <PriceTable />
      </section>

      <section className="max-w-3xl mx-auto text-gray-700 space-y-3">
        <h2 className="text-2xl font-semibold text-gray-900">Un traslado privado desde el aeropuerto de Charleroi (CRL)</h2>
        <p>
          El aeropuerto de Bruselas-Charleroi está a unos 70 km de Bruselas y a entre 40 y 150 km de las principales ciudades de Bélgica.
          En transporte público normalmente necesitas un autobús hasta la estación de Charleroi-Central y uno o dos trenes, con las maletas.
        </p>
        <p>
          Spero Navette es una empresa local de traslados al aeropuerto con base cerca de Charleroi. Tu conductor te recibe
          en el aeropuerto y te lleva directamente a tu hotel, apartamento u oficina, y después de vuelta al aeropuerto para tu vuelo de regreso.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Todos los destinos</h2>
        <ul className="grid gap-x-6 gap-y-1 grid-cols-2 sm:grid-cols-3 text-sm">
          {ES_DESTINATIONS.map((d) => (
            <li key={d.key}><Link to={esPath(d)} className="text-spero hover:underline">{d.name}</Link> <span className="text-gray-600">· desde {d.small} € por vehículo</span></li>
          ))}
        </ul>
      </section>

      <Cancellation />
      <Faq />
      <NeedLinks lang="es" />

      <p className="text-center text-gray-700">
        ¿Preguntas? Llámanos al <a className="text-spero underline" href={EN_PHONE_HREF}>{EN_PHONE}</a>.
      </p>
    </div>
  </>
);

export default EsHome;
