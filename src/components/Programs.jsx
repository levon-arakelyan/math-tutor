import { SECTION } from '../config/site.js';
import { PROGRAMS } from '../content/programs.js';
import { TEXTS } from '../content/texts.js';

export function Programs() {
  const { title, teachers: label } = TEXTS.programs;
  return (
    <section id={SECTION.PROGRAMS} className="section">
      <div className="wrap">
        <h2 data-reveal="">{title}</h2>
        <ul className="programs" data-reveal="group">
          {PROGRAMS.map(({ id, name, text, teachers }) => (
            <li key={id}>
              <h3>{name}</h3>
              <p>{text}</p>
              <p className="programs-teachers">
                {label} <b>{teachers}</b>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
