import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import EnBookingForm from '../../components/en/EnBookingForm';
import { EN_PHONE, EN_PHONE_HREF, EN_WHATSAPP_HREF } from '../../data/enTransfers';
import { ES_DESTINATIONS, esPath } from '../../data/esTransfers';
import { WhyUs, PriceTable, Cancellation, Faq, faqJsonLd } from './EsShared';

const EsHome = () => (
  <>
    <SEO
      title="Traslado privado desde el aeropuerto de Charleroi"
      description="Traslado privado desde el aeropuerto de Charleroi (CRL) a Bruselas, Brujas, Gante, Amberes y Namur. Precio fijo por vehículo, conductor esperándote, sin recargo nocturno, -5 % en ida y vuelta."
      keywords="traslado aeropuerto Charleroi, transfer Charleroi Bruselas, aeropuerto Charleroi Bruselas, taxi aeropuerto Charleroi, traslado privado Bélgica"
      canonicalUrl="https://spero-navette.be/es"
      alternates={{ en: 'https://spero-navette.be/en', it: 'https://spero-navette.be/it', es: 'https://spero-navette.be/es' }}
      isEnglish
    >
      <html lang="es" />
      <script type="application/ld+json">{JSON.stringify(faqJsonLd())}</script>
    </SEO>

    <div className="max-w-6xl mx-auto py-8 space-y-12">
      <header className="text-center max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Tu conductor privado desde el aeropuerto de Charleroi
        </h1>
        <p className="text-lg text-gray-700">
          Precio fijo por vehículo a Bruselas, Brujas, Gante, Amberes y Namur. Tu conductor te espera con un cartel
          con tu nombre, aunque el vuelo llegue con retraso.
        </p>
        <a href="#book" className="inline-block mt-6 px-8 py-3 rounded-md bg-spero text-white font-semibold">Reserva tu traslado</a>
        <p className="mt-2 text-sm font-semibold text-gray-800">Reserva con al menos 48 horas de antelación: conductor garantizado.</p>
        <p className="mt-3 text-sm text-gray-700">
          ¿Preguntas? Escríbenos en español por <a className="underline" href={EN_WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">WhatsApp</a>.
        </p>
      </header>

      <WhyUs />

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
        <h2 className="text-2xl font-semibold mb-4">Precios</h2>
        <PriceTable />
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ES_DESTINATIONS.map((d) => (
          <Link key={d.key} to={esPath(d)} className="block bg-white rounded-lg border border-gray-200 p-5 hover:border-spero">
            <h3 className="font-semibold text-lg text-gray-900">Aeropuerto de Charleroi → {d.name}</h3>
            <p className="text-sm text-gray-700 mt-1">{d.travelTime} · desde {d.small} € por vehículo</p>
          </Link>
        ))}
      </section>

      <section id="book" className="bg-white rounded-lg shadow-lg border border-gray-100 p-6 md:p-8 scroll-mt-24">
        <h2 className="text-2xl font-semibold mb-6">Reserva tu traslado</h2>
        <EnBookingForm lang="es" />
      </section>

      <Cancellation />
      <Faq />

      <p className="text-center text-gray-700">
        ¿Preguntas? Llámanos al <a className="text-spero underline" href={EN_PHONE_HREF}>{EN_PHONE}</a>.
      </p>
    </div>
  </>
);

export default EsHome;
