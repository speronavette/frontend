import React, { lazy, Suspense, useMemo, useState } from 'react';
import { EN_DESTINATIONS, EN_MIN_HOURS_AHEAD, EN_PHONE, EN_PHONE_HREF, EN_EMAIL, EN_WHATSAPP_HREF, getEnQuote } from '../../data/enTransfers';

import trackEnConversion, { rememberUserData } from '../../utils/trackEnConversion';
import { getAdSource } from '../../utils/adSource';
import { bookingText } from '../../i18n/bookingTexts';
import { IT_DESTINATIONS } from '../../data/itTransfers';
import { ES_DESTINATIONS } from '../../data/esTransfers';
import { PT_DESTINATIONS } from '../../data/ptTransfers';
const EnPayment = lazy(() => import('./EnPayment'));

const field = 'w-full p-3 border border-gray-300 rounded-md bg-white';
const label = 'block mb-1 text-sm font-medium text-gray-800';

// Jours calendaires entre aujourd'hui (Bruxelles) et la date choisie (même règle que le serveur)
const EN_SHORT_NOTICE_DAYS = 3;
const daysUntil = (dateStr) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr || '')) return null;
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Brussels' });
  const [y1, m1, d1] = today.split('-').map(Number);
  const [y2, m2, d2] = dateStr.split('-').map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
};

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

