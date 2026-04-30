// Поводы оформлены тегами: блок должен быстро сканироваться на любом экране.
const occasionIcons = {
  cake: (
    <>
      <path d="M6 11h12v8H6z" />
      <path d="M5 11h14" />
      <path d="M9 7v4" />
      <path d="M15 7v4" />
      <path d="M9 7c0-1 1-2 1-2s1 1 1 2" />
      <path d="M15 7c0-1 1-2 1-2s1 1 1 2" />
    </>
  ),
  briefcase: (
    <>
      <path d="M7 9h10v9H7z" />
      <path d="M10 9V6h4v3" />
      <path d="M7 13h10" />
      <path d="M12 12v2" />
    </>
  ),
  rings: (
    <>
      <path d="M10 14a4 4 0 1 1-1.3-3" />
      <path d="M14 14a4 4 0 1 0 1.3-3" />
      <path d="M12 7l2-2 2 2-2 2z" />
    </>
  ),
  graduation: (
    <>
      <path d="M4 10l8-4 8 4-8 4z" />
      <path d="M7 12v4c2.8 1.4 7.2 1.4 10 0v-4" />
      <path d="M18 11v5" />
    </>
  ),
  trophy: (
    <>
      <path d="M8 5h8v4a4 4 0 0 1-8 0z" />
      <path d="M8 7H5a3 3 0 0 0 3 3" />
      <path d="M16 7h3a3 3 0 0 1-3 3" />
      <path d="M12 13v4" />
      <path d="M9 19h6" />
    </>
  ),
  party: (
    <>
      <path d="M7 18l4-12 6 10z" />
      <path d="M10 13l4-3" />
      <path d="M15 5l1-2" />
      <path d="M18 8l2-1" />
      <path d="M6 7L4 6" />
    </>
  ),
  screen: (
    <>
      <path d="M5 6h14v10H5z" />
      <path d="M9 19h6" />
      <path d="M12 16v3" />
      <path d="M8 10h8" />
      <path d="M8 13h5" />
    </>
  ),
  spark: (
    <>
      <path d="M12 4l1.4 4.4L18 10l-4.6 1.6L12 16l-1.4-4.4L6 10l4.6-1.6z" />
      <path d="M19 16l.7 2.1L22 19l-2.3.9L19 22l-.7-2.1L16 19l2.3-.9z" />
    </>
  ),
};

function OccasionIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {occasionIcons[name]}
    </svg>
  );
}

export default function Occasions({ content }) {
  return (
    <section className="section occasions" id={content.id}>
      <div className="container occasions__layout">
        <div className="section-title section-title--inline">
          <h2>{content.title}</h2>
        </div>

        <div className="occasion-tags" aria-label="Поводы для шоу">
          {content.items.map((item) => (
            <span className="occasion-tags__item" key={item.label}>
              <OccasionIcon name={item.icon} />
              {item.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
