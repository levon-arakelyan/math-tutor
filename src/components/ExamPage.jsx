import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { ICONS } from '../config/icons.js';
import { SECTION } from '../config/site.js';
import { EXAMS } from '../content/exams.js';
import { usePage, useTexts } from '../hooks/usePage.jsx';
import { Contact } from './Contact.jsx';
import { Faq } from './Faq.jsx';
import { LessonLinks } from './LessonLinks.jsx';
import { PageHero } from './PageHero.jsx';
import { StepList } from './Steps.jsx';
import { Teachers } from './Teachers.jsx';

/** One exam: what the test is, what we cover and how, who teaches */
export function ExamPage() {
  const texts = useTexts();
  const exam = EXAMS[usePage().id];
  return (
    <>
      <PageHero heading={exam.heading} text={exam.text} note={exam.note}>
        <div id={SECTION.FACTS} className="exam-facts">
          <h2>{exam.facts.title}</h2>
          <dl>
            {exam.facts.items.map(({ number, text }) => (
              <div key={text}>
                <dt>{number}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <p>{exam.facts.note}</p>
        </div>
      </PageHero>
      <section className="section">
        <div className="wrap">
          <h2 data-reveal="">{texts.exam.topics}</h2>
          <ul className="exam-topics" data-reveal="group">
            {exam.topics.map((topic) => (
              <li key={topic}>
                <FontAwesomeIcon icon={ICONS.CHECK} /> <span>{topic}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Teachers ids={exam.teachers} />
      <section className="section">
        <div className="wrap">
          <h2 data-reveal="">{texts.exam.plan}</h2>
          <StepList items={exam.plan} />
        </div>
      </section>
      {exam.lessons.length > 0 && <LessonLinks title={texts.exam.lessons} ids={exam.lessons} />}
      <Faq items={exam.faq} />
      <Contact />
    </>
  );
}
