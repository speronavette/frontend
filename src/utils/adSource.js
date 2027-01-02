// Repère les clients arrivés par une annonce Google, pour l'inscrire dans la réservation.
// Google ajoute gclid (ou gbraid/wbraid) et gad_campaignid à l'adresse de la page.
// Rien n'est stocké par nous : on garde l'info en mémoire le temps de la visite, et pour
// un retour plus tard on lit le cookie que la balise Google a déjà posé (s'il a été accepté).
// Seul le nom de la campagne part avec la réservation, jamais l'identifiant du clic.
import { hasConsent } from './consent';

const CAMPAIGNS = {
  24576055090: 'en',
  24583189178: 'it',
  24620189695: 'es',
  24696765487: 'pt'
};
const MAX_AGE_DAYS = 30;
let landing = '';

export function readLandingAd(search) {
  const q = new URLSearchParams(search || '');
  if (!q.get('gclid') && !q.get('gbraid') && !q.get('wbraid')) return '';
  return CAMPAIGNS[q.get('gad_campaignid')] || 'google_ads';
}

export function readCookieAd(cookie, now = Date.now()) {
  // Format Google : _gcl_aw=GCL.<secondes>.<identifiant>
  const recent = [...String(cookie || '').matchAll(/(?:^|;\s*)_gcl_(?:aw|gb)=[^;]*?\.(\d{10})\./g)]
    .some((m) => now - Number(m[1]) * 1000 < MAX_AGE_DAYS * 86400000);
  return recent ? 'google_ads' : '';
}

// Appelé au chargement du site, avant toute navigation interne
export function captureAdSource() {
  try { landing = readLandingAd(window.location.search) || landing; } catch (e) { /* rien */ }
}

export function getAdSource() {
  try { return landing || (hasConsent() ? readCookieAd(document.cookie) : ''); } catch (e) { return landing; }
}
