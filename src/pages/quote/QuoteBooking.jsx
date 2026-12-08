import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import EnBookingForm from '../../components/en/EnBookingForm';
import { bookingText } from '../../i18n/bookingTexts';
import { EN_PHONE, EN_PHONE_HREF, EN_WHATSAPP_HREF } from '../../data/enTransfers';

// Page ouverte depuis le lien de devis envoyé sur WhatsApp (/en/quote/:token, /it/preventivo/:token)
const QuoteBooking = ({ lang = 'en' }) => {
  const { token } = useParams();
  const t = bookingText(lang);
  const [state, setState] = useState({ status: 'loading' });

  useEffect(() => {
    const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    fetch(`${baseUrl}/api/transfers/quote/${encodeURIComponent(token || '')}?lang=${lang}`)
      .then((r) => r.json().then((d) => ({ ok: r.ok, d })))
      .then(({ ok, d }) => setState(ok && d.success ? { status: 'ok', price: d.price, expires: d.expires } : { status: 'expired', message: d.message }))
      .catch(() => setState({ status: 'expired', message: '' }));
  }, [token, lang]);

  return (
    <div className="max-w-3xl mx-auto py-8 px-1">
      <Helmet>
        <html lang={lang} />
        <title>{`${t.quoteTitle} | SPERO NAVETTE`}</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      {state.status === 'loading' && <p className="text-center text-gray-700">{t.quoteLoading}</p>}

      {state.status === 'expired' && (
        <div className="p-6 rounded-lg border-2 border-amber-300 bg-amber-50 text-amber-900" role="alert">
          <h1 className="text-xl font-bold mb-2">{t.quoteExpiredTitle}</h1>
          <p className="mb-4">{state.message}</p>
          <a href={EN_WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="inline-flex px-5 py-3 rounded-md bg-green-600 text-white font-semibold">WhatsApp {EN_PHONE}</a>
        </div>
      )}

      {state.status === 'ok' && (
        <>
          <header className="mb-6">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{t.quoteTitle}</h1>
            <p className="text-gray-700">{t.quoteIntro(state.price)}</p>
            <p className="text-xs text-gray-600 mt-1">
              {t.quoteValidUntil(new Date(state.expires).toLocaleDateString(t.dateLocale, { day: 'numeric', month: 'long', year: 'numeric' }))}
            </p>
          </header>
          <section id="book" className="bg-white rounded-lg shadow-lg border border-gray-100 p-6 md:p-8 scroll-mt-24">
            <EnBookingForm lang={lang} quote={{ token, price: state.price }} />
          </section>
          <p className="text-center text-gray-700 mt-6">
            {t.questionsCall} <a className="text-spero underline" href={EN_PHONE_HREF}>{EN_PHONE}</a>.
          </p>
        </>
      )}
    </div>
  );
};

export default QuoteBooking;
