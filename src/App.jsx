import { siteContent } from './content.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import AboutShow from './components/AboutShow.jsx';
import ShowFormats from './components/ShowFormats.jsx';
import Packages from './components/Packages.jsx';
import Occasions from './components/Occasions.jsx';
import Services from './components/Services.jsx';
import OrderSection from './components/OrderSection.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Header
        brand={siteContent.brand}
        navigation={siteContent.navigation}
        cta={siteContent.headerCta}
      />
      <main>
        <Hero content={siteContent.hero} />
        <AboutShow content={siteContent.aboutShow} />
        <ShowFormats content={siteContent.showFormats} />
        <Packages content={siteContent.packages} />
        <Occasions content={siteContent.occasions} />
        <Services content={siteContent.services} />
        <OrderSection content={siteContent.order} contacts={siteContent.contacts} />
      </main>
      <Footer
        brand={siteContent.brand}
      />
    </>
  );
}
