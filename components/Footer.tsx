import Link from 'next/link';
import { navItems, siteMeta } from '@/content/site';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <p className="eyebrow">Al Porto Novo</p>
          <h2 className="footer-title">Soggiorna sul porto, vivi Bisceglie da vicino.</h2>
        </div>

        <div>
          <p className="footer-label">Contatti</p>
          <ul className="footer-list">
            <li>
              <a href={`tel:${siteMeta.phone.replace(/\s+/g, '')}`}>{siteMeta.phone}</a>
            </li>
            <li>
              <a href={`mailto:${siteMeta.email}`}>{siteMeta.email}</a>
            </li>
            <li>{siteMeta.address}</li>
          </ul>
        </div>

        <div>
          <p className="footer-label">Navigazione</p>
          <ul className="footer-list">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
