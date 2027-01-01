import React from 'react';
import { Link } from 'react-router-dom';
import { EN_PHONE, EN_EMAIL, EN_WHATSAPP_HREF } from '../../data/enTransfers';
import { PT_DESTINATIONS, ptPath } from '../../data/ptTransfers';
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '../../data/business';

export const WhyUs = () => (
  <section className="grid gap-4 sm:grid-cols-3">
    {[
      ['Preço fixo por veículo', 'Um preço de 1 a 4 passageiros e outro de 5 a 8. Não é por pessoa, não há tarifas dinâmicas nem suplemento noturno.'],
      ['Nós esperamos por si', 'O motorista acompanha o seu voo e adapta-se à hora real de aterragem. Se o voo se atrasar, poderá ter de esperar alguns minutos à saída.'],
      ['Ponto de encontro simples', 'O motorista espera-o em frente aos elevadores, no exterior, depois dos torniquetes, com uma placa com o seu nome, e ajuda-o com a bagagem.']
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
      <caption className="sr-only">Preços dos transfers privados a partir do aeroporto de Charleroi, por veículo</caption>
      <thead className="bg-gray-50 text-sm text-gray-700">
        <tr>
          <th scope="col" className="p-3">Aeroporto de Charleroi ↔</th>
          <th scope="col" className="p-3">1–4 passageiros</th>
          <th scope="col" className="p-3">5–8 passageiros</th>
          <th scope="col" className="p-3 hidden sm:table-cell">Duração</th>
        </tr>
      </thead>
      <tbody>
        {PT_DESTINATIONS.map((d) => (
          <tr key={d.key} className="border-t border-gray-100">
            <th scope="row" className="p-3 font-semibold">
              {d.slug ? <Link to={ptPath(d)} className="text-spero hover:underline">{d.name}</Link> : d.name}
            </th>
            <td className="p-3 font-bold">{d.small} €</td>
            <td className="p-3 font-bold">{d.large} €</td>
            <td className="p-3 text-gray-700 hidden sm:table-cell">{d.travelTime}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs text-gray-600 mt-2">O mesmo preço nos dois sentidos. Reserve também o regresso e poupe 5 %. Outro destino? Peça um orçamento por <a className="underline" href={`mailto:${EN_EMAIL}`}>e-mail</a> ou <a className="underline" href={EN_WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">WhatsApp</a>.</p>
  </div>
);

export const Cancellation = () => (
  <section className="bg-white rounded-lg border border-gray-200 p-6">
    <h2 className="text-xl font-semibold mb-3">Condições de cancelamento</h2>
    <ul className="list-disc pl-6 space-y-1 text-gray-700">
      <li>Mais de 48 horas antes da recolha: reembolso total</li>
      <li>Entre 48 e 24 horas antes da recolha: reembolso de 50 %</li>
      <li>Menos de 24 horas antes da recolha ou não comparência: sem reembolso</li>
    </ul>
    <p className="mt-3 text-gray-700">
      <strong>A ida e volta</strong> é reservada como um único pacote a preço reduzido. Se um dos dois transfers for
      cancelado com menos de 24 horas de antecedência, ou em caso de não comparência, a ida e volta completa não é reembolsável.
    </p>
  </section>
);

export const ptFaq = [
  ['O preço é por pessoa ou por veículo?', 'Por veículo. Um preço de 1 a 4 passageiros e outro de 5 a 8 passageiros, bagagem incluída.'],
  ['O que acontece se o meu voo se atrasar?', 'O motorista acompanha o voo e adapta-se à hora real de aterragem, sem limite de espera e sem custo adicional. Se o voo se atrasar, poderá ter de esperar alguns minutos pelo motorista à saída.'],
  ['Onde encontro o meu motorista?', 'No aeroporto de Charleroi, em frente aos elevadores, no exterior, depois dos torniquetes. O motorista tem uma placa com o seu nome e contacta-o por telefone ou SMS.'],
  ['Há suplemento noturno?', 'Não. O preço é o mesmo de dia e de noite. Apenas as festas de fim de ano têm um suplemento de 50 %: das 14h00 de 24 de dezembro até ao final do dia 25, e das 14h00 de 31 de dezembro até ao final do dia 1 de janeiro.'],
  ['Há desconto para ida e volta?', 'Sim. Reserve em conjunto o transfer de chegada e o de partida e poupe 5 % no total.'],
  ['Posso reservar à última hora?', `Escreva-nos por WhatsApp (${EN_PHONE}): se houver um motorista livre, confirmamos de imediato. Se reservar com pelo menos 48 horas de antecedência, o motorista está garantido.`],
  ['Podem levar-me a outro destino?', `Sim, a qualquer lugar da Bélgica e dos países vizinhos, a pedido. Envie-nos os detalhes por e-mail (${EN_EMAIL}) ou WhatsApp (${EN_PHONE}) e damos-lhe um preço fixo.`],
  ['Como se paga?', 'Online, com cartão, no momento da reserva (Visa, Mastercard e outros cartões aceites pelo nosso prestador de pagamentos Stripe). Recebe de imediato um e-mail de confirmação.'],
  ['Têm cadeiras para crianças?', 'Sim, gratuitas: até duas cadeiras de criança por veículo, além de assentos elevatórios. Basta selecioná-los ao reservar.'],
  ['Posso escrever em português?', 'Sim. Pode escrever-nos em português por WhatsApp ou por e-mail e respondemos-lhe por escrito em português.']
];

export const Faq = ({ extra = [] }) => (
  <section>
    <h2 className="text-2xl font-semibold mb-4">Perguntas frequentes</h2>
    <div className="space-y-3">
      {[...extra, ...ptFaq].map(([q, a]) => (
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
  inLanguage: 'pt-PT',
  mainEntity: [...extra, ...ptFaq].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
});

export const RatingLine = () => (
  <p className="text-sm text-gray-800"><span className="text-yellow-500">★★★★★</span> <strong>{GOOGLE_RATING}/5 no Google</strong> · {GOOGLE_REVIEW_COUNT} avaliações</p>
);
