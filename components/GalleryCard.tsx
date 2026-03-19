import Image from 'next/image';

type Props = {
  title: string;
  category: string;
  image: string;
};

export function GalleryCard({ title, category, image }: Props) {
  return (
    <article className="gallery-card">
      <div className="media-frame media-frame--portrait">
        <Image src={image} alt={title} fill sizes="(max-width: 768px) 100vw, 33vw" className="media-frame__image" />
      </div>
      <div className="gallery-card__meta">
        <p className="eyebrow">{category}</p>
        <h3>{title}</h3>
      </div>
    </article>
  );
}
