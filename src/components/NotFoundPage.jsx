import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { ICONS } from '../config/icons.js';
import { LANGUAGE, PAGES } from '../config/pages.js';
import { SECTION } from '../config/site.js';
import { TEXTS } from '../content/texts.js';
import { Contact } from './Contact.jsx';

/** For addresses that don't exist. The links to the other pages are in the footer. */
export function NotFoundPage() {
  const { heading, text, back, note } = TEXTS.notFound;
  return (
    <>
      <section id={SECTION.TOP} className="hero is-page">
        <div className="wrap">
          <div className="hero-text">
            <h1>{heading}</h1>
            <p>{text}</p>
            <div className="hero-actions">
              <a className="button is-dark is-large" href={PAGES[0].path}>
                {back} <FontAwesomeIcon icon={ICONS.NEXT} />
              </a>
            </div>
            <small lang={LANGUAGE.ENGLISH}>{note}</small>
          </div>
        </div>
      </section>
      <Contact />
    </>
  );
}
