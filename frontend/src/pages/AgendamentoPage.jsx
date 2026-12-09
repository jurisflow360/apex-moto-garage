import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { enviarAgendamento } from '../services/api';

export function AgendamentoPage() {
  const [params] = useSearchParams();
  const [form, setForm] = useState({
    customer_name: '',
    whatsapp: '',
    interest_type: params.get('tipo') || 'Revisão / Oficina',
    moto_model: params.get('modelo') || '',
    notes: '',
    lgpd_consent: false,
  });
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState('');
  const [resultado, setResultado] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    setErro('');
    setResultado(null);

    const nome = form.customer_name.trim();
    const digitos = form.whatsapp.replace(/\D/g, '');
    if (nome.length < 2) return setErro('Informe seu nome (mínimo 2 letras).');
    if (digitos.length < 10 || digitos.length > 13) return setErro('Informe um WhatsApp válido com DDD.');
    if (!form.lgpd_consent) return setErro('Marque o consentimento LGPD para continuar.');

    setEnviando(true);
    try {
      const resposta = await enviarAgendamento({ ...form, customer_name: nome });
      setResultado(resposta);
    } catch (err) {
      setErro(err.message || 'Erro ao registrar solicitação.');
    } finally {
      setEnviando(false);
    }
  }

  const textoWhats = resultado
    ? `Olá! Sou ${resultado.customer_name}. Protocolo #${resultado.id} (${resultado.interest_type}${
        resultado.moto_model ? ` — ${resultado.moto_model}` : ''
      }). ${form.notes ? `Obs: ${form.notes}` : ''}`
    : '';

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 720 }}>
        <div className="form-card">
          <h1 className="section-title" style={{ fontSize: '1.8rem' }}>
            Pré-Agendamento &amp; Orçamento
          </h1>
          <p className="section-sub" style={{ marginBottom: 20 }}>
            Preencha seus dados para registrar o atendimento via Axios / FastAPI ou abrir o resumo
            no WhatsApp.
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="customer_name">Seu nome</label>
                <input
                  id="customer_name"
                  placeholder="Ex: João Pereira"
                  value={form.customer_name}
                  onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
                />
              </div>

              <div className="field">
                <label htmlFor="whatsapp">WhatsApp (com DDD)</label>
                <input
                  id="whatsapp"
                  placeholder="(81) 99999-0000"
                  value={form.whatsapp}
                  onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                />
              </div>

              <div className="field">
                <label htmlFor="interest_type">O que você precisa?</label>
                <select
                  id="interest_type"
                  value={form.interest_type}
                  onChange={(e) => setForm({ ...form, interest_type: e.target.value })}
                >
                  <option value="Revisão / Oficina">Revisão / Oficina</option>
                  <option value="Peças e Acessórios">Peças e Acessórios</option>
                  <option value="Moto Avelloz">Moto Avelloz</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="moto_model">Moto / Peça de interesse</label>
                <input
                  id="moto_model"
                  placeholder="Ex: Avelloz AZ125 / Kit Relação"
                  value={form.moto_model}
                  onChange={(e) => setForm({ ...form, moto_model: e.target.value })}
                />
              </div>

              <div className="field field-full">
                <label htmlFor="notes">Detalhes (opcional)</label>
                <textarea
                  id="notes"
                  placeholder="Conte o sintoma da moto ou peça procurada..."
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
              </div>

              <div className="field-full">
                <label className="consent-row">
                  <input
                    type="checkbox"
                    checked={form.lgpd_consent}
                    onChange={(e) => setForm({ ...form, lgpd_consent: e.target.checked })}
                  />
                  <span>
                    Concordo com o uso do meu nome e WhatsApp apenas para retorno deste orçamento,
                    conforme a LGPD (Lei nº 13.709/2018).
                  </span>
                </label>
              </div>

              <div className="field-full">
                <button type="submit" className="btn btn-primary" disabled={enviando} style={{ width: '100%' }}>
                  {enviando ? 'Enviando...' : 'Registrar Pedido e Abrir WhatsApp'}
                </button>
              </div>
            </div>
          </form>

          {erro && <div className="error-box">{erro}</div>}

          {resultado && (
            <div className="feedback-box">
              <strong>Protocolo #{resultado.id} confirmado ({resultado.masked_whatsapp})</strong>
              <span>{resultado.message}</span>
              <a
                href={buildWhatsAppUrl(textoWhats)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <MessageCircle size={18} />
                Enviar no WhatsApp Agora
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
