import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { AnimatedContent } from '../components/reactbits/AnimatedContent';
import { ShinyText } from '../components/reactbits/ShinyText';
import { TiltedCard } from '../components/reactbits/TiltedCard';
import { SITE_CONFIG } from '../config/siteConfig';
import { buscarMotos } from '../services/api';

export function MotosPage() {
  const [motos, setMotos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function carregar() {
      try {
        const res = await buscarMotos();
        setMotos(res.dados);
      } catch {
        setErro('Não foi possível carregar os modelos Avelloz.');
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
            <h1 className="section-title">Vitrine Avelloz — Economia &amp; Mobilidade</h1>
            <p className="section-sub">
              Modelos urbanos, utilitários e trail com assistência técnica e peças na própria loja.
            </p>
          </div>
          <Link to="/agendamento?tipo=Moto+Avelloz" className="btn btn-primary">
            Simular Condições
          </Link>
        </div>

        {carregando && <div className="loading-box">Carregando linha Avelloz via Axios...</div>}
        {erro && <div className="error-box">{erro}</div>}

        {!carregando && !erro && (
          <div className="showroom-layout">
            <div className="showroom-feature-box">
              <img src={SITE_CONFIG.showroomImage} alt="Moto urbana Avelloz em destaque" />
              <div className="showroom-feature-body">
                <span className="mono-pill avelloz-pill" style={{ alignSelf: 'flex-start' }}>
                  <ShinyText text="Entrega Técnica & Pós-Venda Local" />
                </span>
                <h2 className="moto-name" style={{ margin: 0 }}>
                  Saiu da loja revisada e com oficina própria
                </h2>
                <p className="muted-copy" style={{ margin: 0 }}>
                  Suporte completo de mecânica e peças originais na mesma bancada.
                </p>
              </div>
            </div>

            <div className="motos-grid">
              {motos.map((moto, index) => (
                <AnimatedContent key={moto.id} delayMs={index * 70}>
                  <TiltedCard>
                    <div>
                      <div className="moto-top">
                        <span className="mono-pill avelloz-pill">{moto.category}</span>
                        <span className="moto-cc">{moto.cc}</span>
                      </div>
                      <h2 className="moto-name">{moto.name}</h2>
                      <p className="muted-copy">{moto.highlight}</p>
                      <ul className="spec-list">
                        {moto.specs.map((spec) => (
                          <li key={spec}>
                            <CheckCircle2 size={14} color="#0073AF" />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link
                      to={`/agendamento?tipo=Moto+Avelloz&modelo=${encodeURIComponent(moto.name)}`}
                      className="btn btn-avelloz"
                    >
                      Cotar {moto.name}
                    </Link>
                  </TiltedCard>
                </AnimatedContent>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
