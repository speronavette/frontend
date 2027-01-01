import React from 'react';
import { Link } from 'react-router-dom';
import { EN_PHONE, EN_EMAIL, EN_WHATSAPP_HREF } from '../../data/enTransfers';
import { ES_DESTINATIONS, esPath } from '../../data/esTransfers';
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '../../data/business';

export const WhyUs = () => (
  <section className="grid gap-4 sm:grid-cols-3">
    {[
      ['Precio fijo por vehículo', 'Un precio de 1 a 4 pasajeros y otro de 5 a 8. No por persona, sin tarifas dinámicas y sin recargo nocturno.'],
      ['Nosotros te esperamos', 'Tu conductor sigue tu vuelo y se adapta a la hora real de aterrizaje. Si el vuelo se retrasa, puede que tengas que esperar unos minutos en la salida.'],
      ['Punto de encuentro sencillo', 'Tu conductor te espera delante de los ascensores, en el exterior después de los tornos, con un cartel con tu nombre, y te ayuda con el equipaje.']
    ].map(([t, d]) => (
      <div key={t} className="bg-white rounded-lg border border-gray-200 p-5">
        <h3 className="font-semibold text-gray-900 mb-1">{t}</h3>
        <p className="text-sm text-gray-700">{d}</p>
      </div>
    ))}
  </section>
);

export const PriceTable = () => (
  <div className="overflow-x-auto">
    <table className="w-full text-left bg-white rounded-lg border border-gray-200">
      <caption className="sr-only">Precios de los traslados privados desde el aeropuerto de Charleroi, por vehículo</caption>
      <thead className="bg-gray-50 text-sm text-gray-700">
        <tr>
          <th scope="col" className="p-3">Aeropuerto de Charleroi ↔</th>
          <th scope="col" className="p-3">1–4 pasajeros</th>
          <th scope="col" className="p-3">5–8 pasajeros</th>
          <th scope="col" className="p-3 hidden sm:table-cell">Duración</th>
        </tr>
      </thead>
      <tbody>
        {ES_DESTINATIONS.map((d) => (
          <tr key={d.key} className="border-t border-gray-100">
            <th scope="row" className="p-3 font-semibold">
              <Link to={esPath(d)} className="text-spero hover:underline">{d.name}</Link>
            </th>
            <td className="p-3 font-bold">{d.small} €</td>
            <td className="p-3 font-bold">{d.large} €</td>
            <td className="p-3 text-gray-700 hidden sm:table-cell">{d.travelTime}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs text-gray-600 mt-2">Mismo precio en ambos sentidos. Reserva también la vuelta y ahorra un 5 %. ¿Otro destino? Pide presupuesto por <a className="underline" href={`mailto:${EN_EMAIL}`}>e-mail</a> o <a className="underline" href={EN_WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">WhatsApp</a>.</p>
  </div>
);

export const Cancellation = () => (
  <section className="bg-white rounded-lg border border-gray-200 p-6">
    <h2 className="text-xl font-semibold mb-3">Condiciones de cancelación</h2>
    <ul className="list-disc pl-6 space-y-1 text-gray-700">
      <li>Más de 48 horas antes de la recogida: reembolso total</li>
      <li>Entre 48 y 24 horas antes de la recogida: reembolso del 50 %</li>
      <li>Menos de 24 horas antes de la recogida o no presentarse: sin reembolso</li>
    </ul>
    <p className="mt-3 text-gray-700">
      <strong>La ida y vuelta</strong> se reserva como un único paquete con precio reducido. Si uno de los dos traslados se
      cancela con menos de 24 horas de antelación, o en caso de no presentarse, la ida y vuelta completa no es reembolsable.
    </p>
  </section>
);

export const esFaq = [
  ['¿El precio es por persona o por vehículo?', 'Por vehículo. Un precio de 1 a 4 pasajeros y otro de 5 a 8 pasajeros, equipaje incluido.'],
  ['¿Qué pasa si mi vuelo se retrasa?', 'Tu conductor sigue el vuelo y se adapta a la hora real de aterrizaje, sin límite de espera y sin coste adicional. Si el vuelo se retrasa, puede que tengas que esperar unos minutos a tu conductor en la salida.'],
  ['¿Dónde me encuentro con mi conductor?', 'En el aeropuerto de Charleroi, delante de los ascensores, en el exterior después de los tornos. Tu conductor lleva un cartel con tu nombre y te contacta por teléfono o SMS.'],
  ['¿Hay recargo nocturno?', 'No. El precio es el mismo de día y de noche. Solo las fiestas de fin de año tienen un recargo del 50 %: desde las 14:00 del 24 de diciembre hasta el final del 25, y desde las 14:00 del 31 de diciembre hasta el final del 1 de enero.'],
  ['¿Hay descuento por ida y vuelta?', 'Sí. Reserva juntos el traslado de llegada y el de salida y ahorra un 5 % sobre el total.'],
  ['¿Puedo reservar en el último momento?', `Escríbenos por WhatsApp (${EN_PHONE}): si hay un conductor libre, te lo confirmamos enseguida. Reservando con al menos 48 horas de antelación, el conductor está garantizado.`],
  ['¿Podéis llevarme a otro destino?', `Sí, a cualquier lugar de Bélgica y de los países vecinos bajo petición. Envíanos los detalles por e-mail (${EN_EMAIL}) o WhatsApp (${EN_PHONE}) y te damos un precio fijo.`],
  ['¿Cómo se paga?', 'En línea con tarjeta al reservar (Visa, Mastercard y otras tarjetas aceptadas por nuestro proveedor de pagos Stripe). Recibes al momento un e-mail de confirmación.'],
  ['¿Tenéis sillas para niños?', 'Sí, gratis: hasta dos sillas infantiles por vehículo, además de elevadores. Solo tienes que seleccionarlas al reservar.'],
  ['¿Habláis español?', 'Puedes escribirnos en español por WhatsApp o por e-mail y te responderemos.']
];

export const Faq = ({ extra = [] }) => (
  <section>
    <h2 className="text-2xl font-semibold mb-4">Preguntas frecuentes</h2>
    <div className="space-y-3">
      {[...extra, ...esFaq].map(([q, a]) => (
        <details key={q} className="bg-white rounded-lg border border-gray-200 p-4">
          <summary className="font-medium cursor-pointer">{q}</summary>
          <p className="mt-2 text-gray-700">{a}</p>
        </details>
      ))}
    </div>
  </section>
);

export const faqJsonLd = (extra = []) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage: 'es',
  mainEntity: [...extra, ...esFaq].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
});

export const RatingLine = () => (
  <p className="text-sm text-gray-800"><span className="text-yellow-500">★★★★★</span> <strong>{GOOGLE_RATING}/5 en Google</strong> · {GOOGLE_REVIEW_COUNT} opiniones</p>
);
