import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { AnimatedContent } from '../components/reactbits/AnimatedContent';
import { ShinyText } from '../components/reactbits/ShinyText';
import { TiltedCard } from '../components/reactbits/TiltedCard';
import { buscarMotos } from '../services/api';

export function MotosPage() {
  const [motos, setMotos] = useState([]);
  const [selecionadaId, setSelecionadaId] = useState('az1');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function carregar() {
      try {
        const res = await buscarMotos();
        setMotos(res.dados);
        if (res.dados.length > 0) setSelecionadaId(res.dados[0].id);
      } catch {
        setErro('Não foi possível carregar os modelos Avelloz.');
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, []);

  const motoSelecionada = motos.find((m) => m.id === selecionadaId) || motos[0];

  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-header">
          <div>
            <h1 className="section-title">Vitrine Avelloz — Economia &amp; Mobilidade</h1>
            <p className="section-sub">
              Selecione uma das 4 opções abaixo para visualizar a moto em destaque e suas
              especificações.
            </p>
          </div>
          <Link to="/agendamento?tipo=Moto+Avelloz" className="btn btn-primary">
            Simular Condições
          </Link>
        </div>

        {carregando && <div className="loading-box">Carregando linha Avelloz via Axios...</div>}
        {erro && <div className="error-box">{erro}</div>}

        {!carregando && !erro && motoSelecionada && (
          <>
            <div className="moto-selector-bar" role="tablist" aria-label="Selecionar modelo Avelloz">
              {motos.map((moto) => (
                <button
                  key={moto.id}
                  type="button"
                  role="tab"
                  aria-selected={moto.id === selecionadaId}
                  className={`moto-tab-btn ${moto.id === selecionadaId ? 'active' : ''}`}
                  onClick={() => setSelecionadaId(moto.id)}
                >
                  {moto.name}
                </button>
              ))}
            </div>

            <div className="showroom-layout">
              <div className="showroom-feature-box">
                <img
                  key={motoSelecionada.id}
                  src={motoSelecionada.image}
                  alt={motoSelecionada.name}
                />
                <div className="showroom-feature-body">
                  <span className="mono-pill avelloz-pill" style={{ alignSelf: 'flex-start' }}>
                    <ShinyText text={`${motoSelecionada.category} • ${motoSelecionada.cc}`} />
                  </span>
                  <h2 className="moto-name" style={{ margin: 0 }}>
                    {motoSelecionada.name}
                  </h2>
                  <p className="muted-copy" style={{ margin: 0 }}>
                    {motoSelecionada.highlight}
                  </p>
                  <Link
                    to={`/agendamento?tipo=Moto+Avelloz&modelo=${encodeURIComponent(motoSelecionada.name)}`}
                    className="btn btn-primary"
                    style={{ alignSelf: 'flex-start', marginTop: 4 }}
                  >
                    Cotar {motoSelecionada.name}
                  </Link>
                </div>
              </div>

              <div className="motos-grid">
                {motos.map((moto, index) => {
                  const ativa = moto.id === selecionadaId;
                  return (
                    <AnimatedContent key={moto.id} delayMs={index * 70}>
                      <TiltedCard className={`moto-option-card ${ativa ? 'moto-option-active' : ''}`}>
                        <div onClick={() => setSelecionadaId(moto.id)}>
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
                        <button
                          type="button"
                          className={`btn ${ativa ? 'btn-primary' : 'btn-avelloz'}`}
                          onClick={() => setSelecionadaId(moto.id)}
                        >
                          {ativa ? 'Selecionada' : `Ver ${moto.name}`}
                        </button>
                      </TiltedCard>
                    </AnimatedContent>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
