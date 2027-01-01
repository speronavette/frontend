import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import EnBookingForm from '../../components/en/EnBookingForm';
import { EN_PHONE, EN_PHONE_HREF, EN_WHATSAPP_HREF } from '../../data/enTransfers';
import { PT_DESTINATIONS, ptPath } from '../../data/ptTransfers';
import { WhyUs, RatingLine, PriceTable, Cancellation, Faq, faqJsonLd } from './PtShared';

const PtHome = () => (
  <>
    <SEO
      title="Transfer privado do aeroporto de Charleroi"
      description="Transfer privado do aeroporto de Charleroi (CRL) para Bruxelas, Bruges, Gante, Antuérpia e Namur. Preço fixo por veículo, motorista à sua espera, sem suplemento noturno, -5 % na ida e volta."
      keywords="transfer aeroporto Charleroi, transfer Charleroi Bruxelas, aeroporto Charleroi Bruxelas, táxi aeroporto Charleroi, transfer privado Bélgica"
      canonicalUrl="https://spero-navette.be/pt"
      alternates={{ en: 'https://spero-navette.be/en', it: 'https://spero-navette.be/it', es: 'https://spero-navette.be/es', pt: 'https://spero-navette.be/pt' }}
      isEnglish
    >
      <html lang="pt-PT" />
      <script type="application/ld+json">{JSON.stringify(faqJsonLd())}</script>
    </SEO>

    <div className="max-w-6xl mx-auto py-8 space-y-12">
      <header className="text-center max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          O seu motorista privado no aeroporto de Charleroi
        </h1>
        <p className="text-lg text-gray-900">
          <strong>{['brussels', 'ghent', 'bruges'].map((k) => PT_DESTINATIONS.find((d) => d.key === k)).map((d) => `${d.name} ${d.small} €`).join(' · ')}</strong>
          <span className="text-gray-600"> — por veículo, 1–4 pessoas</span>
        </p>
        <a href="#prices" className="inline-block mt-1 text-sm font-semibold text-spero underline">Ver todos os destinos ↓</a>
        <div className="mt-3 space-y-1 text-sm text-gray-800">
          <RatingLine />
          <p>Reserve 48 h antes · <a className="font-semibold text-spero underline" href={EN_WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">Contacte-nos por WhatsApp</a></p>
        </div>
      </header>

      <section id="book" className="bg-white rounded-lg shadow-lg border border-gray-100 p-6 md:p-8 scroll-mt-24">
        <h2 className="text-2xl font-semibold mb-6">Reserve o seu transfer</h2>
        <EnBookingForm lang="pt" />
      </section>

      <WhyUs />

      <section id="prices" className="scroll-mt-20">
        <h2 className="text-2xl font-semibold mb-4">Preços</h2>
        <PriceTable />
      </section>

      <section className="max-w-3xl mx-auto text-gray-700 space-y-3">
        <h2 className="text-2xl font-semibold text-gray-900">Um transfer privado a partir do aeroporto de Charleroi (CRL)</h2>
        <p>
          O aeroporto de Bruxelas-Charleroi fica a cerca de 70 km de Bruxelas e a entre 40 e 150 km das principais cidades da Bélgica.
          Nos transportes públicos, precisa normalmente de um autocarro até à estação de Charleroi-Central e de um ou dois comboios, com as malas.
        </p>
        <p>
          A Spero Navette é uma empresa local de transfers de aeroporto, sediada perto de Charleroi. O motorista recebe-o
          no aeroporto e leva-o diretamente ao seu hotel, apartamento ou escritório e, depois, de volta ao aeroporto para o voo de regresso.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Destinos mais procurados</h2>
        <ul className="grid gap-x-6 gap-y-1 sm:grid-cols-3 text-sm">
          {PT_DESTINATIONS.filter((d) => d.slug).map((d) => (
            <li key={d.key}><Link to={ptPath(d)} className="text-spero hover:underline">Aeroporto de Charleroi – {d.name}</Link> <span className="text-gray-600">· desde {d.small} € por veículo</span></li>
          ))}
        </ul>
      </section>

      <Cancellation />
      <Faq />

      <p className="text-center text-gray-700">
        Dúvidas? Ligue para o <a className="text-spero underline" href={EN_PHONE_HREF}>{EN_PHONE}</a>.
      </p>
    </div>
  </>
);

export default PtHome;
