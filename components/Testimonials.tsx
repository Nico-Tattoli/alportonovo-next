type Item = {
  quote: string;
  author: string;
  source: string;
};

export function Testimonials({ items }: { items: Item[] }) {
  return (
    <div className="testimonial-grid">
      {items.map((item) => (
        <article key={item.quote} className="card testimonial-card">
          <p className="testimonial-card__quote">“{item.quote}”</p>
          <p className="testimonial-card__author">{item.author}</p>
          <p className="testimonial-card__source">{item.source}</p>
        </article>
      ))}
    </div>
  );
}
