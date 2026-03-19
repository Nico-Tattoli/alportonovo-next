import { NearbyList } from '@/components/NearbyList';
import { PageIntro } from '@/components/PageIntro';
import { SectionHeading } from '@/components/SectionHeading';
import { nearby, siteMeta } from '@/content/site';

export default function DoveSiamoPage() {
  return (
    <>
      <PageIntro
        eyebrow="Dove siamo"
        title="La posizione è parte del prodotto"
        text="Porto, centro storico, lungomare e locali: in questa proposta la geografia non è un dettaglio, ma un driver di scelta."
      />
      <section className="section">
        <div className="shell two-col-layout">
          <NearbyList items={nearby} />
          <div className="map-panel">
            <SectionHeading
              title="Una mappa semplice, utile e subito leggibile"
              text="Per il deploy finale puoi sostituire questo blocco con una mappa Google o una mini-mappa illustrata coerente con il visual del sito."
            />
            <div className="map-placeholder">
              <div className="map-placeholder__pin" />
              <p>{siteMeta.address}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
