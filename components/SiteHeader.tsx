'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { navItems } from '@/content/site';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="shell nav-shell">
        <Link href="/" className="brand-mark" aria-label="Al Porto Novo home">
          <span className="brand-mark__eyebrow">Boutique stay</span>
          <span className="brand-mark__title">Al Porto Novo</span>
        </Link>

        <nav className="desktop-nav" aria-label="Navigazione principale">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <Link href="/prenota" className="button button--primary button--small">
            Prenota ora
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`mobile-panel ${open ? 'is-open' : ''}`}>
        <div className="mobile-panel__inner shell">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="mobile-link" onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link href="/prenota" className="button button--primary" onClick={() => setOpen(false)}>
            Richiedi disponibilità
          </Link>
        </div>
      </div>
    </header>
  );
}
