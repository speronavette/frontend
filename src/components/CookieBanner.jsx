import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { getConsent, loadGoogle, openCookieChoice, setConsent } from '../utils/consent';

const T = {
  fr: {
    title: 'Vos cookies, votre choix', yes: 'Accepter', no: 'Refuser', more: 'En savoir plus', manage: 'Gérer les cookies',
    text: 'Avec votre accord, nous utilisons des cookies Google pour compter les visites et savoir si nos publicités sont utiles. Si vous refusez, le site et la réservation fonctionnent exactement de la même façon.',
    details: ['Toujours actifs : la mémorisation de votre choix (6 mois) et, si vous payez en ligne, les cookies de Stripe, nécessaires au paiement sécurisé.',
      'Avec votre accord : Google Analytics (statistiques de visite, jusqu\'à 2 ans) et Google Ads (mesure des publicités, environ 3 mois). Si vous réservez, votre e-mail et votre téléphone peuvent être transmis à Google sous forme chiffrée, pour relier la réservation à une publicité.',
      'Vous pouvez changer d\'avis à tout moment avec « Gérer les cookies », en bas de chaque page.'], google: 'Comment Google utilise ces données'
  },
  en: {
    title: 'Your cookies, your choice', yes: 'Accept', no: 'Decline', more: 'Learn more', manage: 'Cookie settings',
    text: 'With your permission, we use Google cookies to count visits and see whether our ads are useful. If you decline, the website and booking work exactly the same.',
    details: ['Always active: remembering your choice (6 months) and, if you pay online, Stripe cookies, which are needed for secure payment.',
      'With your permission: Google Analytics (visit statistics, up to 2 years) and Google Ads (ad measurement, about 3 months). If you book, your email and phone number may be sent to Google in encrypted form, to link the booking to an ad.',
      'You can change your mind at any time with “Cookie settings” at the bottom of every page.'], google: 'How Google uses this data'
  },
  it: {
    title: 'I tuoi cookie, la tua scelta', yes: 'Accetta', no: 'Rifiuta', more: 'Scopri di più', manage: 'Gestisci i cookie',
    text: 'Con il tuo consenso usiamo i cookie di Google per contare le visite e capire se i nostri annunci sono utili. Se rifiuti, il sito e la prenotazione funzionano esattamente allo stesso modo.',
    details: ['Sempre attivi: la memorizzazione della tua scelta (6 mesi) e, se paghi online, i cookie di Stripe, necessari per il pagamento sicuro.',
      'Con il tuo consenso: Google Analytics (statistiche delle visite, fino a 2 anni) e Google Ads (misurazione degli annunci, circa 3 mesi). Se prenoti, la tua e-mail e il tuo telefono possono essere trasmessi a Google in forma cifrata, per collegare la prenotazione a un annuncio.',
      'Puoi cambiare idea in qualsiasi momento con «Gestisci i cookie», in fondo a ogni pagina.'], google: 'Come Google utilizza questi dati'
  },
  es: {
    title: 'Tus cookies, tu elección', yes: 'Aceptar', no: 'Rechazar', more: 'Más información', manage: 'Gestionar las cookies',
    text: 'Con tu permiso, usamos cookies de Google para contar las visitas y saber si nuestros anuncios son útiles. Si las rechazas, la web y la reserva funcionan exactamente igual.',
    details: ['Siempre activas: el recuerdo de tu elección (6 meses) y, si pagas en línea, las cookies de Stripe, necesarias para el pago seguro.',
      'Con tu permiso: Google Analytics (estadísticas de visitas, hasta 2 años) y Google Ads (medición de anuncios, unos 3 meses). Si reservas, tu correo y tu teléfono pueden enviarse a Google de forma cifrada, para relacionar la reserva con un anuncio.',
      'Puedes cambiar de opinión en cualquier momento con «Gestionar las cookies», al final de cada página.'], google: 'Cómo utiliza Google estos datos'
  },
  pt: {
    title: 'Os seus cookies, a sua escolha', yes: 'Aceitar', no: 'Recusar', more: 'Saber mais', manage: 'Gerir os cookies',
    text: 'Com a sua autorização, usamos cookies da Google para contar as visitas e saber se os nossos anúncios são úteis. Se recusar, o site e a reserva funcionam exatamente da mesma forma.',
    details: ['Sempre ativos: a memorização da sua escolha (6 meses) e, se pagar online, os cookies da Stripe, necessários para o pagamento seguro.',
      'Com a sua autorização: Google Analytics (estatísticas de visitas, até 2 anos) e Google Ads (medição de anúncios, cerca de 3 meses). Se reservar, o seu e-mail e o seu telefone podem ser enviados à Google de forma cifrada, para associar a reserva a um anúncio.',
      'Pode mudar de ideias a qualquer momento em «Gerir os cookies», no fundo de cada página.'], google: 'Como a Google utiliza estes dados'
  }
};
const langOf = (p) => (p.match(/^\/(en|it|es|pt)(\/|$)/) || [, 'fr'])[1];

export const CookieLink = ({ className }) => {
  const t = T[langOf(useLocation().pathname)];
  return <button type="button" onClick={openCookieChoice} className={className}>{t.manage}</button>;
};

// Affiché seulement dans le navigateur du visiteur, jamais dans les pages pré-rendues (Google, IA)
export default function CookieBanner() {
  const lang = langOf(useLocation().pathname);
  const t = T[lang];
  const [open, setOpen] = useState(false);
  const title = useRef(null);

  useEffect(() => {
    if (window.__PRERENDER__) return undefined;
    loadGoogle();
    setOpen(!getConsent());
    const show = () => { setOpen(true); setTimeout(() => title.current?.focus(), 0); };
    window.addEventListener('spero-cookies', show);
    return () => window.removeEventListener('spero-cookies', show);
  }, []);

  if (!open) return null;
  const choose = (c) => { setOpen(false); setConsent(c); };
  const btn = 'flex-1 md:flex-none md:min-w-[8rem] min-h-[44px] px-5 rounded-md bg-spero text-[#1d1d1b] font-semibold hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d1d1b]';
  return (
    <section lang={lang} aria-labelledby="cookie-title" className="fixed inset-x-0 bottom-0 z-50 bg-white text-[#1d1d1b] border-t border-gray-300 shadow-[0_-4px_16px_rgba(0,0,0,0.15)] max-h-[85vh] overflow-y-auto">
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row md:items-center gap-4">
        <div className="flex-1 text-sm">
          <h2 id="cookie-title" ref={title} tabIndex={-1} className="font-bold text-base mb-1 outline-none">{t.title}</h2>
          <p>{t.text}</p>
          <details className="mt-1">
            <summary className="cursor-pointer underline py-1">{t.more}</summary>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              {t.details.map((d) => <li key={d}>{d}</li>)}
              <li><a className="underline" href={`https://policies.google.com/technologies/partner-sites?hl=${lang}`} target="_blank" rel="noopener noreferrer">{t.google}</a></li>
            </ul>
          </details>
        </div>
        <div className="flex gap-3">
          <button type="button" className={btn} onClick={() => choose('no')}>{t.no}</button>
          <button type="button" className={btn} onClick={() => choose('yes')}>{t.yes}</button>
        </div>
      </div>
    </section>
  );
}
