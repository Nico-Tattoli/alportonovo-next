import Link from 'next/link';
import { ExperienceCard } from '@/components/ExperienceCard';
import { GalleryCard } from '@/components/GalleryCard';
import { Hero } from '@/components/Hero';
import { NearbyList } from '@/components/NearbyList';
import { RoomCard } from '@/components/RoomCard';
import { SectionHeading } from '@/components/SectionHeading';
import { Testimonials } from '@/components/Testimonials';
import { experiences, galleryItems, nearby, rooms, testimonials, valueCards } from '@/content/site';

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="section section--soft">
        <div className="shell split-block">
          <div>
            <p className="eyebrow">Brand statement</p>
            <h2>Un luogo da vivere, non solo da prenotare.</h2>
          </div>
          <p className="lead">
            Al Porto Novo è il punto di partenza perfetto per scoprire Bisceglie tra mare, porto, tramonti,
            centro storico e dettagli che restano impressi. Il nuovo sito lavora proprio su questa percezione.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHeading
            eyebrow="Perché scegliere Al Porto Novo"
            title="Quattro leve per un sito più memorabile"
            text="Dalla posizione alla terrazza, ogni asset viene trasformato in un argomento visivo e commerciale più forte."
          />
          <div className="card-grid card-grid--4">
            {valueCards.map((item) => (
              <article key={item.title} className="card value-card">
                <div className="value-card__icon" />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--contrast">
        <div className="shell">
          <SectionHeading
            eyebrow="Camere"
            title="Spazi luminosi, dettagli curati, comfort essenziale"
            text="Le schede camera sono pensate come blocchi premium, con immagini grandi, badge servizi e testo breve ma desiderabile."
          />
          <div className="card-grid card-grid--3">
            {rooms.map((room) => (
              <RoomCard key={room.slug} {...room} />
            ))}
          </div>
          <div className="section-actions">
            <Link href="/camere" className="button button--secondary">
              Vedi tutte le camere
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHeading
            eyebrow="Esperienza"
            title="Dal porto alla terrazza: il soggiorno diventa racconto"
            text="Il redesign sposta il focus dalla semplice camera all’esperienza complessiva, con blocchi editoriali alternati e ritmo visivo più contemporaneo."
          />
          <div className="experience-list">
            {experiences.map((item) => (
              <ExperienceCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="shell">
          <SectionHeading
            eyebrow="Gallery"
            title="Meno quantità, più selezione"
            text="Una griglia immersiva pensata per valorizzare porto, terrazza, camere e dettagli materici con un tono boutique e più condivisibile."
          />
          <div className="gallery-grid">
            {galleryItems.map((item) => (
              <GalleryCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell two-col-layout">
          <NearbyList items={nearby} />
          <div>
            <SectionHeading
              eyebrow="Recensioni"
              title="Fiducia e desiderabilità nello stesso punto"
              text="Nella versione live puoi sostituire questi placeholder con recensioni Google o Booking reali per aumentare conversione e credibilità."
            />
            <Testimonials items={testimonials} />
          </div>
        </div>
      </section>

      <section className="section section--cta">
        <div className="shell cta-panel">
          <div>
            <p className="eyebrow eyebrow--light">Prenotazione diretta</p>
            <h2>Prenota una posizione che resta negli occhi.</h2>
            <p>
              Il nuovo sito chiude con una call to action molto chiara: contatto diretto, WhatsApp, richiesta date e
              percorso semplificato da mobile.
            </p>
          </div>
          <div className="cta-panel__actions">
            <Link href="/prenota" className="button button--primary">
              Contattaci ora
            </Link>
            <a href="https://wa.me/393470000000" className="button button--secondary button--light">
              Prenota via WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
