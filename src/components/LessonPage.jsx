import { LESSONS } from '../content/lessons.js';
import { usePage, useTexts } from '../hooks/usePage.jsx';
import { Contact } from './Contact.jsx';
import { Formula, TextWithFormulas } from './Formula.jsx';
import { LessonFigure } from './LessonFigure.jsx';
import { LessonLinks } from './LessonLinks.jsx';
import { PageHero } from './PageHero.jsx';

/** A free lesson: rules, solved examples, mistakes, and exercises with hidden answers */
export function LessonPage() {
  const texts = useTexts().lesson;
  const { id } = usePage();
  const { name, intro, figure, rules, examples, mistakes, tasks } = LESSONS[id];
  return (
    <>
      <PageHero heading={name} text={<TextWithFormulas>{intro}</TextWithFormulas>}>
        <LessonFigure id={id} {...figure} />
      </PageHero>
      <article className="section lesson">
        <div className="wrap">
          <section>
            <h2>{texts.rules}</h2>
            {rules.map(({ name: rule, text, formulas }) => (
              <div key={rule} className="lesson-rule">
                <h3>{rule}</h3>
                <p>
                  <TextWithFormulas>{text}</TextWithFormulas>
                </p>
                {formulas.map((formula) => (
                  <Formula key={formula} isBlock>
                    {formula}
                  </Formula>
                ))}
              </div>
            ))}
          </section>
          <section>
            <h2>{texts.examples}</h2>
            <ol className="lesson-examples">
              {examples.map(({ task, steps, answer }) => (
                <li key={task}>
                  <h3>
                    <TextWithFormulas>{task}</TextWithFormulas>
                  </h3>
                  {steps.map((step) => (
                    <p key={step}>
                      <TextWithFormulas>{step}</TextWithFormulas>
                    </p>
                  ))}
                  <p className="lesson-answer">
                    {texts.answer} <TextWithFormulas>{answer}</TextWithFormulas>
                  </p>
                </li>
              ))}
            </ol>
          </section>
          <section>
            <h2>{texts.mistakes}</h2>
            <ul className="lesson-mistakes">
              {mistakes.map((mistake) => (
                <li key={mistake}>
                  <TextWithFormulas>{mistake}</TextWithFormulas>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2>{texts.tasks}</h2>
            <ol className="lesson-tasks">
              {tasks.map(({ task, answer }) => (
                <li key={task}>
                  <p>
                    <TextWithFormulas>{task}</TextWithFormulas>
                  </p>
                  <details>
                    <summary>{texts.showAnswer}</summary>
                    <p>
                      <TextWithFormulas>{answer}</TextWithFormulas>
                    </p>
                  </details>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </article>
      <LessonLinks title={texts.more} ids={Object.keys(LESSONS).filter((other) => other !== id)} />
      <Contact />
    </>
  );
}
