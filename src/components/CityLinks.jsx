import React from 'react';
import { Link } from 'react-router-dom';
import { CITY_PAGES } from '../data/cityPages';
import { pricesDB } from '../data/prices';
import { isPromoActive, applyPromo } from '../data/promo';

// Bloc « On vient vous chercher à » : liens vers les pages par commune, avec le prix vers l'aéroport choisi
const CityLinks = ({ airport = 'CRL', title = 'On vient vous chercher à' }) => {
  const promo = isPromoActive();
  const items = CITY_PAGES.map((c) => {
    const values = c.postalCodes.map((pc) => pricesDB[`${pc}-${airport}`]).filter(Boolean);
    const base = values.length ? Math.min(...values) : null;
    return { ...c, price: base ? (promo ? applyPromo(base) : base) : null };
  });

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-semibold text-spero mb-4 text-center">{title}</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {items.map((c) => (
          <Link
            key={c.slug}
            to={`/navette-aeroport-depuis-${c.slug}`}
            className="block bg-white rounded-lg border border-gray-200 p-4 text-center hover:border-spero"
          >
            <span className="block font-semibold text-gray-900">{c.name}</span>
            {c.price && <span className="block text-sm text-gray-700">dès {c.price} €</span>}
          </Link>
        ))}
      </div>
      <p className="text-center text-gray-700 mt-3">… et dans toutes les communes alentour : indiquez votre code postal dans le calculateur.</p>
    </section>
  );
};

export default CityLinks;
