// Conteúdos em português das páginas /pt. Os preços vêm de enTransfers.js (única fonte de preços,
// idêntica ao servidor backend/src/config/transferPrices.js).
// Só os destinos com « slug » têm página própria em português; os outros podem ser reservados no formulário.
import { EN_DESTINATIONS } from './enTransfers';

const PT_CONTENT = {
  brussels: {
    slug: 'bruxelas',
    name: 'Bruxelas',
    travelTime: '50–60 min',
    areas: [
      'Grand-Place e centro histórico',
      'Bairro europeu (instituições da UE)',
      'Estação de Bruxelas-Midi',
      'Louise, Ixelles e Saint-Gilles',
      'Brussels Expo e Heysel'
    ],
    publicTransport: 'Há um autocarro direto entre o aeroporto e a estação de Bruxelas-Midi, ou pode apanhar um autocarro até à estação de Charleroi-Central e depois um comboio. Em ambos os casos, ainda tem de ir da estação até ao hotel.',
    tip: 'Nos dias úteis, o trânsito na circular de Bruxelas (R0) pode ser intenso nas horas de ponta. O motorista escolhe o melhor caminho: o preço não muda.',
    intro: 'Do aeroporto de Charleroi diretamente para o seu hotel, apartamento ou escritório em Bruxelas: sem autocarro até Bruxelas-Midi e sem metro com as malas.',
    highlights: ['Qualquer morada nos 19 municípios de Bruxelas', 'Grand-Place, bairro europeu, estação de Bruxelas-Midi', 'Ideal para chegadas tardias, quando já não há autocarros']
  },
  bruges: {
    slug: 'bruges',
    name: 'Bruges',
    travelTime: '1h30–1h45',
    areas: [
      'Markt e o Campanário (Belfort)',
      'Praça Burg e os canais',
      'Zona da estação de Bruges',
      'Hotéis do centro histórico',
      'Zeebrugge e a costa, a pedido'
    ],
    publicTransport: 'Um autocarro direto da Flibco chega a Bruges em cerca de 2h20. De comboio, precisa do autocarro A1 até Charleroi-Central, de um comboio para Bruxelas e depois de um segundo comboio para Bruges.',
    tip: 'Algumas zonas do centro histórico de Bruges têm trânsito condicionado. O motorista deixa-o o mais perto possível da entrada do hotel.',
    intro: 'Do avião diretamente para o centro medieval de Bruges, sem mudar de comboio em Bruxelas e sem arrastar as malas pela calçada.',
    highlights: ['Chegada ao seu hotel no centro histórico', 'Sem mudança de comboio em Bruxelas', 'Ideal para famílias e grupos até 8 pessoas']
  },
  ghent: {
    slug: 'gante',
    name: 'Gante',
    travelTime: '1h15',
    areas: [
      'Korenmarkt e Graslei',
      'Zona do castelo de Gravensteen',
      'Estação Gent-Sint-Pieters',
      'Zona universitária e Citadelpark',
      'Flanders Expo'
    ],
    publicTransport: 'Um autocarro direto da Flibco chega a Gante em cerca de 1h40 e para perto da estação Gent-Sint-Pieters, fora do centro histórico. De comboio, precisa do autocarro A1 até Charleroi-Central e de pelo menos uma mudança, muitas vezes em Bruxelas.',
    tip: 'O centro de Gante (Gent, em neerlandês) tem zonas pedonais e um plano de circulação próprio. O motorista conhece os acessos aos hotéis do centro.',
    intro: 'Um transfer privado direto do aeroporto de Charleroi para Gante (Gent), com preço fixo por veículo e não por pessoa.',
    highlights: ['Chegada à sua porta em Gante', 'Preço fixo, seja qual for o trânsito', 'Ideal para famílias e grupos até 8 pessoas']
  },
  antwerp: { name: 'Antuérpia', travelTime: '1h15–1h30' },
  namur: { name: 'Namur', travelTime: '35 min' },
  pairidaiza: { name: 'Pairi Daiza', travelTime: '35–40 min' },
  dinant: { name: 'Dinant', travelTime: '50 min' },
  waterloo: { name: 'Waterloo', travelTime: '30–35 min' },
  lln: { name: 'Louvain-la-Neuve', travelTime: '35–40 min' },
  durbuy: { name: 'Durbuy', travelTime: '1h15' },
  leuven: { name: 'Lovaina', travelTime: '1h' },
  liege: { name: 'Liège', travelTime: '1h15' },
  spa: { name: 'Spa-Francorchamps', travelTime: '1h30–1h45' },
  luxembourg: { name: 'Luxemburgo', travelTime: '2h30' }
};

export const PT_DESTINATIONS = EN_DESTINATIONS.map((d) => ({
  key: d.key,
  distanceKm: d.distanceKm,
  small: d.small,
  large: d.large,
  ...PT_CONTENT[d.key]
}));

export const ptPath = (d) => `/pt/aeroporto-charleroi-${d.slug}`;
// Adresse de la page portugaise d'une destination, ou null si elle n'existe pas (pour les balises hreflang)
export const ptUrl = (key) => (PT_CONTENT[key]?.slug ? `https://spero-navette.be${ptPath(PT_CONTENT[key])}` : null);
