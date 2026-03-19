import { PageIntro } from '@/components/PageIntro';
import { RoomCard } from '@/components/RoomCard';
import { SectionHeading } from '@/components/SectionHeading';
import { rooms } from '@/content/site';

export default function CamerePage() {
  return (
    <>
      <PageIntro
        eyebrow="Camere"
        title="Schede chiare, eleganti e orientate alla conversione"
        text="Ogni camera viene presentata con una visual dominante, servizi evidenziati e un tono più emozionale ma credibile."
      />
      <section className="section">
        <div className="shell">
          <SectionHeading
            title="Camere pensate per rallentare"
            text="Spazi luminosi, comfort essenziali e un’atmosfera curata per vivere Bisceglie con leggerezza."
          />
          <div className="card-grid card-grid--3">
            {rooms.map((room) => (
              <RoomCard key={room.slug} {...room} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
