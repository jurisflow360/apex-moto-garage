import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatedContent } from '../components/reactbits/AnimatedContent';
import { SpotlightCard } from '../components/reactbits/SpotlightCard';
import { buscarServicos } from '../services/api';

export function OficinaPage() {
  const [servicos, setServicos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function carregar() {
      try {
        const res = await buscarServicos();
        setServicos(res.dados);
      } catch {
        setErro('Erro ao carregar os serviços da oficina.');
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, []);

  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-header">
          <div>
            <h1 className="section-title">Oficina Especializada de Alta Precisão</h1>
            <p className="section-sub">
              Diagnóstico transparente antes de qualquer troca. Você aprova o orçamento antes do
              serviço.
            </p>
          </div>
        </div>

        {carregando && <div className="loading-box">Carregando serviços via Axios...</div>}
        {erro && <div className="error-box">{erro}</div>}

        {!carregando && !erro && (
          <div className="services-grid">
            {servicos.map((service, index) => (
              <AnimatedContent key={service.id} delayMs={index * 70}>
                <SpotlightCard>
                  <div className="moto-top">
                    <span className="mono-pill">Tempo médio: {service.duration}</span>
                    <span className="part-price">{service.price_from}</span>
                  </div>
                  <h2 className="moto-name">{service.title}</h2>
                  <p className="muted-copy">{service.description}</p>
                  <Link
                    to={`/agendamento?tipo=Revisão+/+Oficina&modelo=${encodeURIComponent(service.title)}`}
                    className="btn btn-secondary"
                    style={{ alignSelf: 'flex-start' }}
                  >
                    Agendar este serviço
                  </Link>
                </SpotlightCard>
              </AnimatedContent>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
