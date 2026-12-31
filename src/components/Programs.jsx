import { getPage } from '../config/pages.js';
import { SECTION } from '../config/site.js';
import { EXAMS } from '../content/exams.js';
import { PROGRAMS } from '../content/programs.js';
import { TEXTS } from '../content/texts.js';

export function Programs() {
  const { title, more } = TEXTS.programs;
  return (
    <section id={SECTION.PROGRAMS} className="section">
      <div className="wrap">
        <h2 data-reveal="">{title}</h2>
        <ul className="programs" data-reveal="group">
          {PROGRAMS.map(({ id, name, text, pages }) => (
            <li key={id}>
              <h3>{name}</h3>
              <div>
                <p>{text}</p>
                <p className="program-links">
                  {pages.map((page) => (
                    <a key={page} href={getPage(page).path}>
                      {more} {EXAMS[page].name}
                    </a>
                  ))}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
