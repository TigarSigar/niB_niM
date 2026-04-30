// Тарифы вынесены отдельно от услуг, чтобы цены и состав пакетов было проще менять.
export default function Packages({ content }) {
  return (
    <section className="section packages" id={content.id}>
      <div className="container">
        <div className="section-title">
          <h2>{content.title}</h2>
        </div>

        <div className="packages__grid">
          {content.items.map((item) => (
            <article
              className={item.featured ? 'package-card package-card--featured' : 'package-card'}
              key={item.title}
            >
              <div className="package-card__top">
                <div>
                  {item.badge && <span className="package-card__badge">{item.badge}</span>}
                  <h3>{item.title}</h3>
                </div>
                <span className={`icon icon--${item.icon}`} aria-hidden="true" />
              </div>

              <strong className="package-card__price">{item.price}</strong>

              <ul>
                {item.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <a className="button package-card__button" href="#order">
                Заказать
              </a>
            </article>
          ))}

          <aside className="discount-card" aria-label="Скидка на первый заказ">
            <strong>{content.promo.title}</strong>
            <span>{content.promo.text}</span>
            <p>{content.promo.note}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
