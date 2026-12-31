import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useState } from 'react';
import { ICONS } from '../config/icons.js';
import { PLATFORM_URL, SECTION } from '../config/site.js';
import {
  getViewImage,
  PLATFORM_NUMBERS,
  PLATFORM_VIEW_SIZE,
  PLATFORM_VIEWS,
} from '../content/platform.js';
import { TEXTS } from '../content/texts.js';
import { ScreenViewer } from './ScreenViewer.jsx';

/** What our own software has: numbers, and a picture for each of its parts */
export function Platform() {
  const texts = TEXTS.platform;
  const [openId, setOpenId] = useState(PLATFORM_VIEWS[0].id);
  const [isEnlarged, setIsEnlarged] = useState(false);
  return (
    <section id={SECTION.PLATFORM} className="section is-dark">
      <div className="wrap">
        <h2 data-reveal="">{texts.title}</h2>
        <p className="lead" data-reveal="">{texts.text}</p>
        <dl className="numbers" data-reveal="group">
          {PLATFORM_NUMBERS.map(({ number, text }) => (
            <div key={number}>
              <dt>{number}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
        <div className="views" data-reveal="">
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
                src={getViewImage(id)}
                alt={alt}
                {...PLATFORM_VIEW_SIZE}
                loading="lazy"
                hidden={id !== openId}
              />
            ))}
            <button type="button" aria-label={texts.enlarge} onClick={() => setIsEnlarged(true)}>
              <FontAwesomeIcon icon={ICONS.ENLARGE} />
            </button>
          </div>
        </div>
        <p className="platform-link" data-reveal="">
          <a className="button is-accent is-large" href={PLATFORM_URL} target="_blank" rel="noreferrer">
            {texts.open} <FontAwesomeIcon icon={ICONS.NEXT} />
          </a>
        </p>
      </div>
      {isEnlarged && (
        <ScreenViewer viewId={openId} onChange={setOpenId} onClose={() => setIsEnlarged(false)} />
      )}
    </section>
  );
}
