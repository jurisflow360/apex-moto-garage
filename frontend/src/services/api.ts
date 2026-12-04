import { SITE_CONFIG, type MotoModel, type PartItem, type ServiceItem } from '../config/siteConfig';

const API_BASE = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') || '';

export interface LeadPayload {
  customer_name: string;
  whatsapp: string;
  interest_type: 'Moto Avelloz' | 'Peças e Acessórios' | 'Revisão / Oficina';
  moto_model: string;
  notes: string;
  lgpd_consent: boolean;
}

export interface LeadResponse {
  id: number;
  customer_name: string;
  masked_whatsapp: string;
  interest_type: string;
  moto_model: string;
  created_at: string;
  message: string;
  mode: 'api' | 'static-fallback';
}

async function fetchJsonWithFallback<T>(path: string, fallback: T): Promise<{ data: T; online: boolean }> {
  if (!API_BASE) {
    return { data: fallback, online: false };
  }
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    const response = await fetch(`${API_BASE}${path}`, { signal: controller.signal });
    clearTimeout(timer);
    if (!response.ok) return { data: fallback, online: false };
    return { data: (await response.json()) as T, online: true };
  } catch {
    return { data: fallback, online: false };
  }
}

export async function loadInitialData(): Promise<{
  motos: MotoModel[];
  parts: PartItem[];
  services: ServiceItem[];
  apiOnline: boolean;
}> {
  const [motosRes, partsRes, servicesRes] = await Promise.all([
    fetchJsonWithFallback<MotoModel[]>('/api/motos', SITE_CONFIG.fallbackMotos),
    fetchJsonWithFallback<PartItem[]>('/api/catalog', SITE_CONFIG.fallbackParts),
    fetchJsonWithFallback<ServiceItem[]>('/api/services', SITE_CONFIG.fallbackServices),
  ]);

  return {
    motos: motosRes.data,
    parts: partsRes.data,
    services: servicesRes.data,
    apiOnline: motosRes.online && partsRes.online && servicesRes.online,
  };
}

export async function submitLead(payload: LeadPayload): Promise<LeadResponse> {
  if (API_BASE) {
    try {
      const response = await fetch(`${API_BASE}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        const json = await response.json();
        return { ...json, mode: 'api' };
      }

      const err = await response.json().catch(() => null);
      if (response.status === 422 && err?.detail) {
        throw new Error(typeof err.detail === 'string' ? err.detail : 'Verifique os campos informados.');
      }
    } catch (error) {
      if (error instanceof Error && error.message.includes('Verifique')) {
        throw error;
      }
    }
  }

  // Fallback transparente quando hospedado apenas no Cloudflare Pages sem servidor Python ativo
  const digits = payload.whatsapp.replace(/\D/g, '');
  const masked = digits.length > 4 ? `${'*'.repeat(digits.length - 4)}${digits.slice(-4)}` : '****';
  return {
    id: Math.floor(1000 + Math.random() * 9000),
    customer_name: payload.customer_name,
    masked_whatsapp: masked,
    interest_type: payload.interest_type,
    moto_model: payload.moto_model,
    created_at: new Date().toISOString(),
    message: 'Resumo pronto! Clique abaixo para finalizar o atendimento direto no WhatsApp da loja.',
    mode: 'static-fallback',
  };
}
