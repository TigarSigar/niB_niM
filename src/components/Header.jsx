// Шапка держит основную якорную навигацию.
export default function Header({ brand, navigation, cta }) {
  return (
    <header className="site-header">
      <a className="site-header__brand" href="#top" aria-label={brand.name}>
        <img src={brand.logo} alt={brand.logoAlt} />
      </a>

      <nav className="site-header__nav" aria-label="Основная навигация">
        {navigation.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <a className="button button--primary site-header__cta" href={cta.href}>
        {cta.label}
      </a>
    </header>
  );
}
