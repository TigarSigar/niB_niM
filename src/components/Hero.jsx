// Первый экран повторяет структуру референса: крупный оффер, преимущества и визуал шоу.
const advantageIcons = {
  map: (
    <>
      <path d="M12 21s6-5.2 6-11a6 6 0 0 0-12 0c0 5.8 6 11 6 11z" />
      <circle cx="12" cy="10" r="2.2" />
    </>
  ),
  flash: (
    <path d="M13 2 5 13h6l-1 9 8-12h-6l1-8z" />
  ),
  star: (
    <path d="m12 3 2.6 5.5 6 .8-4.4 4.1 1.1 5.9L12 16.4l-5.3 2.9 1.1-5.9-4.4-4.1 6-.8L12 3z" />
  ),
};

function AdvantageIcon({ name }) {
  return (
    <span className="hero-advantage__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" focusable="false">
        {advantageIcons[name]}
      </svg>
    </span>
  );
}

export default function Hero({ content }) {
  return (
    <section
      className="hero"
      id="top"
      style={{ '--hero-bg': `url(${content.background})` }}
    >
      <div className="container hero__layout">
        <div className="hero__content">
          <img className="hero__logo" src={content.logo} alt={content.logoAlt} />
          <p className="hero__eyebrow">Выездное шоу для праздника</p>
          <h1>
            <span>{content.titleLead}</span>
            <strong>{content.titleAccent}</strong>
            <span>{content.titleAfter}</span>
          </h1>
          <p className="hero__subtitle">{content.subtitle}</p>

          <div className="hero__advantages" aria-label="Преимущества шоу">
            {content.advantages.map((item) => (
              <article className="hero-advantage" key={item.title}>
                <AdvantageIcon name={item.icon} />
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="hero__actions">
            <span className="promo-badge">{content.promo}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
