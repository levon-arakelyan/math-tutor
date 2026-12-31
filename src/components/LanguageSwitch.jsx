import { getPage, LANGUAGE_NAMES } from '../config/pages.js';
import { usePage, useTexts } from '../hooks/usePage.jsx';

/** Links to the open page in each of its languages. Pages with one language have none. */
export function LanguageSwitch() {
  const { language: label } = useTexts();
  const page = usePage();
  if (!page.translation) return null;
  const { path, language } = getPage(page.translation);
  const paths = { [page.language]: page.path, [language]: path };
  return (
    <div className="language-switch" role="group" aria-label={label}>
      {Object.entries(LANGUAGE_NAMES).map(([id, { name, short }]) => (
        <a
          key={id}
          href={paths[id]}
          hrefLang={id}
          lang={id}
          title={name}
          aria-label={name}
          aria-current={id === page.language ? 'page' : undefined}
        >
          {short}
        </a>
      ))}
    </div>
  );
}
