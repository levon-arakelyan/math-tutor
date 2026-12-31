import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { ICONS } from '../config/icons.js';
import { SECTION } from '../config/site.js';
import { FORMATS } from '../content/formats.js';
import { TEXTS } from '../content/texts.js';

export function Formats() {
  const { title, access } = TEXTS.formats;
  return (
    <section id={SECTION.FORMATS} className="section is-soft">
      <div className="wrap">
        <h2 data-reveal="">{title}</h2>
        <div className="formats" data-reveal="group">
          {FORMATS.map(({ id, name, facts, isMain }) => (
            <article key={id} className="format">
              <h3>{name}</h3>
              <ul>
                {facts.map((fact) => (
                  <li key={fact}>
                    <FontAwesomeIcon icon={ICONS.CHECK} /> {fact}
                  </li>
                ))}
              </ul>
              <a
                className={isMain ? 'button is-dark' : 'button is-line'}
                href={`#${SECTION.CONTACT}`}
              >
                {TEXTS.write}
              </a>
            </article>
          ))}
        </div>
        <p className="formats-note" data-reveal="">
          <FontAwesomeIcon icon={ICONS.STAR} /> {access}
        </p>
      </div>
    </section>
  );
}
