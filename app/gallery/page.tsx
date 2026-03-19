import { GalleryCard } from '@/components/GalleryCard';
import { PageIntro } from '@/components/PageIntro';
import { galleryItems } from '@/content/site';

export default function GalleryPage() {
  return (
    <>
      <PageIntro
        eyebrow="Gallery"
        title="Una selezione visiva più forte e più instagrammabile"
        text="La griglia gallery è pensata per reggere il posizionamento premium-accessibile del brand: meno foto deboli, più immagini chiave."
      />
      <section className="section section--soft">
        <div className="shell gallery-grid">
          {galleryItems.map((item) => (
            <GalleryCard key={item.title} {...item} />
          ))}
        </div>
      </section>
    </>
  );
}
