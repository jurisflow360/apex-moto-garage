import { useEffect, useState } from 'react';
import { ChevronDown, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { buscarFaq } from '../services/api';

export function SobrePage() {
  const [faqs, setFaqs] = useState([]);
  const [openFaq, setOpenFaq] = useState(0);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function carregar() {
      try {
        const res = await buscarFaq();
        setFaqs(res.dados);
      } catch {
        setErro('Erro ao carregar as perguntas frequentes.');
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, []);

  return (
    <section className="section section-alt">
      <div className="container booking-grid">
        <div className="info-card">
          <h1 className="section-title" style={{ fontSize: '1.8rem' }}>
            Sobre a {SITE_CONFIG.brandName}
          </h1>
          <p className="muted-copy">
            Projeto acadêmico desenvolvido em dupla por <strong>Pedro Henrique &amp; Samuel Nascimento</strong>{' '}
            para a disciplina Construção de Sites II, unindo React, React Router DOM, Axios, FastAPI e
            efeitos visuais do React Bits.
          </p>
          <div className="info-row">
            <MapPin size={18} color="#A4ACB8" />
            <span>{SITE_CONFIG.addressLine}</span>
          </div>
          <div className="info-row">
            <Clock size={18} color="#A4ACB8" />
            <span>{SITE_CONFIG.openingHours}</span>
          </div>
          <div className="info-row">
            <ShieldCheck size={18} color="#D91424" />
            <span>Peças com garantia de procedência, orçamento transparente e respeito à LGPD.</span>
          </div>
        </div>

        <div>
          <h2 className="moto-name" style={{ marginBottom: 14 }}>Perguntas Frequentes</h2>
          {carregando && <div className="loading-box">Carregando FAQ via Axios...</div>}
          {erro && <div className="error-box">{erro}</div>}

          {!carregando && !erro && (
            <div className="faq-list">
              {faqs.map((item, idx) => {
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
          )}
        </div>
      </div>
    </section>
  );
}
