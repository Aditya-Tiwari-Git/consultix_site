export default function PageHero({ title, text, badge }) {
  return (
    <section className="page-hero section-gap-sm">
      <div className="container">
        <div className="page-hero-content" data-aos="fade-up">
          {badge ? <span className="hero-chip">{badge}</span> : null}
          <h1>{title}</h1>
          <p>{text}</p>
        </div>
      </div>
    </section>
  );
}
