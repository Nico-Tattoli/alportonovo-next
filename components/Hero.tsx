import Link from 'next/link';
import { heroPoints } from '@/content/site';

export function Hero() {
  return (
    <section className="hero">
      <div className="hero__backdrop" />
      <div className="shell hero__content">
        <div className="hero__copy">
          <p className="eyebrow eyebrow--light">Sleep by the port. Live Bisceglie.</p>
          <h1>Dormi sul porto, vivi il cuore di Bisceglie</h1>
          <p className="hero__text">
            Un soggiorno autentico tra mare, centro storico e terrazza panoramica. Un sito nuovo, pensato per
            trasformare la struttura in un piccolo boutique stay mediterraneo.
          </p>
          <div className="hero__actions">
            <Link href="/prenota" className="button button--primary">
              Prenota ora
            </Link>
            <Link href="/camere" className="button button--secondary button--light">
              Scopri le camere
            </Link>
          </div>
          <ul className="hero__points">
            {heroPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
        <div className="hero__panel">
          <div className="hero-card">
            <p className="hero-card__label">Boutique mediterraneo contemporaneo</p>
            <p className="hero-card__title">Una presenza digitale più giovane, attuale e impattante.</p>
            <p className="hero-card__text">
              Layout editoriale, tono premium-accessibile, conversione più forte e storytelling centrato su porto,
              atmosfera, terrazza e vita a piedi.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
