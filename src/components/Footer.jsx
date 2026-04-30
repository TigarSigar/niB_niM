// Подвал оставляет только бренд и базовую правовую строку.
export default function Footer({ brand }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__layout">
        <a className="footer__brand" href="#top" aria-label={brand.name}>
          <img src={brand.logo} alt={brand.logoAlt} />
        </a>

        <p>© {year} НиБНиМ. Все права защищены.</p>
      </div>
    </footer>
  );
}
