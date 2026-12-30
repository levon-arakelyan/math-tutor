import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useState } from 'react';
import { ICONS } from '../config/icons.js';
import { PLATFORM_URL, SECTION } from '../config/site.js';
import { PLATFORM_NUMBERS, PLATFORM_VIEWS } from '../content/platform.js';
import { TEXTS } from '../content/texts.js';

/** What our own software has: numbers, and a picture for each of its parts */
export function Platform() {
  const texts = TEXTS.platform;
  const [openId, setOpenId] = useState(PLATFORM_VIEWS[0].id);
  return (
    <section id={SECTION.PLATFORM} className="section is-dark">
      <div className="wrap">
        <h2>{texts.title}</h2>
        <p className="lead">{texts.text}</p>
        <dl className="numbers">
          {PLATFORM_NUMBERS.map(({ number, text }) => (
            <div key={number}>
              <dt>{number}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
        <div className="views">
          <div className="views-list" role="group" aria-label={texts.views}>
            {PLATFORM_VIEWS.map(({ id, name, text }) => (
              <button
                key={id}
                type="button"
                aria-pressed={id === openId}
                onClick={() => setOpenId(id)}
              >
                <strong>{name}</strong>
                <span>{text}</span>
              </button>
            ))}
          </div>
          <div className="views-screen">
            {PLATFORM_VIEWS.map(({ id, alt }) => (
              <img
                key={id}
                src={`/platform/${id}.webp`}
                alt={alt}
                width="1920"
                height="1200"
                loading="lazy"
                hidden={id !== openId}
              />
            ))}
          </div>
        </div>
        <p className="platform-link">
          <a className="button is-accent is-large" href={PLATFORM_URL} target="_blank" rel="noreferrer">
            {texts.open} <FontAwesomeIcon icon={ICONS.NEXT} />
          </a>
          <span>{texts.openNote}</span>
        </p>
      </div>
    </section>
  );
}
