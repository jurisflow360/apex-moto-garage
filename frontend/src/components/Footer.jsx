import { SITE_CONFIG } from '../config/siteConfig';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>
          © {new Date().getFullYear()} {SITE_CONFIG.brandName} — {SITE_CONFIG.dupla}.
        </span>
        <span>Dados tratados sob a LGPD • Contato: {SITE_CONFIG.email}</span>
      </div>
    </footer>
  );
}
