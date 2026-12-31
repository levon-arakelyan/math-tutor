import { SECTION } from '../config/site.js';
import { useTexts } from '../hooks/usePage.jsx';
import { Brand } from './Brand.jsx';
import { LanguageSwitch } from './LanguageSwitch.jsx';
import { SectionLinks } from './SectionLinks.jsx';

export function Header() {
  const texts = useTexts();
  return (
    <header className="site-header">
      <div className="wrap">
        <Brand />
        <SectionLinks />
        <LanguageSwitch />
        <a className="button is-dark" href={`#${SECTION.CONTACT}`}>
          {texts.write}
        </a>
      </div>
    </header>
  );
}
