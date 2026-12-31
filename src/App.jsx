import { Contact } from './components/Contact.jsx';
import { Faq } from './components/Faq.jsx';
import { Footer } from './components/Footer.jsx';
import { Formats } from './components/Formats.jsx';
import { Header } from './components/Header.jsx';
import { Hero } from './components/Hero.jsx';
import { Platform } from './components/Platform.jsx';
import { Programs } from './components/Programs.jsx';
import { Steps } from './components/Steps.jsx';
import { Teachers } from './components/Teachers.jsx';
import { TEXTS } from './content/texts.js';
import { useReveal } from './hooks/useReveal.js';

export function App() {
  useReveal();
  return (
    <>
      <a className="skip-link" href="#main">
        {TEXTS.skip}
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Programs />
        <Teachers />
        <Platform />
        <Steps />
        <Formats />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
