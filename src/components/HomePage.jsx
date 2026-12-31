import { TEXTS } from '../content/texts.js';
import { Contact } from './Contact.jsx';
import { Faq } from './Faq.jsx';
import { Formats } from './Formats.jsx';
import { Hero } from './Hero.jsx';
import { Platform } from './Platform.jsx';
import { Programs } from './Programs.jsx';
import { Steps } from './Steps.jsx';
import { Teachers } from './Teachers.jsx';

export function HomePage() {
  return (
    <>
      <Hero />
      <Programs />
      <Teachers />
      <Platform />
      <Steps />
      <Formats />
      <Faq items={TEXTS.faq.items} />
      <Contact />
    </>
  );
}
