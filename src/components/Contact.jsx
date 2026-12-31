import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { ICONS } from '../config/icons.js';
import { MAP_EMBED_URL, MAP_URL, MESSENGERS, SECTION } from '../config/site.js';
import { useTexts } from '../hooks/usePage.jsx';
import { ContactForm } from './ContactForm.jsx';

export function Contact() {
  const { title, text, messengers, address, addressNote, map, openMap } = useTexts().contact;
  return (
    <section id={SECTION.CONTACT} className="contact">
      <div className="wrap">
        <div data-reveal="">
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="contact-card" data-reveal="">
          <ContactForm />
          <div className="contact-side is-dark">
            <h3>{messengers}</h3>
            <ul>
              {MESSENGERS.map(({ id, name, href }) => (
                <li key={id}>
                  <a href={href} target="_blank" rel="noreferrer">
                    <FontAwesomeIcon icon={ICONS[id]} fixedWidth /> {name}
                    <FontAwesomeIcon icon={ICONS.NEXT} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <address className="contact-address">
            <FontAwesomeIcon icon={ICONS.PLACE} />
            <p>
              <strong>{address}</strong>
              <span>{addressNote}</span>
            </p>
            <a href={MAP_URL} target="_blank" rel="noreferrer">
              {openMap}
            </a>
          </address>
          <iframe src={MAP_EMBED_URL} title={map} loading="lazy" allowFullScreen />
        </div>
      </div>
    </section>
  );
}
