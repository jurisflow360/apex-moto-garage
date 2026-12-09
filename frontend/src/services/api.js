import axios from 'axios';

const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

const http = axios.create({
  timeout: 4000,
  headers: { 'Content-Type': 'application/json' },
});

/**
 * Busca dados via Axios: usa a API FastAPI se VITE_API_URL estiver configurada,
 * ou consome os arquivos JSON em public/data/ garantindo status HTTP 200 OK.
 */
async function buscarRecurso(endpointApi, arquivoJson) {
  if (API_URL) {
    try {
      const resposta = await http.get(`${API_URL}${endpointApi}`);
      return { dados: resposta.data, origem: 'FastAPI' };
    } catch {
      // Se o backend local não estiver rodando, cai para o JSON estático via Axios
    }
  }
  const resposta = await http.get(arquivoJson);
  return { dados: resposta.data, origem: 'JSON estático' };
}

export async function buscarMotos() {
  return buscarRecurso('/api/motos', '/data/motos.json');
}

export async function buscarPecas() {
  return buscarRecurso('/api/catalog', '/data/pecas.json');
}

export async function buscarServicos() {
  return buscarRecurso('/api/services', '/data/servicos.json');
}

export async function buscarFaq() {
  return buscarRecurso('/api/faq', '/data/faq.json');
}

export async function enviarAgendamento(payload) {
  if (API_URL) {
    try {
      const resposta = await http.post(`${API_URL}/api/leads`, payload);
      return { ...resposta.data, modo: 'api' };
    } catch (erro) {
      if (erro.response?.status === 422) {
        throw new Error('Verifique os campos preenchidos e o aceite LGPD.');
      }
    }
  }

  const digitos = payload.whatsapp.replace(/\D/g, '');
  const mascarado = digitos.length > 4 ? `${'*'.repeat(digitos.length - 4)}${digitos.slice(-4)}` : '****';

  return {
    id: Math.floor(1000 + Math.random() * 9000),
    customer_name: payload.customer_name,
    masked_whatsapp: mascarado,
    interest_type: payload.interest_type,
    moto_model: payload.moto_model,
    message: 'Resumo pronto! Clique abaixo para concluir seu atendimento no WhatsApp.',
    modo: 'estatico',
  };
}
