import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { ICONS } from '../config/icons.js';
import { SECTION } from '../config/site.js';
import { TEXTS } from '../content/texts.js';
import { ParabolaPuzzle } from './ParabolaPuzzle.jsx';

export function Hero() {
  const { title, text, more, note } = TEXTS.hero;
  return (
    <section id={SECTION.TOP} className="hero">
      <div className="wrap">
        <div className="hero-text">
          <h1>{title}</h1>
          <p>{text}</p>
          <div className="hero-actions">
            <a className="button is-dark is-large" href={`#${SECTION.CONTACT}`}>
              {TEXTS.write} <FontAwesomeIcon icon={ICONS.NEXT} />
            </a>
            <a className="button is-line is-large" href={`#${SECTION.TEACHERS}`}>
              {more}
            </a>
          </div>
          <small>{note}</small>
        </div>
        <ParabolaPuzzle />
      </div>
    </section>
  );
}
