import Image from 'next/image';

type Props = {
  name: string;
  summary: string;
  details?: string;
  image: string;
  highlights: string[];
};

export function RoomCard({ name, summary, details, image, highlights }: Props) {
  return (
    <article className="card room-card">
      <div className="media-frame">
        <Image src={image} alt={name} fill sizes="(max-width: 768px) 100vw, 33vw" className="media-frame__image" />
      </div>
      <div className="card__body">
        <h3>{name}</h3>
        <p>{summary}</p>
        {details ? <p className="muted">{details}</p> : null}
        <ul className="tag-list">
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
