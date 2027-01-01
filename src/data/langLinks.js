// Correspondance des pages touristes entre langues, pour le sélecteur EN | IT | ES (fichier léger, chargé partout)
import { NEED_KEYS, needPath } from './needSlugs';

const LANGS = ['en', 'it', 'es'];
const PREFIX = ['/en/charleroi-airport-to-', '/it/aeroporto-charleroi-', '/es/aeropuerto-charleroi-'];
// Adresse de chaque destination : [en, it, es]
const DESTINATIONS = [
  ['brussels', 'bruxelles', 'bruselas'],
  ['bruges', 'bruges', 'brujas'],
  ['ghent', 'gand', 'gante'],
  ['antwerp', 'anversa', 'amberes'],
  ['namur', 'namur', 'namur'],
  ['pairi-daiza', 'pairi-daiza', 'pairi-daiza'],
  ['dinant', 'dinant', 'dinant'],
  ['waterloo', 'waterloo', 'waterloo'],
  ['louvain-la-neuve', 'louvain-la-neuve', 'louvain-la-neuve'],
  ['durbuy', 'durbuy', 'durbuy'],
  ['leuven', 'lovanio', 'lovaina'],
  ['liege', 'liegi', 'lieja'],
  ['spa-francorchamps', 'spa-francorchamps', 'spa-francorchamps'],
  ['luxembourg', 'lussemburgo', 'luxemburgo']
];

const GROUPS = [
  ...DESTINATIONS.map((d) => d.map((slug, i) => PREFIX[i] + slug)),
  ...NEED_KEYS.map((k) => LANGS.map((l) => needPath(l, k)))
];

// Même page dans une autre langue ; à défaut, null (le sélecteur garde alors l'accueil)
export const samePage = (pathname, lang) => {
  const path = pathname.replace(/\/+$/, '');
  const group = GROUPS.find((g) => g.includes(path));
  return group?.[LANGS.indexOf(lang)] || null;
};
