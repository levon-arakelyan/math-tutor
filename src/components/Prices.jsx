import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { ICONS } from '../config/icons.js';
import { SECTION } from '../config/site.js';
import { PRICES } from '../content/prices.js';
import { TEXTS } from '../content/texts.js';

export function Prices() {
  const { title, access } = TEXTS.prices;
  return (
    <section id={SECTION.PRICES} className="section is-soft">
      <div className="wrap">
        <h2>{title}</h2>
        <div className="prices">
          {PRICES.map(({ id, name, price, unit, facts, isMain }) => (
            <article key={id} className={isMain ? 'price is-main' : 'price'}>
              <h3>{name}</h3>
              <p className="price-number">
                <strong>{price}</strong> {unit}
              </p>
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
        <p className="prices-note">
          <FontAwesomeIcon icon={ICONS.STAR} /> {access}
        </p>
      </div>
    </section>
  );
}
