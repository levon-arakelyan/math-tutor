import { PAGES } from '../config/pages.js';
import { SECTION } from '../config/site.js';
import { usePage, useTexts } from '../hooks/usePage.jsx';

/**
 * The parts of the page. Armenian pages lead to the parts of the first page, and only the contacts are everywhere.
 * English pages lead to their own parts, but the list of all exams is only on the first page, in Armenian.
 */
export function SectionLinks() {
  const { menu, links } = useTexts();
  const { id: pageId, language } = usePage();
  const [firstPage] = PAGES;
  const isOnFirstPage = (id) =>
    pageId !== firstPage.id &&
    (id === SECTION.PROGRAMS || (language === firstPage.language && id !== SECTION.CONTACT));
  return (
    <nav aria-label={menu}>
      {links.map(({ id, name }) =>
        isOnFirstPage(id) ? (
          <a key={id} href={`${firstPage.path}#${id}`} hrefLang={firstPage.language}>
            {name}
          </a>
        ) : (
          <a key={id} href={`#${id}`}>
            {name}
          </a>
        ),
      )}
    </nav>
  );
}
