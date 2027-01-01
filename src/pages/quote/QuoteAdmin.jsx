import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';

// Page privée /devis : Manuel crée un lien de réservation à prix convenu, à envoyer sur WhatsApp.
const store = {
  get: (k) => { try { return window.localStorage.getItem(k) || ''; } catch { return ''; } },
  set: (k, v) => { try { window.localStorage.setItem(k, v); } catch { /* navigation privée */ } }
};

const MESSAGE = {
  fr: (price, url) => `Voici le lien pour finaliser votre réservation et payer en toute sécurité (${price} €). Il vous suffit de compléter les détails du trajet et vous recevrez directement la confirmation par e-mail :\n${url}`,
  it: (price, url) => `Ecco il link per completare la prenotazione e pagare in modo sicuro (${price} €). Basta inserire i dettagli del viaggio e riceverai subito la conferma via e-mail:\n${url}`,
  es: (price, url) => `Aquí tienes el enlace para completar la reserva y pagar de forma segura (${price} €). Solo tienes que rellenar los datos del viaje y recibirás la confirmación por e-mail al momento:\n${url}`,
  en: (price, url) => `Here is your link to complete your booking and pay securely (€${price}). Just fill in your trip details and you will receive your confirmation by e-mail right away:\n${url}`
};

const QuoteAdmin = () => {
  const [password, setPassword] = useState(store.get('spero_quote_pw'));
  const [price, setPrice] = useState('');
  const [lang, setLang] = useState('it');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setResult(null); setCopied(''); setBusy(true);
    try {
      const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const res = await fetch(`${baseUrl}/api/transfers/quote-link`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password, price: Number(price), lang, note })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message || 'Erreur, réessaie.');
      store.set('spero_quote_pw', password);
      setResult({ ...data, message: MESSAGE[data.lang](data.price, data.url) });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const copy = async (text, what) => {
    try { await navigator.clipboard.writeText(text); setCopied(what); } catch { setCopied(''); }
  };

  const field = 'w-full p-3 border border-gray-300 rounded-md bg-white text-lg';
  return (
    <div className="max-w-md mx-auto py-8 px-2">
      <Helmet>
        <title>Lien de devis | Spero Navette</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <h1 className="text-2xl font-bold mb-1">Lien de réservation sur devis</h1>
      <p className="text-sm text-gray-600 mb-6">Le client remplit ses infos et paie ce prix. Lien valable 7 jours.</p>

      <form onSubmit={submit} className="space-y-4">
        <div>
          <label htmlFor="pw" className="block text-sm font-medium mb-1">Mot de passe</label>
          <input id="pw" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required className={field} />
        </div>
        <div>
          <label htmlFor="price" className="block text-sm font-medium mb-1">Prix total convenu (€)</label>
          <input id="price" type="number" inputMode="numeric" min="10" max="5000" step="1" value={price} onChange={(e) => setPrice(e.target.value)} required className={field} placeholder="ex. 180" />
        </div>
        <fieldset>
          <legend className="block text-sm font-medium mb-1">Langue du client</legend>
          <div className="grid grid-cols-2 gap-3">
            {[['fr', '🇧🇪 Français'], ['it', '🇮🇹 Italien'], ['es', '🇪🇸 Espagnol'], ['pt', '🇵🇹 Portugais'], ['en', '🇬🇧 Anglais']].map(([v, l]) => (
              <label key={v} className={`flex items-center justify-center gap-2 p-3 border-2 rounded-md cursor-pointer ${lang === v ? 'border-spero bg-spero/5 font-semibold' : 'border-gray-200'}`}>
                <input type="radio" name="lang" value={v} checked={lang === v} onChange={() => setLang(v)} className="sr-only" />
                {l}
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor="note" className="block text-sm font-medium mb-1">Note pour toi (facultatif)</label>
          <input id="note" value={note} onChange={(e) => setNote(e.target.value)} maxLength={60} className={field} placeholder="ex. Rossi – Pétange" />
          <p className="text-xs text-gray-500 mt-1">Apparaît dans ton mail de réservation.</p>
        </div>
        {error && <p className="text-red-700 text-sm" role="alert">{error}</p>}
        <button type="submit" disabled={busy} className="w-full py-3 rounded-md bg-spero text-white font-semibold text-lg disabled:opacity-60">
          {busy ? 'Création…' : 'Créer le lien'}
        </button>
      </form>

      {result && (
        <div className="mt-8 p-4 rounded-lg border-2 border-green-200 bg-green-50 space-y-3">
          <p className="font-semibold">✅ Lien créé : {result.price} € ({{ fr: 'français', it: 'italien', es: 'espagnol' }[result.lang] || 'anglais'})</p>
          <p className="text-xs break-all text-gray-700">{result.url}</p>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(result.message)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center py-3 rounded-md bg-green-600 text-white font-semibold"
          >
            Envoyer sur WhatsApp
          </a>
          <div className="grid grid-cols-2 gap-3">
            <button type="button" onClick={() => copy(result.message, 'msg')} className="py-2 rounded-md border-2 border-gray-300 font-medium">
              {copied === 'msg' ? 'Copié ✓' : 'Copier le message'}
            </button>
            <button type="button" onClick={() => copy(result.url, 'url')} className="py-2 rounded-md border-2 border-gray-300 font-medium">
              {copied === 'url' ? 'Copié ✓' : 'Copier le lien'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuoteAdmin;
