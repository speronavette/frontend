// Suivi d'un transfert anglais payé (Stripe) dans Google Ads et GA4.
// Action de conversion dédiée « Réservation transfert en ligne (EN/IT/ES) »
// (catégorie Achat, principale), avec le montant payé. L'action française
// « Achat (Chargement de page confirmation) » ne compte que les URL contenant
// "confirmation" : elle ne voyait jamais les paiements EN/IT/ES.
// Une seule fois par réservation (si la page est rechargée, rien n'est renvoyé).
// Le site charge Google Tag Manager, pas gtag.js : window.gtag n'existe pas forcément.
// Sans lui, rien n'était envoyé à Google Ads. On charge donc gtag.js pour le compte Ads
// au moment du paiement (une seule fois), puis on envoie la conversion.
import { hasConsent } from './consent';

const ADS_ID = 'AW-704820281';
const GA4_ID = 'G-F5B5DN321P';
// Sans accord du visiteur pour les cookies : rien n'est chargé ni envoyé.
export function ensureGtag() {
  if (!hasConsent()) return false;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
  }
  if (!window.__speroAdsTagLoaded) {
    window.__speroAdsTagLoaded = true;
    const already = [...document.scripts].some((sc) => sc.src && sc.src.includes(`gtag/js?id=${ADS_ID}`));
    if (!already) {
      const sc = document.createElement('script');
      sc.async = true;
      sc.src = `https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`;
      document.head.appendChild(sc);
    }
    window.gtag('js', new Date());
    window.gtag('config', ADS_ID, { allow_enhanced_conversions: true });
    // Analytics (GA4) : sans cette ligne, les réservations n'arrivaient jamais dans Analytics
    // (0 événement clé), donc impossible de savoir d'où venait le client (Google, ChatGPT, pub…).
    // Pas de page vue ici : GTM les envoie déjà.
    window.gtag('config', GA4_ID, { send_page_view: false });
  }
  return true;
}

// Conversions améliorées : e-mail et téléphone du client, envoyés à Google (qui les chiffre)
// pour retrouver la personne qui a cliqué sur l'annonce, même si elle est passée par
// WhatsApp ou un autre navigateur avant de réserver.
const UD_KEY = 'spero_user_data';
function e164(raw) {
  let s = String(raw || '').replace(/[^\d+]/g, '');
  if (!s) return '';
  if (s.startsWith('00')) s = '+' + s.slice(2);
  if (s.startsWith('0') && s.length === 10) s = '+32' + s.slice(1);
  if (!s.startsWith('+')) s = '+' + s;
  const n = s.slice(1);
  return n.length >= 8 && n.length <= 15 ? s : '';
}
export function rememberUserData({ email, phone }) {
  if (!hasConsent()) return;
  try { window.sessionStorage.setItem(UD_KEY, JSON.stringify({ email, phone })); } catch (e) { /* rien */ }
}
function userData(email, phone) {
  if (!email && !phone) {
    try { ({ email, phone } = JSON.parse(window.sessionStorage.getItem(UD_KEY) || '{}')); } catch (e) { /* rien */ }
  }
  const ud = {};
  const em = String(email || '').trim().toLowerCase();
  if (em.includes('@')) ud.email = em;
  const ph = e164(phone);
  if (ph) ud.phone_number = ph;
  return Object.keys(ud).length ? ud : null;
}

export default function trackEnConversion({ bookingReference, amount, destination, email, phone }) {
  if (typeof window === 'undefined' || !bookingReference || !hasConsent()) return;

  const key = `en_conv_${bookingReference}`;
  try {
    if (window.sessionStorage.getItem(key)) return;
    window.sessionStorage.setItem(key, '1');
  } catch (e) {
    // stockage indisponible : on envoie quand même, Google déduplique via transaction_id
  }

  const value = Number(amount) || 0;
  ensureGtag();
  // Événement aussi poussé dans GTM (utilisable comme déclencheur si besoin)
  window.dataLayer.push({ event: 'transfer_paid', transaction_id: bookingReference, value, currency: 'EUR', destination: destination || '' });
  const ud = userData(email, phone);
  const send = () => {
    if (!window.gtag) return false;
    if (ud) window.gtag('set', 'user_data', ud);
    window.gtag('event', 'conversion', {
      send_to: 'AW-704820281/V1moCObXvckdELnoitAC',
      value,
      currency: 'EUR',
      transaction_id: bookingReference
    });
    window.gtag('event', 'purchase', {
      transaction_id: bookingReference,
      value,
      currency: 'EUR',
      items: [{
        item_name: `Transfert privé (${(window.location.pathname.match(/^\/(en|it|es|pt)\b/) || [, 'fr'])[1]})`,
        item_category: destination || 'charleroi-airport',
        price: value,
        quantity: 1
      }]
    });
    return true;
  };

  // gtag peut se charger un peu après la page : on réessaie quelques fois
  if (!send()) {
    let tries = 0;
    const timer = window.setInterval(() => {
      tries += 1;
      if (send() || tries >= 10) window.clearInterval(timer);
    }, 500);
  }
}
