import React from 'react';
import { Link } from 'react-router-dom';
import { CookieLink } from '../CookieBanner';
import { NEED_KEYS, needPath } from '../../data/needSlugs';

// Pied de page des pages touristes (EN / IT / ES / PT)
const T = {
  en: {
    tag: 'Private transfers from Charleroi Airport, door to door', about: 'Brussels, Bruges, Ghent and all of Belgium, at a fixed price per vehicle.',
    guides: 'Guides', home: 'All destinations and prices', terms: 'Terms and conditions (in French)', reviews: 'Customer reviews (in French)',
    contact: 'Contact us', phone: 'Phone', week: 'Monday to Friday: 10 am – 7 pm', sat: 'Saturday: 10 am – 4 pm', online: 'Online booking 24/7 · Transfers day and night, 7 days a week',
    licence: 'Licensed and insured carrier', rights: 'All rights reserved.',
    needs: { family: 'Families and child seats', group: 'Groups of 5 to 8', late: 'Late arrivals and early flights', compare: 'Coach, train or private transfer?' }
  },
  it: {
    tag: 'Transfer privati dall\'aeroporto di Charleroi, porta a porta', about: 'Bruxelles, Bruges, Gand e tutto il Belgio, a prezzo fisso per veicolo.',
    guides: 'Guide', home: 'Tutte le destinazioni e i prezzi', terms: 'Condizioni generali (in francese)', reviews: 'Recensioni dei clienti (in francese)',
    contact: 'Contattaci', phone: 'Telefono', week: 'Dal lunedì al venerdì: 10–19', sat: 'Sabato: 10–16', online: 'Prenotazione online 24 ore su 24 · Transfer giorno e notte, 7 giorni su 7',
    licence: 'Trasportatore autorizzato e assicurato', rights: 'Tutti i diritti riservati.',
    needs: { family: 'Famiglie e seggiolini', group: 'Gruppi da 5 a 8 persone', late: 'Arrivi in tarda serata e voli all\'alba', compare: 'Autobus, treno o transfer privato?' }
  },
  es: {
    tag: 'Traslados privados desde el aeropuerto de Charleroi, puerta a puerta', about: 'Bruselas, Brujas, Gante y toda Bélgica, con precio fijo por vehículo.',
    guides: 'Guías', home: 'Todos los destinos y precios', terms: 'Condiciones generales (en francés)', reviews: 'Opiniones de clientes (en francés)',
    contact: 'Contacto', phone: 'Teléfono', week: 'De lunes a viernes: 10:00–19:00', sat: 'Sábado: 10:00–16:00', online: 'Reserva en línea las 24 horas · Traslados de día y de noche, los 7 días de la semana',
    licence: 'Transportista autorizado y asegurado', rights: 'Todos los derechos reservados.',
    needs: { family: 'Familias y sillas infantiles', group: 'Grupos de 5 a 8 personas', late: 'Llegadas nocturnas y vuelos de madrugada', compare: '¿Autobús, tren o traslado privado?' }
  },
  pt: {
    tag: 'Transfers privados a partir do aeroporto de Charleroi, porta a porta', about: 'Bruxelas, Bruges, Gante e toda a Bélgica, a preço fixo por veículo.',
    guides: 'Destinos', home: 'Todos os destinos e preços', terms: 'Condições gerais (em francês)', reviews: 'Avaliações de clientes (em francês)',
    contact: 'Contacto', phone: 'Telefone', week: 'De segunda a sexta: 10h00–19h00', sat: 'Sábado: 10h00–16h00', online: 'Reserva online 24 horas por dia · Transfers de dia e de noite, 7 dias por semana',
    licence: 'Transportador licenciado e segurado', rights: 'Todos os direitos reservados.',
    pages: [['/pt/aeroporto-charleroi-bruxelas', 'Charleroi – Bruxelas'], ['/pt/aeroporto-charleroi-bruges', 'Charleroi – Bruges'], ['/pt/aeroporto-charleroi-gante', 'Charleroi – Gante']]
  }
};

const ForeignFooter = ({ lang }) => {
  const t = T[lang];
  return (
    <footer className="bg-spero text-white py-8" id="contact">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-bold">Spero Navette</h3>
          <p>{t.tag}</p>
          <p className="mt-2">{t.about}</p>
        </div>
        <div>
          <h3 className="font-bold mb-2">{t.guides}</h3>
          <Link to={`/${lang}`} className="block hover:underline">{t.home}</Link>
          {(t.pages || NEED_KEYS.map((k) => [needPath(lang, k), t.needs[k]])).map(([to, txt]) => <Link key={to} to={to} className="block hover:underline">{txt}</Link>)}
          <div className="mt-3 text-sm">
            <Link to="/conditions-generales" className="block hover:underline">{t.terms}</Link>
            <Link to="/avis" className="block hover:underline">{t.reviews}</Link>
            <CookieLink className="block text-left hover:underline" />
          </div>
        </div>
        <div>
          <h3 className="font-bold">{t.contact}</h3>
          <p>{t.phone}: <a href="tel:+32490197914" className="hover:underline">+32 490 19 79 14</a></p>
          <p>WhatsApp: <a href="https://wa.me/32490197914" target="_blank" rel="noopener noreferrer" className="hover:underline">+32 490 19 79 14</a></p>
          <p>E-mail: <a href="mailto:info@spero-navette.be" className="hover:underline">info@spero-navette.be</a></p>
          <p className="mt-2 text-sm"><span className="block">{t.week}</span><span className="block">{t.sat}</span></p>
          <p className="mt-2 text-sm">{t.online}</p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 mt-8 pt-4 border-t border-white/30 text-sm text-center">
        <p>Spero Navette SRL · BE 1007.320.551 · Rue du Centenaire 87, 6032 Mont-sur-Marchienne (Charleroi)</p>
        <p className="mt-1">{t.licence}</p>
        <p className="mt-2">© {new Date().getFullYear()} Spero Navette SRL. {t.rights}</p>
      </div>
    </footer>
  );
};

export default ForeignFooter;
