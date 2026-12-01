import React, { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { bookingText } from '../../i18n/bookingTexts';

const stripePromise = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY
  ? loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY)
  : null;

function PayForm({ amount, bookingReference, onPaid, onBack, t }) {
  const stripe = useStripe();
  const elements = useElements();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [ready, setReady] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements || !ready) return;
    setBusy(true);
    setError('');
    let result;
    try {
      result = await stripe.confirmPayment({
        elements,
        confirmParams: { return_url: `${window.location.origin}${t.confirmedPath}?ref=${encodeURIComponent(bookingReference)}&amount=${encodeURIComponent(amount)}` },
        redirect: 'if_required'
      });
    } catch (e) {
      console.error('Stripe confirmPayment', e);
      setError(t.payError);
      setBusy(false);
      return;
    }
    const { error: err, paymentIntent } = result;
    if (err) {
      setError(err.message || t.payFailed);
      setBusy(false);
      return;
    }
    if (paymentIntent && (paymentIntent.status === 'succeeded' || paymentIntent.status === 'processing')) {
      onPaid(paymentIntent.status);
    } else {
      setError(t.payIncomplete);
      setBusy(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <PaymentElement
        options={{ layout: 'tabs' }}
        onReady={() => setReady(true)}
        onLoadError={(e) => { console.error('Stripe PaymentElement', e?.error); setLoadFailed(true); }}
      />
      {loadFailed && (
        <p className="text-sm text-red-700" role="alert">
          {t.payLoadFailed}
        </p>
      )}
      {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
      <div className="flex flex-col-reverse sm:flex-row gap-3 sm:justify-between">
        <button type="button" onClick={onBack} disabled={busy} className="px-5 py-3 rounded-md border-2 border-spero text-spero font-semibold">
          {t.back}
        </button>
        <button type="submit" disabled={!stripe || !ready || busy || loadFailed} className="px-6 py-3 rounded-md bg-spero text-white font-semibold disabled:opacity-60">
          {busy ? t.processing : t.pay(amount)}
        </button>
      </div>
    </form>
  );
}

export default function EnPayment({ clientSecret, amount, bookingReference, onPaid, onBack, lang = 'en' }) {
  const t = bookingText(lang);
  if (!stripePromise) {
    return <p className="text-red-700">{t.payUnavailable}</p>;
  }
  return (
    <Elements stripe={stripePromise} options={{ clientSecret, locale: t.locale, appearance: { theme: 'stripe', variables: { colorPrimary: '#B4513F' } } }}>
      <PayForm amount={amount} bookingReference={bookingReference} onPaid={onPaid} onBack={onBack} t={t} />
    </Elements>
  );
}
