import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { ICONS } from '../config/icons.js';
import { LANGUAGE } from '../config/pages.js';
import { SECTION } from '../config/site.js';
import { TEACHERS } from '../content/teachers.js';
import { TEACHERS_EN } from '../content/texts-en.js';
import { usePage, useTexts } from '../hooks/usePage.jsx';

export function Teachers() {
  const { title, text } = useTexts().teachers;
  const { language } = usePage();
  const teachers = TEACHERS.map((teacher) =>
    language === LANGUAGE.ENGLISH ? { ...teacher, ...TEACHERS_EN[teacher.id] } : teacher,
  );
  return (
    <section id={SECTION.TEACHERS} className="section is-soft">
      <div className="wrap">
        <h2 data-reveal="">{title}</h2>
        {text && <p className="lead" data-reveal="">{text}</p>}
        <div className="teachers" data-reveal="group">
          {teachers.map((teacher) => (
            <Teacher key={teacher.id} {...teacher} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Teacher({ name, role, badge, number, numberNote, subjects }) {
  return (
    <article className="teacher">
      <div className="teacher-name">
        <h3>{name}</h3>
        <p>{role}</p>
        {badge && (
          <p className="teacher-badge">
            <span className="teacher-star">
              <FontAwesomeIcon icon={ICONS.STAR} />
            </span>
            {badge}
          </p>
        )}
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
