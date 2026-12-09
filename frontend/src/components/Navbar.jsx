import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, MessageCircle, Wrench, X } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';

const LINKS = [
  { to: '/', label: 'Início' },
  { to: '/avelloz', label: 'Motos Avelloz' },
  { to: '/pecas', label: 'Moto Peças' },
  { to: '/oficina', label: 'Oficina' },
  { to: '/agendamento', label: 'Agendamento' },
  { to: '/sobre', label: 'Sobre & FAQ' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-mark" onClick={() => setMenuOpen(false)}>
          <span className="brand-badge" aria-hidden="true">
            <Wrench size={20} />
          </span>
          <span>
            <span className="brand-title">{SITE_CONFIG.brandName}</span>
            <span className="brand-sub">{SITE_CONFIG.brandTagline}</span>
          </span>
        </Link>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Navegação principal">
          {LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => (isActive ? 'nav-active' : '')}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <a
          href={buildWhatsAppUrl('Olá! Vim pelo site e quero um orçamento rápido.')}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary header-cta"
        >
          <MessageCircle size={18} />
          WhatsApp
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
  );
}
