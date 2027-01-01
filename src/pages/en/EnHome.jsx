import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import NeedLinks from '../../components/en/NeedLinks';
import EnBookingForm from '../../components/en/EnBookingForm';
import { EN_LIVE } from '../../data/enTransfers';
import { EN_DESTINATIONS, EN_PHONE, EN_PHONE_HREF, EN_WHATSAPP_HREF } from '../../data/enTransfers';
import { WhyUs, RatingLine, PriceTable, Cancellation, Faq, faqJsonLd } from './EnShared';

const EnHome = () => (
  <>
    <SEO
      title="Charleroi Airport Private Transfers"
      description="Private transfer from Charleroi Airport (CRL) to Brussels, Bruges, Ghent, Antwerp and Namur. Fixed price per vehicle, driver waiting for you, no night surcharge, 5% off return trips."
      keywords="Charleroi airport transfer, Charleroi airport to Brussels, Charleroi airport to Bruges, Charleroi airport taxi, private transfer Belgium"
      canonicalUrl="https://spero-navette.be/en"
      alternates={{ en: 'https://spero-navette.be/en', it: 'https://spero-navette.be/it', es: 'https://spero-navette.be/es', pt: 'https://spero-navette.be/pt' }}
      isEnglish
    >
      <html lang="en" />
      {!EN_LIVE && <meta name="robots" content="noindex, nofollow" />}
      <script type="application/ld+json">{JSON.stringify(faqJsonLd())}</script>
    </SEO>

    <div className="max-w-6xl mx-auto py-8 space-y-12">
      <header className="text-center max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          Your private driver from Charleroi Airport
        </h1>
        <p className="text-lg text-gray-900">
          <strong>{['brussels', 'ghent', 'bruges'].map((k) => EN_DESTINATIONS.find((d) => d.key === k)).map((d) => `${d.name} €${d.small}`).join(' · ')}</strong>
          <span className="text-gray-600"> — per vehicle, 1–4 people</span>
        </p>
        <a href="#prices" className="inline-block mt-1 text-sm font-semibold text-spero underline">See all destinations ↓</a>
        <div className="mt-3 space-y-1 text-sm text-gray-800">
          <RatingLine />
          <p>Book 48 h ahead · <a className="font-semibold text-spero underline" href={EN_WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">Contact us on WhatsApp</a></p>
        </div>
      </header>

      <section id="book" className="bg-white rounded-lg shadow-lg border border-gray-100 p-6 md:p-8 scroll-mt-24">
        <h2 className="text-2xl font-semibold mb-6">Book your transfer</h2>
        <EnBookingForm />
      </section>

      <WhyUs />

      <section id="prices" className="scroll-mt-20">
        <h2 className="text-2xl font-semibold mb-4">Prices</h2>
        <PriceTable />
      </section>

      <section className="max-w-3xl mx-auto text-gray-700 space-y-3">
        <h2 className="text-2xl font-semibold text-gray-900">A private transfer from Charleroi Airport (CRL)</h2>
        <p>
          Brussels South Charleroi Airport is about 70 km from Brussels and between 40 and 150 km from the main cities of Belgium.
          Public transport usually means a bus to Charleroi-Central station and one or two trains, with your luggage.
        </p>
        <p>
          Spero Navette is a local airport shuttle company based near Charleroi. Your driver meets you at the airport and takes you
          directly to your hotel, apartment or office — and back to the airport for your flight home.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">All destinations</h2>
        <ul className="grid gap-x-6 gap-y-1 grid-cols-2 sm:grid-cols-3 text-sm">
          {EN_DESTINATIONS.map((d) => (
            <li key={d.key}><Link to={`/en/charleroi-airport-to-${d.slug}`} className="text-spero hover:underline">{d.name}</Link> <span className="text-gray-600">· from €{d.small} per vehicle</span></li>
          ))}
        </ul>
      </section>

      <Cancellation />
      <Faq />
      <NeedLinks lang="en" />

      <p className="text-center text-gray-700">
        Questions? Call us on <a className="text-spero underline" href={EN_PHONE_HREF}>{EN_PHONE}</a>.
      </p>
    </div>
  </>
);

export default EnHome;
