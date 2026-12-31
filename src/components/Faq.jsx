import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { ICONS } from '../config/icons.js';
import { SECTION } from '../config/site.js';
import { TEXTS } from '../content/texts.js';

export function Faq() {
  const { title, items } = TEXTS.faq;
  return (
    <section id={SECTION.FAQ} className="section">
      <div className="wrap faq">
        <h2 data-reveal="">{title}</h2>
        <div data-reveal="group">
          {items.map(({ question, answer }) => (
            <details key={question}>
              <summary>
                {question} <FontAwesomeIcon icon={ICONS.OPEN} />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
