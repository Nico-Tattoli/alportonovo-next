import { FaqAccordion } from '@/components/FaqAccordion';
import { InquiryForm } from '@/components/InquiryForm';
import { PageIntro } from '@/components/PageIntro';
import { SectionHeading } from '@/components/SectionHeading';
import { faqs, siteMeta } from '@/content/site';

export default function PrenotaPage() {
  return (
    <>
      <PageIntro
        eyebrow="Prenota"
        title="Contatto diretto, percorso semplice, conversione più forte"
        text="La pagina finale unisce richiesta disponibilità, contatti rapidi, WhatsApp e FAQ per ridurre attrito e aumentare fiducia."
      />
      <section className="section">
        <div className="shell two-col-layout">
          <div>
            <SectionHeading
              title="Richiedi disponibilità"
              text="Il form è già pronto. Puoi collegarlo a email, CRM o automazioni serverless mantenendo lo stesso front-end."
            />
            <InquiryForm />
          </div>
          <aside className="contact-panel">
            <div className="contact-card">
              <p className="eyebrow">Contatto diretto</p>
              <h3>Parla con la struttura nel modo più rapido.</h3>
              <ul className="footer-list">
                <li>
                  <a href={`tel:${siteMeta.phone.replace(/\s+/g, '')}`}>{siteMeta.phone}</a>
                </li>
                <li>
                  <a href={`mailto:${siteMeta.email}`}>{siteMeta.email}</a>
                </li>
                <li>
                  <a href={`https://wa.me/${siteMeta.whatsapp}`}>WhatsApp diretto</a>
                </li>
              </ul>
            </div>
            <div className="contact-card">
              <SectionHeading title="FAQ rapide" text="Blocchi essenziali pensati soprattutto per mobile." />
              <FaqAccordion items={faqs} />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
