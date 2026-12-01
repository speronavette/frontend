import React, { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import SEO from '../../components/SEO';
import { EN_PHONE, EN_PHONE_HREF } from '../../data/enTransfers';
import trackEnConversion from '../../utils/trackEnConversion';
import { bookingText } from '../../i18n/bookingTexts';

// Page de retour Stripe quand le paiement passe par une redirection (3-D Secure, Bancontact…)
const EnBookingConfirmed = ({ lang = 'en' }) => {
  const t = bookingText(lang);
  const [params] = useSearchParams();
  const status = params.get('redirect_status');
  const ref = params.get('ref');
  const ok = status === 'succeeded' || status === 'processing';
  const processing = status === 'processing';
  const amount = params.get('amount');

  // Paiement réussi après redirection (3-D Secure, Bancontact…) : on compte la conversion
  useEffect(() => {
    if (ok && ref) trackEnConversion({ bookingReference: ref, amount });
  }, [ok, ref, amount]);

  return (
    <>
      <SEO title={t.confTitle} description={t.confDescription} isEnglish>
        <html lang={lang} />
        <meta name="robots" content="noindex" />
      </SEO>
      <div className="max-w-2xl mx-auto py-12">
        {ok ? (
          <div className="p-6 rounded-lg border-2 border-green-200 bg-green-50 text-green-900" role="status">
            <h1 className="text-2xl font-bold mb-2">{t.doneTitle(processing)}</h1>
            <p>{processing ? t.confProcessingText : t.confPaidText}{ref ? <> {t.confForBooking} <strong>{ref}</strong></> : null}. {processing ? t.confProcessingEnd : t.confPaidEnd}</p>
          </div>
        ) : (
          <div className="p-6 rounded-lg border-2 border-red-200 bg-red-50 text-red-900" role="alert">
            <h1 className="text-2xl font-bold mb-2">{t.confFailTitle}</h1>
            <p>{t.confFailText} <Link to={t.confBookPath} className="underline">{t.confTryAgain}</Link> {t.confOrCall}</p>
          </div>
        )}
        <p className="mt-6 text-gray-700">{t.questionsCall} <a className="underline" href={EN_PHONE_HREF}>{EN_PHONE}</a>.</p>
      </div>
    </>
  );
};

export default EnBookingConfirmed;
