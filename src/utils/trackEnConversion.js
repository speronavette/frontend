// Suivi d'un transfert anglais payé (Stripe) dans Google Ads et GA4.
// Action de conversion dédiée « Réservation transfert en ligne (EN/IT/ES) »
// (catégorie Achat, principale), avec le montant payé. L'action française
// « Achat (Chargement de page confirmation) » ne compte que les URL contenant
// "confirmation" : elle ne voyait jamais les paiements EN/IT/ES.
// Une seule fois par réservation (si la page est rechargée, rien n'est renvoyé).
// Le site charge Google Tag Manager, pas gtag.js : window.gtag n'existe pas forcément.
// Sans lui, rien n'était envoyé à Google Ads. On charge donc gtag.js pour le compte Ads
// au moment du paiement (une seule fois), puis on envoie la conversion.
const ADS_ID = 'AW-704820281';
export function ensureGtag() {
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
    window.gtag('config', ADS_ID);
  }
  return true;
}

export default function trackEnConversion({ bookingReference, amount, destination }) {
  if (typeof window === 'undefined' || !bookingReference) return;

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
  const send = () => {
    if (!window.gtag) return false;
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
        item_name: 'EN private transfer',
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
