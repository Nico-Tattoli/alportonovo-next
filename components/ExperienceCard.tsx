import Image from 'next/image';

type Props = {
  title: string;
  text: string;
  image: string;
};

export function ExperienceCard({ title, text, image }: Props) {
  return (
    <article className="experience-card">
      <div className="media-frame media-frame--landscape">
        <Image src={image} alt={title} fill sizes="(max-width: 768px) 100vw, 50vw" className="media-frame__image" />
      </div>
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </article>
  );
}
