import { PRIVACY_EMAIL, SECTION } from '../config/site.js';
import { LEGAL } from '../content/legal.js';
import { usePage } from '../hooks/usePage.jsx';
import { Contact } from './Contact.jsx';

/** The ID of the title of the box */
const CONTENTS_TITLE = 'contents-title';

/** Smooth or not: see scroll-behavior in base.css. */
const scrollToPart = (id) => document.getElementById(id).scrollIntoView();

/** The privacy policy: numbered parts, a box with buttons that scroll to them, and the contacts for the requests about the data */
export function LegalPage() {
  const { name, updated, contents, parts } = LEGAL[usePage().id];
  return (
    <>
      <article id={SECTION.TOP} className="section legal">
        <div className="wrap">
          <header>
            <h1>{name}</h1>
            <p className="legal-date">{updated}</p>
          </header>
          <nav className="legal-contents" aria-labelledby={CONTENTS_TITLE}>
            <h2 id={CONTENTS_TITLE}>{contents}</h2>
            <ol>
              {parts.map(({ id, name: part }, index) => (
                <li key={id}>
                  <button type="button" onClick={() => scrollToPart(id)}>
                    <span>{index + 1}.</span> {part}
                  </button>
                </li>
              ))}
            </ol>
          </nav>
          <div className="legal-parts">
            {parts.map(({ id, name: part, items }, index) => (
              <section key={id} id={id}>
                <h2>
                  {index + 1}. {part}
                </h2>
                {items.map((item) => (
                  <p key={item}>
                    <TextWithEmail>{item}</TextWithEmail>
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </article>
      <Contact />
    </>
  );
}

/** Our email in the text becomes a link. */
function TextWithEmail({ children }) {
  const [before, after] = children.split(PRIVACY_EMAIL);
  if (after === undefined) return children;
  return (
    <>
      {before}
      <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>
      {after}
    </>
  );
}
