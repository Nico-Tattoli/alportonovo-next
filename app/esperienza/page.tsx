import { ExperienceCard } from '@/components/ExperienceCard';
import { PageIntro } from '@/components/PageIntro';
import { experiences } from '@/content/site';

export default function EsperienzaPage() {
  return (
    <>
      <PageIntro
        eyebrow="Esperienza"
        title="Un soggiorno che vive di porto, luce e ritmo lento"
        text="Questa pagina è pensata per trasformare colazione, terrazza, tramonti e vita a piedi in contenuti aspirazionali e facilmente condivisibili."
      />
      <section className="section">
        <div className="shell experience-list">
          {experiences.map((item) => (
            <ExperienceCard key={item.title} {...item} />
          ))}
        </div>
      </section>
    </>
  );
}
