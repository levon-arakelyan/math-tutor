import { Contact } from './components/Contact.jsx';
import { Faq } from './components/Faq.jsx';
import { Footer } from './components/Footer.jsx';
import { Header } from './components/Header.jsx';
import { Hero } from './components/Hero.jsx';
import { Platform } from './components/Platform.jsx';
import { Prices } from './components/Prices.jsx';
import { Programs } from './components/Programs.jsx';
import { Steps } from './components/Steps.jsx';
import { Teachers } from './components/Teachers.jsx';
import { IS_DRAFT } from './config/site.js';
import { TEXTS } from './content/texts.js';

export function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        {TEXTS.skip}
      </a>
      {IS_DRAFT && <p className="draft">{TEXTS.draft}</p>}
      <Header />
      <main id="main">
        <Hero />
        <Programs />
        <Teachers />
        <Platform />
        <Steps />
        <Prices />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
