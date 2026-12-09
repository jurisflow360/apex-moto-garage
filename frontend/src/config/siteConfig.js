export const SITE_CONFIG = {
  brandName: 'Apex Moto Garage',
  brandTagline: 'Peças • Oficina • Revenda Avelloz',
  dupla: 'Pedro Henrique & Integrante 2 (Construção de Sites II)',
  cityRegion: 'Sua Cidade • Região Metropolitana',
  addressLine: 'Av. Principal dos Motociclistas, 1420 — Centro',
  openingHours: 'Seg a Sex: 08h às 18h • Sáb: 08h às 13h',
  whatsappNumber: '5581999990000',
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
};

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
