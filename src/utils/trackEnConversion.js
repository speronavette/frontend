// Suivi d'un transfert anglais payé (Stripe) dans Google Ads et GA4.
// Même action de conversion que les réservations françaises : Google Ads la
// répartit par campagne, donc la campagne "EN | Charleroi Airport Transfers"
// affiche ses propres conversions.
// Une seule fois par réservation (si la page est rechargée, rien n'est renvoyé).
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
  const send = () => {
    if (!window.gtag) return false;
    window.gtag('event', 'conversion', {
      send_to: 'AW-704820281/KeZGCNiw36waELnoitAC',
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
