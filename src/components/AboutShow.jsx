// Коротко объясняет формат шоу и сразу показывает четыре смысловых опоры.
export default function AboutShow({ content }) {
  return (
    <section className="section about-show" id={content.id}>
      <div className="container about-show__card">
        <div className="section-title section-title--compact">
          <span>Что такое</span>
          <h2>{content.title}</h2>
        </div>

        <p className="about-show__text">{content.text}</p>

        <div className="about-show__items" aria-label="Что входит в шоу">
          {content.items.map((item) => (
            <article className="mini-card" key={item.title}>
              <span className={`icon icon--${item.icon}`} aria-hidden="true" />
              <strong>{item.title}</strong>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
