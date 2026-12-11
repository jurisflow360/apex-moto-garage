import { Link } from 'react-router-dom';
import { Bike, Clock, Flame, MapPin, Wrench } from 'lucide-react';
import { AnimatedContent } from '../components/reactbits/AnimatedContent';
import { BlurText } from '../components/reactbits/BlurText';
import { CountUp } from '../components/reactbits/CountUp';
import { MarqueeLoop } from '../components/reactbits/MarqueeLoop';
import MoltenMetal from '../components/reactbits/MoltenMetal';
import { ShinyText } from '../components/reactbits/ShinyText';
import { SpotlightCard } from '../components/reactbits/SpotlightCard';
import { StarBorder } from '../components/reactbits/StarBorder';
import { SITE_CONFIG } from '../config/siteConfig';

export function HomePage() {
  return (
    <>
      <section className="hero-section hero-with-molten">
        <div className="hero-molten-bg" aria-hidden="true">
          <MoltenMetal
            colors={['#7A0010', '#D91424', '#FF5C6C']}
            coreColor="#FFEDEB"
            colorMode="ember"
            speed={0.48}
            scale={3.6}
            detail={4}
            glow={1.8}
            haze={0.85}
            brightness={1.38}
            opacity={0.88}
            mouseInteraction
            flareOnClick
          />
        </div>
        <div className="hero-molten-scrim" aria-hidden="true" />

        <div className="container hero-grid hero-content">
          <div>
            <span className="eyebrow">
              <Flame size={14} />
              <ShinyText text="Peças, Oficina Especializada & Revenda Avelloz" />
            </span>
            <h1 className="hero-title">
              <BlurText text="Sua moto rodando no limite da performance, sem dor de cabeça." />
            </h1>
            <p className="hero-lead">
              Do kit relação ao motor completo, da troca de óleo express em 20 minutos à sua Avelloz
              0km com garantia e pós-venda na mesma casa.
            </p>
            <div className="hero-actions">
              <StarBorder>
                <Link to="/agendamento" className="btn btn-primary">
                  <Wrench size={18} />
                  Agendar Revisão
                </Link>
              </StarBorder>
              <Link to="/avelloz" className="btn btn-avelloz">
                <Bike size={18} />
                Ver Linha Avelloz
              </Link>
            </div>
            <div className="hero-meta">
              <span><MapPin size={16} color="#A4ACB8" /> {SITE_CONFIG.cityRegion}</span>
              <span><Clock size={16} color="#A4ACB8" /> {SITE_CONFIG.openingHours}</span>
            </div>
          </div>

          <div className="hero-media hero-media-ember">
            <img src={SITE_CONFIG.heroImage} alt="Oficina especializada e vitrine de moto peças" />
            <div className="hero-caption-bar">
              <span className="status-dot">React Bits • Molten Metal + Axios</span>
              <span>OS Express • Garantia de Bancada</span>
            </div>
          </div>
        </div>
      </section>

      <MarqueeLoop items={SITE_CONFIG.partnerBrands} />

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

      <section className="section">
        <div className="container hub-grid">
          <AnimatedContent delayMs={0}>
            <SpotlightCard>
              <span className="mono-pill avelloz-pill">01 • Revenda Autorizada</span>
              <h2 className="moto-name">Linha Avelloz 0km</h2>
              <p className="muted-copy">Conheça AZ1 50cc, AZ125 Alfa, AZ160 Xtreme e AZ170 Bravo.</p>
              <Link to="/avelloz" className="btn btn-avelloz">Explorar Vitrine</Link>
            </SpotlightCard>
          </AnimatedContent>
          <AnimatedContent delayMs={90}>
            <SpotlightCard>
              <span className="mono-pill">02 • Estoque Local</span>
              <h2 className="moto-name">Moto Peças &amp; Óleos</h2>
              <p className="muted-copy">Filtre por categoria ou compatibilidade em segundos.</p>
              <Link to="/pecas" className="btn btn-secondary">Consultar Peças</Link>
            </SpotlightCard>
          </AnimatedContent>
          <AnimatedContent delayMs={180}>
            <SpotlightCard>
              <span className="mono-pill">03 • Bancada Técnica</span>
              <h2 className="moto-name">Serviços de Oficina</h2>
              <p className="muted-copy">Revisão geral, elétrica, injeção e troca de óleo express.</p>
              <Link to="/oficina" className="btn btn-secondary">Ver Serviços</Link>
            </SpotlightCard>
          </AnimatedContent>
        </div>
      </section>
    </>
  );
}
