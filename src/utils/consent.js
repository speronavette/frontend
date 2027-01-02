// Choix du visiteur pour les cookies Google (Analytics et Ads).
// Tant qu'il n'a pas accepté, aucun script Google n'est chargé et rien ne lui est envoyé.
const KEY = 'spero_cookies';
const MONTHS = 6; // on redemande après 6 mois
const GTM_ID = 'GTM-5ZT8KSZD';
let memory = ''; // si le stockage est indisponible, le choix vaut au moins pour la visite

export function getConsent() {
  if (memory) return memory;
  try {
    const { choice, at } = JSON.parse(window.localStorage.getItem(KEY) || '{}');
    const fresh = Date.now() - Number(at) < MONTHS * 30 * 86400000;
    return fresh && (choice === 'yes' || choice === 'no') ? choice : '';
  } catch (e) {
    return '';
  }
}
export const hasConsent = () => getConsent() === 'yes';

export function loadGoogle() {
  if (window.__speroGtm || !hasConsent()) return;
  window.__speroGtm = true;
  window.dataLayer = window.dataLayer || [];
  function tag() { window.dataLayer.push(arguments); }
  // Signal demandé par Google en Europe (Consent Mode v2).
  // Pas de publicité personnalisée (reciblage) : le texte du bandeau ne demande que la mesure.
  tag('consent', 'default', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'denied', analytics_storage: 'granted' });
  const start = () => {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
    document.head.appendChild(s);
  };
  // Après le chargement de la page, pour ne pas la ralentir
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
}

function deleteGoogleCookies() {
  const host = window.location.hostname.replace(/^www\./, '');
  document.cookie.split(';').map((c) => c.split('=')[0].trim())
    .filter((n) => /^(_ga|_gid|_gat|_gcl|_gac)/.test(n))
    .forEach((n) => ['', `; domain=${host}`, `; domain=.${host}`].forEach((d) => {
      document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`;
    }));
}

export function setConsent(choice) {
  memory = choice;
  try { window.localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now() })); } catch (e) { /* rien */ }
  if (choice === 'yes') {
    loadGoogle();
  } else {
    try { window.sessionStorage.removeItem('spero_user_data'); } catch (e) { /* rien */ }
    deleteGoogleCookies();
    // Google tournait déjà (accord retiré) : on recharge pour l'arrêter vraiment
    if (window.__speroGtm || window.__speroAdsTagLoaded) window.location.reload();
  }
}

export const openCookieChoice = () => window.dispatchEvent(new Event('spero-cookies'));
