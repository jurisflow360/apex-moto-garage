import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Bike,
  CheckCircle2,
  ChevronDown,
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { BlurText } from './components/reactbits/BlurText';
import { CountUp } from './components/reactbits/CountUp';
import { MarqueeLoop } from './components/reactbits/MarqueeLoop';
import { SpotlightCard } from './components/reactbits/SpotlightCard';
import { TiltedCard } from './components/reactbits/TiltedCard';
import {
  buildWhatsAppUrl,
  SITE_CONFIG,
  type MotoModel,
  type PartItem,
  type ServiceItem,
} from './config/siteConfig';
import { loadInitialData, submitLead, type LeadPayload, type LeadResponse } from './services/api';

const PART_CATEGORIES = ['Todas', 'Motor', 'Transmissão', 'Freios', 'Elétrica', 'Pneus', 'Lubrificantes'] as const;

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [motos, setMotos] = useState<MotoModel[]>(SITE_CONFIG.fallbackMotos);
  const [parts, setParts] = useState<PartItem[]>(SITE_CONFIG.fallbackParts);
  const [services, setServices] = useState<ServiceItem[]>(SITE_CONFIG.fallbackServices);
  const [apiOnline, setApiOnline] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [form, setForm] = useState<LeadPayload>({
    customer_name: '',
    whatsapp: '',
    interest_type: 'Revisão / Oficina',
    moto_model: '',
    notes: '',
    lgpd_consent: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [leadResult, setLeadResult] = useState<LeadResponse | null>(null);

  useEffect(() => {
    loadInitialData().then((res) => {
      setMotos(res.motos);
      setParts(res.parts);
      setServices(res.services);
      setApiOnline(res.apiOnline);
    });
  }, []);

  const filteredParts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return parts.filter((item) => {
      const catOk = selectedCategory === 'Todas' || item.category === selectedCategory;
      const qOk =
        !q || item.name.toLowerCase().includes(q) || item.compatibility.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [parts, selectedCategory, searchQuery]);

  function jumpToQuote(interest: LeadPayload['interest_type'], modelHint: string) {
    setForm((prev) => ({
      ...prev,
      interest_type: interest,
      moto_model: modelHint,
    }));
    document.getElementById('agendamento')?.scrollIntoView({ behavior: 'smooth' });
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setFormError(null);
    setLeadResult(null);

    const trimmedName = form.customer_name.trim();
    const phoneDigits = form.whatsapp.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setFormError('Informe seu nome completo (mínimo 2 caracteres).');
      return;
    }

    if (phoneDigits.length < 10 || phoneDigits.length > 13) {
      setFormError('Informe um WhatsApp válido com DDD (ex: (81) 99999-0000).');
      return;
    }

    if (!form.lgpd_consent) {
      setFormError('Marque o consentimento LGPD para prosseguir com seu pedido.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitLead({
        ...form,
        customer_name: trimmedName,
      });
      setLeadResult(result);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Erro ao enviar solicitação.');
    } finally {
      setSubmitting(false);
    }
  }

  const whatsSummary = leadResult
    ? `Olá! Meu nome é ${leadResult.customer_name}. Protocolo #${leadResult.id} (${leadResult.interest_type}${
        leadResult.moto_model ? ` — ${leadResult.moto_model}` : ''
      }). ${form.notes ? `Observação: ${form.notes}` : ''}`
    : 'Olá! Gostaria de falar com a equipe sobre peças, oficina ou motos Avelloz.';

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#topo" className="brand-mark">
            <span className="brand-badge" aria-hidden="true">
              <Wrench size={20} />
            </span>
            <span>
              <span className="brand-title">{SITE_CONFIG.brandName}</span>
              <span className="brand-sub">{SITE_CONFIG.brandTagline}</span>
            </span>
          </a>

          <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Navegação principal">
            <a href="#avelloz" onClick={() => setMenuOpen(false)}>
              Motos Avelloz
            </a>
            <a href="#pecas" onClick={() => setMenuOpen(false)}>
              Moto Peças
            </a>
            <a href="#oficina" onClick={() => setMenuOpen(false)}>
              Oficina
            </a>
            <a href="#agendamento" onClick={() => setMenuOpen(false)}>
              Agendamento
            </a>
          </nav>

          <a
            href={buildWhatsAppUrl('Olá! Vim pelo site e quero um orçamento rápido.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary header-cta"
          >
            <MessageCircle size={18} />
            WhatsApp Direto
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main id="topo">
        {/* HERO */}
        <section className="hero-section">
          <div className="container hero-grid">
            <div>
              <span className="eyebrow">
                <Sparkles size={14} />
                Peças, Oficina Especializada &amp; Revenda Avelloz
              </span>
              <h1 className="hero-title">
                <BlurText text="Sua moto rodando no limite da performance, sem dor de cabeça." />
              </h1>
              <p className="hero-lead">
                Do kit relação ao motor completo, da troca de óleo express em 20 minutos à sua
                Avelloz 0km com garantia e pós-venda na mesma casa.
              </p>

              <div className="hero-actions">
                <a href="#agendamento" className="btn btn-primary">
                  <Wrench size={18} />
                  Agendar Revisão ou Orçamento
                </a>
                <a href="#avelloz" className="btn btn-secondary">
                  <Bike size={18} />
                  Ver Linha Avelloz
                </a>
              </div>

              <div className="hero-meta">
                <span>
                  <MapPin size={16} color="#FF5A1F" />
                  {SITE_CONFIG.cityRegion}
                </span>
                <span>
                  <Clock size={16} color="#FF5A1F" />
                  {SITE_CONFIG.openingHours}
                </span>
              </div>
            </div>

            <div className="hero-media">
              <img
                src={SITE_CONFIG.heroImage}
                alt="Oficina especializada e vitrine de moto peças"
                loading="eager"
              />
              <div className="hero-caption-bar">
                <span className="status-dot">
                  {apiOnline ? 'API FastAPI conectada' : 'Modo demonstração Cloudflare Pages'}
                </span>
                <span>OS Express • Garantia de Bancada</span>
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <MarqueeLoop items={SITE_CONFIG.partnerBrands} />

        {/* METRICS */}
        <section className="stats-band" aria-label="Números da oficina">
          <div className="container stats-grid">
            {SITE_CONFIG.stats.map((stat) => (
              <div key={stat.label} className="stat-card">
                <div className="stat-value">
                  <CountUp target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* AVELLOZ SHOWROOM */}
        <section id="avelloz" className="section section-alt">
          <div className="container">
            <div className="section-header">
              <div>
                <h2 className="section-title">Vitrine Avelloz — Economia &amp; Mobilidade</h2>
                <p className="section-sub">
                  Modelos urbanos, utilitários e trail com assistência técnica local e peças de
                  reposição garantidas na loja.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => jumpToQuote('Moto Avelloz', 'Linha Avelloz 0km')}
              >
                Simular Condições
              </button>
            </div>

            <div className="showroom-layout">
              <div className="showroom-feature-box">
                <img
                  src={SITE_CONFIG.showroomImage}
                  alt="Destaque de ciclomotor e moto urbana Avelloz em estúdio"
                  loading="lazy"
                />
                <div className="showroom-feature-body">
                  <span className="mono-pill" style={{ alignSelf: 'flex-start' }}>
                    Entrega Técnica &amp; Pós-Venda Local
                  </span>
                  <h3 className="moto-name" style={{ margin: 0 }}>
                    Saiu da loja revisada e com oficina própria
                  </h3>
                  <p style={{ color: 'var(--text-muted)', margin: 0 }}>
                    Quem compra sua moto conosco não fica na mão na hora da revisão ou troca de
                    peça. Suporte completo de mecânica e peças na mesma bancada.
                  </p>
                </div>
              </div>

              <div className="motos-grid">
                {motos.map((moto) => (
                  <TiltedCard key={moto.id}>
                    <div>
                      <div className="moto-top">
                        <span className="mono-pill">{moto.category}</span>
                        <span className="moto-cc">{moto.cc}</span>
                      </div>
                      <h3 className="moto-name">{moto.name}</h3>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '0 0 12px' }}>
                        {moto.highlight}
                      </p>
                      <ul className="spec-list">
                        {moto.specs.map((spec) => (
                          <li key={spec}>
                            <CheckCircle2 size={14} color="#FF5A1F" />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => jumpToQuote('Moto Avelloz', moto.name)}
                    >
                      Cotar {moto.name}
                    </button>
                  </TiltedCard>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PARTS CATALOG */}
        <section id="pecas" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <h2 className="section-title">Moto Peças &amp; Lubrificantes</h2>
                <p className="section-sub">
                  Filtre por categoria ou compatibilidade e consulte disponibilidade na hora.
                </p>
              </div>
            </div>

            <div className="catalog-controls">
              <div className="filter-pills" role="tablist" aria-label="Categorias de peças">
                {PART_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={selectedCategory === category}
                    className={`pill-btn ${selectedCategory === category ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="search-box">
                <Search size={18} />
                <input
                  type="search"
                  className="search-input"
                  placeholder="Buscar peça ou moto (ex: AZ125, óleo)"
                  aria-label="Buscar peça ou compatibilidade"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="parts-grid">
              {filteredParts.map((part) => (
                <article key={part.id} className="part-card">
                  <div>
                    <div className="moto-top">
                      <span className="mono-pill">{part.category}</span>
                      <span className="part-price">{part.price_label}</span>
                    </div>
                    <h3 className="moto-name">{part.name}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: 0 }}>
                      Compatibilidade: {part.compatibility}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => jumpToQuote('Peças e Acessórios', part.name)}
                  >
                    Consultar Estoque
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WORKSHOP SERVICES */}
        <section id="oficina" className="section section-alt">
          <div className="container">
            <div className="section-header">
              <div>
                <h2 className="section-title">Oficina Especializada de Alta Precisão</h2>
                <p className="section-sub">
                  Diagnóstico transparente antes de qualquer troca. Você aprova o orçamento no
                  WhatsApp antes de executarmos o serviço.
                </p>
              </div>
            </div>

            <div className="services-grid">
              {services.map((service) => (
                <SpotlightCard key={service.id}>
                  <div className="moto-top">
                    <span className="mono-pill">Tempo médio: {service.duration}</span>
                    <span className="part-price">{service.price_from}</span>
                  </div>
                  <h3 className="moto-name">{service.title}</h3>
                  <p style={{ color: 'var(--text-muted)', margin: '0 0 12px' }}>
                    {service.description}
                  </p>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ alignSelf: 'flex-start' }}
                    onClick={() => jumpToQuote('Revisão / Oficina', service.title)}
                  >
                    Agendar este serviço
                  </button>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        {/* BOOKING + LOCATION + FAQ */}
        <section id="agendamento" className="section">
          <div className="container booking-grid">
            <div className="form-card">
              <h2 className="section-title" style={{ fontSize: '1.75rem' }}>
                Pré-Agendamento &amp; Orçamento Rápido
              </h2>
              <p className="section-sub" style={{ marginBottom: 22 }}>
                Preencha em 30 segundos. Se a API FastAPI estiver ativa, o protocolo é gravado no
                banco; caso contrário, preparamos seu resumo pronto para o WhatsApp.
              </p>

              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="customer_name">Seu nome</label>
                    <input
                      id="customer_name"
                      required
                      minLength={2}
                      placeholder="Ex: João Pereira"
                      value={form.customer_name}
                      onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="whatsapp">WhatsApp (com DDD)</label>
                    <input
                      id="whatsapp"
                      required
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
                      onChange={(e) =>
                        setForm({
                          ...form,
                          interest_type: e.target.value as LeadPayload['interest_type'],
                        })
                      }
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
                      placeholder="Conte o sintoma da moto, quilometragem ou peça procurada..."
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
                        Concordo com o uso do meu nome e WhatsApp exclusivamente para retorno deste
                        orçamento/agendamento, conforme a LGPD (Lei nº 13.709/2018).
                      </span>
                    </label>
                  </div>

                  <div className="field-full">
                    <button type="submit" className="btn btn-primary" disabled={submitting} style={{ width: '100%' }}>
                      {submitting ? 'Enviando solicitação...' : 'Registrar Pedido e Abrir WhatsApp'}
                    </button>
                  </div>
                </div>
              </form>

              {formError && <div className="error-box">{formError}</div>}

              {leadResult && (
                <div className="feedback-box">
                  <strong>
                    Protocolo #{leadResult.id} confirmado ({leadResult.masked_whatsapp})
                  </strong>
                  <span>{leadResult.message}</span>
                  <a
                    href={buildWhatsAppUrl(whatsSummary)}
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

            <div className="info-panel">
              <div className="info-card">
                <h3 className="moto-name" style={{ margin: 0 }}>
                  Onde Estamos &amp; Atendimento
                </h3>
                <div className="info-row">
                  <MapPin size={18} color="#FF5A1F" />
                  <span>{SITE_CONFIG.addressLine}</span>
                </div>
                <div className="info-row">
                  <Clock size={18} color="#FF5A1F" />
                  <span>{SITE_CONFIG.openingHours}</span>
                </div>
                <div className="info-row">
                  <ShieldCheck size={18} color="#FF5A1F" />
                  <span>Peças com garantia de procedência e orçamento transparente.</span>
                </div>
              </div>

              <div className="faq-list" aria-label="Perguntas frequentes">
                {SITE_CONFIG.faqs.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.q} className="faq-item">
                      <button
                        type="button"
                        className="faq-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          size={18}
                          style={{
                            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 180ms ease',
                            flexShrink: 0,
                          }}
                        />
                      </button>
                      {isOpen && <div className="faq-answer">{item.a}</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName} — Projeto Estudantil (React, TS &amp;
            FastAPI).
          </span>
          <span>Dados tratados sob a LGPD • Canal de atendimento: {SITE_CONFIG.email}</span>
        </div>
      </footer>
    </>
  );
}
export default App;
