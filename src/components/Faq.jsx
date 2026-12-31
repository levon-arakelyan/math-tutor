import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { ICONS } from '../config/icons.js';
import { SECTION } from '../config/site.js';
import { useTexts } from '../hooks/usePage.jsx';

/** `items` are { question, answer } */
export function Faq({ items }) {
  const { title } = useTexts().faq;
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
