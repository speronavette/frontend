import React from 'react';
import { Link } from 'react-router-dom';
import { NEEDS } from '../../data/needPages';
import { NEED_KEYS, needPath } from '../../data/needSlugs';

const TITLE = { en: 'Useful guides for your trip', it: 'Guide utili per il tuo viaggio', es: 'Guías útiles para tu viaje' };

const NeedLinks = ({ lang, except }) => (
  <section>
    <h2 className="text-xl font-semibold mb-3">{TITLE[lang]}</h2>
    <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2 text-gray-700">
      {NEED_KEYS.filter((k) => k !== except).map((k) => (
        <li key={k}><Link to={needPath(lang, k)} className="text-spero underline">{NEEDS[lang][k].link}</Link></li>
      ))}
    </ul>
  </section>
);

export default NeedLinks;
