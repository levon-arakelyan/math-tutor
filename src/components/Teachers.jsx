import { SECTION } from '../config/site.js';
import { TEACHERS } from '../content/teachers.js';
import { TEXTS } from '../content/texts.js';

export function Teachers() {
  const { title, text } = TEXTS.teachers;
  return (
    <section id={SECTION.TEACHERS} className="section is-soft">
      <div className="wrap">
        <h2 data-reveal="">{title}</h2>
        {text && <p className="lead" data-reveal="">{text}</p>}
        <div className="teachers" data-reveal="group">
          {TEACHERS.map((teacher) => (
            <Teacher key={teacher.id} {...teacher} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Teacher({ name, role, number, numberNote, subjects }) {
  return (
    <article className="teacher">
      <div className="teacher-name">
        <h3>{name}</h3>
        <p>{role}</p>
      </div>
      <div className="teacher-text">
        <p className="teacher-number">
          <strong>{number}</strong> {numberNote}
        </p>
        <ul className="teacher-subjects">
          {subjects.map((subject) => (
            <li key={subject}>{subject}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
