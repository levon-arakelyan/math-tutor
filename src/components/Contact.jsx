import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { ICONS } from '../config/icons.js';
import { MESSENGERS, PHONE_LINK, SECTION } from '../config/site.js';
import { TEXTS } from '../content/texts.js';

export function Contact() {
  const { title, text, messengers } = TEXTS.contact;
  return (
    <section id={SECTION.CONTACT} className="contact">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="contact-ways">
          <a className="contact-phone" href={PHONE_LINK.href}>
            <FontAwesomeIcon icon={ICONS.PHONE} /> {PHONE_LINK.text}
          </a>
          <ul aria-label={messengers}>
            {MESSENGERS.map(({ id, name, href }) => (
              <li key={id}>
                <a className="button is-line" href={href} target="_blank" rel="noreferrer">
                  <FontAwesomeIcon icon={ICONS[id]} /> {name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
