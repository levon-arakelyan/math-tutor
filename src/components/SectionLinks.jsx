import { PAGES } from '../config/pages.js';
import { SECTION } from '../config/site.js';
import { usePage, useTexts } from '../hooks/usePage.jsx';

/** The parts of the page. Armenian pages lead to the parts of the first page, and only the contacts are everywhere. */
export function SectionLinks() {
  const { menu, links } = useTexts();
  const { id: pageId, language } = usePage();
  const hasOwnParts = PAGES[0].id === pageId || PAGES[0].language !== language;
  const getStart = (id) => (hasOwnParts || id === SECTION.CONTACT ? '' : PAGES[0].path);
  return (
    <nav aria-label={menu}>
      {links.map(({ id, name }) => (
        <a key={id} href={`${getStart(id)}#${id}`}>
          {name}
        </a>
      ))}
    </nav>
  );
}