// quote = { token, price } : lien de devis (prix convenu sur WhatsApp, destination libre, tous pays)
export default function EnBookingForm({ defaultDestination = 'brussels', lang = 'en', quote = null }) {
  const t = bookingText(lang);
  const DESTS = lang === 'it' ? IT_DESTINATIONS : lang === 'es' ? ES_DESTINATIONS : lang === 'pt' ? PT_DESTINATIONS : EN_DESTINATIONS;
  const [form, setForm] = useState({
    tripType: 'oneWay',
    direction: 'fromAirport',
    returnDate: '',
    returnTime: '',
    returnFlightNumber: '',
    destination: defaultDestination,
    passengers: 2,
    date: '',
    time: '',
    flightNumber: '',
    street: '', number: '', postalCode: '', city: '', country: '',
    firstName: '', lastName: '', email: '', phone: '',
    luggageCount: '', handLuggageCount: '', childSeatsCount: 0, boosterSeatsCount: 0, recommendedBy: '',
    notes: '',
    acceptTerms: false,
    shortNoticeCode: ''
  });
  const [step, setStep] = useState('details'); // details | payment | done
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [payment, setPayment] = useState(null);

  const roundTrip = form.tripType === 'roundTrip';
  const isOther = !quote && form.destination === 'other';
  const tariff = useMemo(() => getEnQuote(
    form.destination, form.passengers, roundTrip,
    roundTrip
      ? [{ date: form.date, time: form.time }, { date: form.returnDate, time: form.returnTime }]
      : [{ date: form.date, time: form.time }]
  ), [form.destination, form.passengers, roundTrip, form.date, form.time, form.returnDate, form.returnTime]);
  const price = quote ? quote.price : tariff ? tariff.total : null;
  const fullPrice = !quote && tariff && roundTrip ? tariff.fullPrice : null;
  const holiday = !quote && !!tariff?.hasSurcharge;
  const days = daysUntil(form.date);
  const shortNotice = !quote && days !== null && days < EN_SHORT_NOTICE_DAYS;
  const shortNoticeBlocked = shortNotice && !form.shortNoticeCode.trim();
  const dest = quote
    ? { name: [form.city, form.country].filter(Boolean).join(', ') || t.yourDestination }
    : DESTS.find((d) => d.key === form.destination) || { name: t.yourDestination };
  const fromAirport = roundTrip || form.direction === 'fromAirport';

  const set = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      rememberUserData({ email: form.email, phone: form.phone });
      const res = await fetch(`${baseUrl}/api/transfers/payment-intent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tripType: form.tripType,
          direction: form.direction,
          returnDate: form.returnDate,
          returnTime: form.returnTime,
          returnFlightNumber: form.returnFlightNumber,
          destination: form.destination,
          passengers: Number(form.passengers),
          date: form.date,
          time: form.time,
          flightNumber: form.flightNumber,
          client: { firstName: form.firstName, lastName: form.lastName, email: form.email, phone: form.phone },
          address: { street: form.street, number: form.number, postalCode: form.postalCode, city: form.city, country: form.country },
          luggageCount: Number(form.luggageCount),
          handLuggageCount: Number(form.handLuggageCount),
          childSeatsCount: Number(form.childSeatsCount),
          boosterSeatsCount: Number(form.boosterSeatsCount),
          notes: form.notes,
          recommendedBy: form.recommendedBy,
          adSource: getAdSource(),
          acceptTerms: form.acceptTerms,
          shortNoticeCode: shortNotice ? form.shortNoticeCode.trim() : '',
          quoteToken: quote ? quote.token : undefined,
          lang
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.clientSecret) throw new Error(data.message || t.genericError);
      setPayment({ clientSecret: data.clientSecret, amount: data.amount, bookingReference: data.bookingReference });
      setStep('payment');
      window.scrollTo({ top: document.getElementById('book')?.offsetTop || 0, behavior: 'smooth' });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (step === 'done') {
    return (
      <div className="p-6 rounded-lg border-2 border-green-200 bg-green-50 text-green-900" role="status">
        <h3 className="text-xl font-bold mb-2">{t.doneTitle(payment.status === 'processing')}</h3>
        <p>{t.donePaid(payment.status === 'processing', payment.amount)} {t.bookingRef}: <strong>{payment.bookingReference}</strong>.</p>
        <p className="mt-2">{t.emailOnWay(form.email)} <a className="underline" href={EN_PHONE_HREF}>{EN_PHONE}</a>.</p>
      </div>
    );
  }

  if (step === 'payment') {
    return (
      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-gray-50 border border-gray-200 text-sm">
          <p className="font-semibold text-base mb-1">
            {roundTrip ? t.routeRound(dest.name) : fromAirport ? t.routeFrom(dest.name) : t.routeTo(dest.name)} · {t.eur(payment.amount)}
          </p>
          <p>{roundTrip ? t.summaryRound(form) : t.summaryOne(form)} · {t.passengersShort(form.passengers)} · {t.refShort} {payment.bookingReference}</p>
        </div>
        <Suspense fallback={<p>{t.loadingPayment}</p>}>
          <EnPayment
            clientSecret={payment.clientSecret}
            amount={payment.amount}
            bookingReference={payment.bookingReference}
            lang={lang}
            onPaid={(status) => {
              trackEnConversion({ bookingReference: payment.bookingReference, amount: payment.amount, destination: quote ? 'quote' : form.destination, email: form.email, phone: form.phone });
              setPayment((p) => ({ ...p, status }));
              setStep('done');
            }}
            onBack={() => setStep('details')}
          />
        </Suspense>
        <p className="text-xs text-gray-600">{t.stripeNote}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <fieldset>
        <legend className={label}>{t.trip}</legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[['oneWay', t.oneWay], ['roundTrip', quote ? t.roundTripPlain : t.roundTrip]].map(([v, l]) => (
            <label key={v} className={`flex items-center gap-2 p-3 border-2 rounded-md cursor-pointer ${form.tripType === v ? 'border-spero bg-spero/5' : 'border-gray-200'}`}>
              <input type="radio" name="tripType" value={v} checked={form.tripType === v} onChange={set} />
              {l}
            </label>
          ))}
        </div>
      </fieldset>

      {!roundTrip && (
        <fieldset>
          <legend className={label}>{t.direction}</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[['fromAirport', t.fromAirport], ['toAirport', t.toAirport]].map(([v, l]) => (
              <label key={v} className={`flex items-center gap-2 p-3 border-2 rounded-md cursor-pointer ${form.direction === v ? 'border-spero bg-spero/5' : 'border-gray-200'}`}>
                <input type="radio" name="direction" value={v} checked={form.direction === v} onChange={set} />
                {l}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {!quote && (
        <div>
          <label htmlFor="destination" className={label}>{fromAirport ? t.destination : t.pickupCity}</label>
          <select id="destination" name="destination" value={form.destination} onChange={set} className={field}>
            {DESTS.map((d) => <option key={d.key} value={d.key}>{d.name}</option>)}
            <option value="other">{t.otherDestination}</option>
          </select>
        </div>
        )}
        <div>
          <label htmlFor="passengers" className={label}>{t.passengers}</label>
          <select id="passengers" name="passengers" value={form.passengers} onChange={set} className={field}>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
      </div>

      {isOther ? (
        <div className="p-5 rounded-lg border-2 border-spero/30 bg-spero/5">
          <h3 className="font-semibold text-lg mb-2">{t.otherTitle}</h3>
          <p className="text-gray-700 mb-4">{t.otherText}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={`mailto:${EN_EMAIL}?subject=${encodeURIComponent(t.otherMailSubject)}`} className="inline-flex justify-center px-5 py-3 rounded-md bg-spero text-white font-semibold">
              {t.email} {EN_EMAIL}
            </a>
            <a href={EN_WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="inline-flex justify-center px-5 py-3 rounded-md border-2 border-spero text-spero font-semibold">
              WhatsApp {EN_PHONE}
            </a>
          </div>
        </div>
      ) : (
      <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="date" className={label}>{fromAirport ? t.arrivalDate : t.flightDate}</label>
          <input id="date" type="date" name="date" min={quote ? undefined : today()} value={form.date} onChange={set} required className={field} />
        </div>
        <div>
          <label htmlFor="time" className={label}>{fromAirport ? t.landingTime : t.departureTime}</label>
          <input id="time" type="time" name="time" value={form.time} onChange={set} required className={field} />
        </div>
        {shortNotice && (
          <div className="sm:col-span-2 p-4 rounded-md border-2 border-amber-300 bg-amber-50 text-amber-900" role="status">
            <p className="font-semibold mb-1">{t.shortTitle}</p>
            <p className="text-sm mb-3">{t.shortText}</p>
            <a href={EN_WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="inline-flex justify-center px-4 py-2 mb-3 rounded-md bg-green-600 text-white font-semibold">
              {t.shortButton}
            </a>
            <label htmlFor="shortNoticeCode" className={label}>{t.shortCode}</label>
            <input id="shortNoticeCode" type="text" name="shortNoticeCode" autoComplete="off" maxLength={30} value={form.shortNoticeCode} onChange={set} className={field} placeholder={t.shortPlaceholder} />
          </div>
        )}
        <div className="sm:col-span-2">
          <label htmlFor="flightNumber" className={label}>{fromAirport ? t.flightNumber : t.flightNumberOptional}</label>
          <input id="flightNumber" name="flightNumber" value={form.flightNumber} onChange={set} required={fromAirport} maxLength={10} placeholder={t.flightPlaceholder} className={field} />
        </div>
      </div>

      {roundTrip && (
        <fieldset className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <legend className={`${label} sm:col-span-2`}>{t.returnLegend}</legend>
          <div>
            <label htmlFor="returnDate" className={label}>{t.returnDate}</label>
            <input id="returnDate" type="date" name="returnDate" min={form.date || today()} value={form.returnDate} onChange={set} required className={field} />
          </div>
          <div>
            <label htmlFor="returnTime" className={label}>{t.returnTime}</label>
            <input id="returnTime" type="time" name="returnTime" value={form.returnTime} onChange={set} required className={field} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="returnFlightNumber" className={label}>{t.returnFlight}</label>
            <input id="returnFlightNumber" name="returnFlightNumber" value={form.returnFlightNumber} onChange={set} maxLength={10} placeholder={t.returnFlightPlaceholder} className={field} />
          </div>
        </fieldset>
      )}

      <fieldset>
        <legend className={label}>{quote
          ? (roundTrip ? t.quoteAddressRound : fromAirport ? t.quoteAddressDrop : t.quoteAddressPick)
          : (roundTrip ? t.addressRound(dest.name) : fromAirport ? t.addressDrop(dest.name) : t.addressPick(dest.name))}</legend>
        <div className="grid grid-cols-6 gap-3">
          <input aria-label={t.street} name="street" value={form.street} onChange={set} required placeholder={t.street} className={`${field} col-span-4`} />
          <input aria-label={t.number} name="number" value={form.number} onChange={set} required={!quote} placeholder={t.numberPlaceholder} className={`${field} col-span-2`} />
          {quote ? (
            <input aria-label={t.postcode} name="postalCode" value={form.postalCode} onChange={set} required maxLength={12} placeholder={t.postcode} className={`${field} col-span-2`} />
          ) : (
            <input aria-label={t.postcode} name="postalCode" value={form.postalCode} onChange={set} required pattern="(L-?)?\d{4}" placeholder={t.postcode} className={`${field} col-span-3`} />
          )}
          <input aria-label={t.city} name="city" value={form.city} onChange={set} required placeholder={t.city} className={`${field} ${quote ? 'col-span-4' : 'col-span-3'}`} />
          {quote && <input aria-label={t.country} name="country" value={form.country} onChange={set} required maxLength={40} placeholder={t.country} className={`${field} col-span-6`} />}
        </div>
        <p className="text-xs text-gray-600 mt-1">{quote ? t.quoteAddressHint : t.addressHint}</p>
      </fieldset>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div><label htmlFor="firstName" className={label}>{t.firstName}</label><input id="firstName" name="firstName" value={form.firstName} onChange={set} required className={field} /></div>
        <div><label htmlFor="lastName" className={label}>{t.lastName}</label><input id="lastName" name="lastName" value={form.lastName} onChange={set} required className={field} /></div>
        <div><label htmlFor="email" className={label}>{t.email}</label><input id="email" type="email" name="email" value={form.email} onChange={set} required className={field} /></div>
        <div><label htmlFor="phone" className={label}>{t.phone}</label><input id="phone" type="tel" name="phone" value={form.phone} onChange={set} required placeholder={t.phonePlaceholder} className={field} /></div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="luggageCount" className={label}>{t.suitcases}</label>
          <select id="luggageCount" name="luggageCount" value={form.luggageCount} onChange={set} required className={field}>
            <option value="" disabled>{t.selectPlaceholder}</option>
            {Array.from({ length: 13 }, (_, i) => <option key={i} value={i}>{i}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="handLuggageCount" className={label}>{t.handLuggage}</label>
          <select id="handLuggageCount" name="handLuggageCount" value={form.handLuggageCount} onChange={set} required className={field}>
            <option value="" disabled>{t.selectPlaceholder}</option>
            {Array.from({ length: 13 }, (_, i) => <option key={i} value={i}>{i}</option>)}
          </select>
        </div>
        <p className="col-span-2 -mt-2 text-xs text-gray-500">{t.luggageHint}</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="childSeatsCount" className={label}>{t.childSeats}</label>
          <select id="childSeatsCount" name="childSeatsCount" value={form.childSeatsCount} onChange={set} className={field}>
            {[0, 1, 2].map((i) => <option key={i} value={i}>{i}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="boosterSeatsCount" className={label}>{t.boosterSeats}</label>
          <select id="boosterSeatsCount" name="boosterSeatsCount" value={form.boosterSeatsCount} onChange={set} className={field}>
            {[0, 1, 2].map((i) => <option key={i} value={i}>{i}</option>)}
          </select>
        </div>
      </div>

      {t.heardLabel && <div>
        <label htmlFor="recommendedBy" className={label}>{t.heardLabel}</label>
        <select id="recommendedBy" name="recommendedBy" value={form.recommendedBy} onChange={set} className={field}>
          <option value="">{t.selectPlaceholder}</option>
          {Object.entries(t.heardOptions || {}).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>}

      <div>
        <label htmlFor="notes" className={label}>{t.notes}</label>
        <textarea id="notes" name="notes" rows="2" maxLength={500} value={form.notes} onChange={set} className={field} />
      </div>

      <div className="p-4 rounded-lg bg-spero/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <p className="text-sm text-gray-700">{quote ? t.quotePriceLine : <>{roundTrip ? t.priceLineRound : t.priceLineOne} · {t.perVehicle} · {Number(form.passengers) <= 4 ? t.pax14 : t.pax58}</>}</p>
          <p className="text-2xl font-bold text-gray-900">
            {t.eur(price)}
            {roundTrip && fullPrice && <span className="ml-2 text-base font-normal text-gray-500 line-through">{t.eur(fullPrice)}</span>}
          </p>
        </div>
        <p className="text-sm text-gray-700">{t.noNight}</p>
      </div>

      {!quote && (
      <p className={holiday ? 'text-sm p-3 rounded-md border-2 border-amber-300 bg-amber-50 text-amber-900' : 'text-xs text-gray-600'} role={holiday ? 'status' : undefined}>
        {holiday && <strong>{t.holidayIncluded}</strong>}
        {t.holidayInfo}
      </p>
      )}

      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" name="acceptTerms" checked={form.acceptTerms} onChange={set} required className="mt-1 h-4 w-4" />
        <span>
          {t.terms}
          {roundTrip && t.termsRound}
        </span>
      </label>

      {error && <p className="text-sm text-red-700" role="alert">{error}</p>}

      <button type="submit" disabled={busy || shortNoticeBlocked} className="w-full sm:w-auto px-8 py-3 rounded-md bg-spero text-white font-semibold text-lg disabled:opacity-60">
        {busy ? t.wait : t.continuePay(price)}
      </button>
      {!quote && <p className="text-xs text-gray-600">{t.minHours(EN_MIN_HOURS_AHEAD)} <a className="underline" href={EN_PHONE_HREF}>{EN_PHONE}</a>.</p>}
      </>
      )}
    </form>
  );
}
