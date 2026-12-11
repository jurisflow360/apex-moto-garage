import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { buscarPecas } from '../services/api';

const CATEGORIAS = ['Todas', 'Motor', 'Transmissão', 'Freios', 'Elétrica', 'Pneus', 'Lubrificantes'];

export function PecasPage() {
  const [pecas, setPecas] = useState([]);
  const [categoria, setCategoria] = useState('Todas');
  const [busca, setBusca] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function carregar() {
      try {
        const res = await buscarPecas();
        setPecas(res.dados);
      } catch {
        setErro('Erro ao carregar o catálogo de peças.');
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, []);

  const filtradas = pecas.filter((item) => {
    const okCategoria = categoria === 'Todas' || item.category === categoria;
    const termo = busca.trim().toLowerCase();
    const okBusca =
      !termo ||
      item.name.toLowerCase().includes(termo) ||
      item.compatibility.toLowerCase().includes(termo);
    return okCategoria && okBusca;
  });

  return (
    <section className="section pecas-light-theme">
      <div className="container">
        <div className="section-header">
          <div>
            <h1 className="section-title">Moto Peças &amp; Lubrificantes</h1>
            <p className="section-sub">
              Filtre por categoria ou compatibilidade e consulte disponibilidade na hora.
            </p>
          </div>
        </div>

        <div className="catalog-controls">
          <div className="filter-pills" role="tablist" aria-label="Categorias de peças">
            {CATEGORIAS.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`pill-btn ${categoria === cat ? 'active' : ''}`}
                onClick={() => setCategoria(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="search-box">
            <Search size={18} />
            <input
              type="search"
              className="search-input"
              placeholder="Buscar peça ou moto (ex: AZ125, óleo)"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </div>
        </div>

        {carregando && <div className="loading-box">Carregando peças via Axios...</div>}
        {erro && <div className="error-box">{erro}</div>}

        {!carregando && !erro && (
          <div className="parts-grid">
            {filtradas.map((part) => (
              <article key={part.id} className="part-card">
                <div>
                  <div className="moto-top">
                    <span className="mono-pill">{part.category}</span>
                    <span className="part-price">{part.price_label}</span>
                  </div>
                  <h2 className="moto-name">{part.name}</h2>
                  <p className="muted-copy">Compatibilidade: {part.compatibility}</p>
                </div>
                <Link
                  to={`/agendamento?tipo=Peças+e+Acessórios&modelo=${encodeURIComponent(part.name)}`}
                  className="btn btn-secondary"
                >
                  Consultar Estoque
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
