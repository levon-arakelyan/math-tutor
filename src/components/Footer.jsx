import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useEffect, useState } from 'react';
import { ICONS } from '../config/icons.js';
import { PAGE_KIND, PAGES, PRIVACY_PAGE } from '../config/pages.js';
import { DOMAIN, MESSENGERS } from '../config/site.js';
import { EXAMS } from '../content/exams.js';
import { LESSONS } from '../content/lessons.js';
import { usePage, useTexts } from '../hooks/usePage.jsx';
import { Brand } from './Brand.jsx';
import { SectionLinks } from './SectionLinks.jsx';

/** The other pages in the language of the open one. Search engines find them by these links. */
const getLinks = (kind, contents, language) =>
  PAGES.filter((page) => page.kind === kind && page.language === language).map(({ id, path }) => ({
    href: path,
    name: contents[id].name,
  }));

export function Footer() {
  const { footer, contact } = useTexts();
  const { language } = usePage();
  /** Not in the built HTML: there it would be the year of the build. */
  const [year, setYear] = useState(null);
  useEffect(() => setYear(new Date().getFullYear()), []);
  const lessons = getLinks(PAGE_KIND.LESSON, LESSONS, language);
  return (
    <footer className="site-footer is-dark">
      <div className="wrap">
        <div className="footer-about">
          <Brand />
          <p>{footer.about}</p>
        </div>
        <FooterLinks title={footer.exams} links={getLinks(PAGE_KIND.EXAM, EXAMS, language)} />
        {lessons.length > 0 && <FooterLinks title={footer.lessons} links={lessons} />}
        <div>
          <h2>{footer.sections}</h2>
          <SectionLinks />
        </div>
        <div>
          <h2>{contact.messengers}</h2>
          <ul>
            {MESSENGERS.map(({ id, name, href }) => (
              <li key={id}>
                <a href={href} target="_blank" rel="noreferrer">
                  <FontAwesomeIcon icon={ICONS[id]} fixedWidth /> {name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="footer-trademarks">{footer.trademarks}</p>
        <div className="footer-end">
          <span>
            © {year} {DOMAIN}
          </span>
          <a href={PRIVACY_PAGE.path} hrefLang={PRIVACY_PAGE.language}>
            {footer.privacy}
          </a>
        </div>
      </div>
    </footer>
  );
}

const FooterLinks = ({ title, links }) => (
  <nav aria-label={title}>
    <h2>{title}</h2>
    <ul>
      {links.map(({ href, name }) => (
        <li key={href}>
          <a href={href}>{name}</a>
        </li>
      ))}
    </ul>
  </nav>
);
