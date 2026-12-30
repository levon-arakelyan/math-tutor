import { SECTION } from '../config/site.js';
import { TEACHERS } from '../content/teachers.js';
import { TEXTS } from '../content/texts.js';

export function Teachers() {
  const { title, text } = TEXTS.teachers;
  return (
    <section id={SECTION.TEACHERS} className="section is-soft">
      <div className="wrap">
        <h2>{title}</h2>
        <p className="lead">{text}</p>
        <div className="teachers">
          {TEACHERS.map((teacher) => (
            <Teacher key={teacher.id} {...teacher} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Teacher({ name, photo, role, number, numberNote, facts, subjects }) {
  return (
    <article className="teacher">
      <div className="teacher-photo">
        {photo ? (
          <img src={`/photos/${photo}`} alt={name} loading="lazy" />
        ) : (
          <span aria-hidden="true">{name[0]}</span>
        )}
      </div>
      <div className="teacher-text">
        <h3>{name}</h3>
        <p className="teacher-role">{role}</p>
        <p className="teacher-number">
          <strong>{number}</strong> {numberNote}
        </p>
        <ul className="teacher-facts">
          {facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
        <ul className="teacher-subjects">
          {subjects.map((subject) => (
            <li key={subject}>{subject}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
