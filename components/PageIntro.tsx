type Props = {
  eyebrow: string;
  title: string;
  text: string;
};

export function PageIntro({ eyebrow, title, text }: Props) {
  return (
    <section className="page-intro">
      <div className="shell narrow">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-intro__text">{text}</p>
      </div>
    </section>
  );
}
