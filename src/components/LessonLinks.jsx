import { getPage } from '../config/pages.js';
import { LESSONS } from '../content/lessons.js';
import { TextWithFormulas } from './Formula.jsx';

export function LessonLinks({ title, ids }) {
  return (
    <section className="section is-soft">
      <div className="wrap">
        <h2 data-reveal="">{title}</h2>
        <ul className="programs" data-reveal="group">
          {ids.map((id) => (
            <li key={id}>
              <h3>
                <a href={getPage(id).path}>{LESSONS[id].name}</a>
              </h3>
              <p>
                <TextWithFormulas>{LESSONS[id].intro}</TextWithFormulas>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
