// Дополнительные услуги показывают реальные фото по каждой роли.
export default function Services({ content }) {
  return (
    <section className="section services" id={content.id}>
      <div className="container">
        <div className="section-title">
          <h2>{content.title}</h2>
        </div>

        <div className="services__grid">
          {content.items.map((item) => (
            <article className="service-card" key={item.title}>
              <div className={`service-card__visual service-card__visual--${item.visual}`}>
                <img src={item.image} alt={item.imageAlt} />
              </div>
              <div className="service-card__content">
                <h3>{item.title}</h3>
                <strong>{item.price}</strong>
                <p>{item.description}</p>
                <a className="button service-card__button" href="#order">
                  Заказать
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
