export interface MotoModel {
  id: string;
  name: string;
  category: string;
  cc: string;
  highlight: string;
  price_from: string;
  specs: string[];
}

export interface PartItem {
  id: string;
  name: string;
  category: 'Motor' | 'Transmissão' | 'Freios' | 'Elétrica' | 'Pneus' | 'Lubrificantes';
  compatibility: string;
  price_label: string;
  in_stock: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  duration: string;
  description: string;
  price_from: string;
}

export const SITE_CONFIG = {
  brandName: 'Apex Moto Garage',
  brandTagline: 'Peças • Oficina • Revenda Avelloz',
  cityRegion: 'Sua Cidade • Região Metropolitana',
  addressLine: 'Av. Principal dos Motociclistas, 1420 — Centro',
  openingHours: 'Seg a Sex: 08h às 18h • Sáb: 08h às 13h',
  whatsappNumber: '5581999990000', // Substitua pelo WhatsApp real da loja (somente números com DDI 55)
  whatsappDisplay: '(81) 99999-0000',
  instagramHandle: '@apexmotogarage',
  email: 'contato@apexmotogarage.com.br',
  heroImage: '/images/hero-garage.jpg',
  showroomImage: '/images/moto-urban.jpg',
  stats: [
    { value: 1200, suffix: '+', label: 'Motos revisadas por ano' },
    { value: 4500, suffix: '+', label: 'Itens de reposição em estoque' },
    { value: 20, suffix: ' min', label: 'Troca de óleo express' },
    { value: 100, suffix: '%', label: 'Garantia de peças e serviços' },
  ],
  partnerBrands: [
    'AVELLOZ MOTOS',
    'MOTUL',
    'PIRELLI',
    'DID CORRENTES',
    'NGK',
    'COBREQ',
    'MOBIL',
    'RIFFEL',
    'HELIAR',
    'BOSCH',
  ],
  fallbackMotos: [
    {
      id: 'az1',
      name: 'Avelloz AZ1 50cc',
      category: 'Ciclomotor Urbano',
      cc: '49 cc',
      highlight: 'Economia máxima para o dia a dia, partida elétrica e câmbio semiautomático.',
      price_from: 'Consulte condições',
      specs: ['49 cc • 4 tempos', 'Partida elétrica + pedal', 'Baixo consumo urbano'],
    },
    {
      id: 'az125',
      name: 'Avelloz AZ125 Alfa',
      category: 'Street / Trabalho',
      cc: '125 cc',
      highlight: 'Agilidade no trânsito, painel completo e manutenção acessível com peças em estoque.',
      price_from: 'Consulte condições',
      specs: ['125 cc • 5 marchas', 'Freio a disco dianteiro', 'Ideal para uso diário'],
    },
    {
      id: 'az160',
      name: 'Avelloz AZ160 Xtreme',
      category: 'Trail / Aventura',
      cc: '160 cc',
      highlight: 'Suspensão elevada para asfalto irregular, estradas de terra e entrega robusta.',
      price_from: 'Consulte condições',
      specs: ['160 cc • Curso longo', 'Suspensão reforçada', 'Visual trail esportivo'],
    },
    {
      id: 'az170',
      name: 'Avelloz AZ170 Bravo',
      category: 'Utilitária / Força',
      cc: '170 cc',
      highlight: 'Torque extra para subidas, trabalho pesado e autonomia estendida.',
      price_from: 'Consulte condições',
      specs: ['170 cc • Alto torque', 'Chassi reforçado', 'Pronta para trabalho'],
    },
  ] as MotoModel[],
  fallbackParts: [
    {
      id: 'kit-relacao-125',
      name: 'Kit Relação Aço 1045 Temperado',
      category: 'Transmissão',
      compatibility: 'Avelloz AZ125 / CG / Factor',
      price_label: 'A partir de R$ 119,90',
      in_stock: true,
    },
    {
      id: 'oleo-motul-10w40',
      name: 'Óleo Sintético / Semissintético 10W-40',
      category: 'Lubrificantes',
      compatibility: 'Motores 4T 50cc a 300cc',
      price_label: 'A partir de R$ 48,00',
      in_stock: true,
    },
    {
      id: 'pastilha-freio-ceramica',
      name: 'Jogo de Pastilhas & Lonas de Freio',
      category: 'Freios',
      compatibility: 'Avelloz, Honda e Yamaha',
      price_label: 'A partir de R$ 39,90',
      in_stock: true,
    },
    {
      id: 'bateria-selada-5ah',
      name: 'Bateria Selada AGM 5Ah / 7Ah',
      category: 'Elétrica',
      compatibility: 'AZ1 50cc, Biz, Titan, Fazer',
      price_label: 'A partir de R$ 149,00',
      in_stock: true,
    },
    {
      id: 'pneu-sport-90-90-18',
      name: 'Pneu Traseiro & Dianteiro Sem Câmara',
      category: 'Pneus',
      compatibility: 'Aros 14, 17 e 18',
      price_label: 'A partir de R$ 189,00',
      in_stock: true,
    },
    {
      id: 'kit-cilindro-pistao',
      name: 'Kit Cilindro, Pistão e Anéis Original',
      category: 'Motor',
      compatibility: 'Linha Avelloz & Baixa Cilindrada',
      price_label: 'Sob consulta',
      in_stock: true,
    },
  ] as PartItem[],
  fallbackServices: [
    {
      id: 'revisao-geral',
      title: 'Revisão Completa de Segurança',
      duration: '~2h30',
      description:
        'Inspeção de freios, transmissão, suspensão, velas, filtros, regulagem de válvulas e reaperto geral.',
      price_from: 'A partir de R$ 150,00',
    },
    {
      id: 'troca-oleo-express',
      title: 'Troca de Óleo & Filtros Express',
      duration: '20 min',
      description:
        'Substituição rápida com lubrificantes originais e checagem gratuita de calibragem e corrente.',
      price_from: 'Mão de obra inclusa',
    },
    {
      id: 'eletrica-injecao',
      title: 'Diagnóstico Elétrico & Injeção',
      duration: '~1h30',
      description:
        'Teste de estator, regulador, chicote, bateria e limpeza/equalização de bico e TBI.',
      price_from: 'Sob avaliação',
    },
    {
      id: 'motor-cambio',
      title: 'Retífica de Motor & Câmbio',
      duration: '1–3 dias',
      description:
        'Serviço técnico com peças de procedência garantida, torquímetro e garantia de bancada.',
      price_from: 'Orçamento sem compromisso',
    },
  ] as ServiceItem[],
  faqs: [
    {
      q: 'Vocês têm peças de reposição para motos Avelloz a pronta entrega?',
      a: 'Sim. Mantemos estoque contínuo de itens de desgaste rápido (freios, relação, cabos, carenagens, filtros e elétrica) para toda a linha Avelloz, além de Honda e Yamaha.',
    },
    {
      q: 'Preciso agendar para fazer troca de óleo ou revisão?',
      a: 'A troca de óleo express é feita por ordem de chegada em cerca de 20 minutos. Para revisões completas ou elétrica, recomendamos o pré-agendamento aqui pelo site.',
    },
    {
      q: 'Como funciona a simulação de compra da Avelloz 0km?',
      a: 'Você seleciona o modelo de interesse na vitrine e envia seus dados pelo formulário ou WhatsApp. Nossa equipe retorna com opções de pagamento à vista, cartão ou financiamento.',
    },
    {
      q: 'As peças instaladas na oficina possuem garantia?',
      a: 'Sim. Todas as peças novas e serviços executados pela nossa bancada acompanham nota/ordem de serviço e garantia de procedência.',
    },
  ],
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
