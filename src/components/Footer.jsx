import { DOMAIN } from '../config/site.js';
import { TEXTS } from '../content/texts.js';
import { Brand } from './Brand.jsx';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <Brand />
        <nav aria-label={TEXTS.menu}>
          {TEXTS.links.map(({ id, name }) => (
            <a key={id} href={`#${id}`}>
              {name}
            </a>
          ))}
        </nav>
        <span>
          © {new Date().getFullYear()} {DOMAIN}
        </span>
      </div>
    </footer>
  );
}
