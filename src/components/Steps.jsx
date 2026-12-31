import { SECTION } from '../config/site.js';
import { TEXTS } from '../content/texts.js';

export function Steps() {
  const { title, items } = TEXTS.steps;
  return (
    <section id={SECTION.STEPS} className="section">
      <div className="wrap">
        <h2 data-reveal="">{title}</h2>
        <ol className="steps" data-reveal="group">
          {items.map(({ name, text }) => (
            <li key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
