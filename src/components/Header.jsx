import { SECTION } from '../config/site.js';
import { TEXTS } from '../content/texts.js';
import { Brand } from './Brand.jsx';

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Brand />
        <nav aria-label={TEXTS.menu}>
          {TEXTS.links.map(({ id, name }) => (
            <a key={id} href={`#${id}`}>
              {name}
            </a>
          ))}
        </nav>
        <a className="button is-dark" href={`#${SECTION.CONTACT}`}>
          {TEXTS.write}
        </a>
      </div>
    </header>
  );
}
