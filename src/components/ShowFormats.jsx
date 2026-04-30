// Карточки форматов хранят одинаковую структуру, чтобы текст не ломал сетку.
const formatIcons = {
  music: (
    <>
      <path d="M9 18V6l9-2v12" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="15" cy="16" r="3" />
    </>
  ),
  bars: (
    <>
      <path d="M5 19V9" />
      <path d="M12 19V5" />
      <path d="M19 19V12" />
      <path d="M4 19h16" />
    </>
  ),
  dice: (
    <>
      <rect x="5" y="5" width="14" height="14" rx="3" />
      <circle cx="9" cy="9" r="1" />
      <circle cx="15" cy="9" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="9" cy="15" r="1" />
      <circle cx="15" cy="15" r="1" />
    </>
  ),
};

function FormatIcon({ name }) {
  return (
    <span className="format-card__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" focusable="false">
        {formatIcons[name]}
      </svg>
    </span>
  );
}

export default function ShowFormats({ content }) {
  return (
    <section className="section show-formats" id={content.id}>
      <div className="container">
        <div className="section-title">
          <h2>{content.title}</h2>
        </div>

        <div className="show-formats__grid">
          {content.items.map((item) => (
            <article className={`format-card format-card--${item.tone}`} key={item.title}>
              <header className="format-card__header">
                <h3>{item.title}</h3>
                <FormatIcon name={item.icon} />
              </header>

              <div className="format-card__body">
                <p>{item.description}</p>
                <ul>
                  {item.benefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
              </div>

              <img src={item.image} alt={item.imageAlt} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
