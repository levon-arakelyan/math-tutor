import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { ICONS } from '../config/icons.js';
import { SECTION } from '../config/site.js';
import { useTexts } from '../hooks/usePage.jsx';

/** The top of all pages but the first one. `children` are next to the text. */
export function PageHero({ heading, text, note, children }) {
  const texts = useTexts();
  return (
    <section id={SECTION.TOP} className="hero is-page">
      <div className="wrap">
        <div className="hero-text">
          <h1>{heading}</h1>
          <p>{text}</p>
          <div className="hero-actions">
            <a className="button is-dark is-large" href={`#${SECTION.CONTACT}`}>
              {texts.write} <FontAwesomeIcon icon={ICONS.NEXT} />
            </a>
          </div>
          {note && <small>{note}</small>}
        </div>
        {children}
      </div>
    </section>
  );
}
