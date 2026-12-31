import { useEffect, useState } from 'react';
import { DOMAIN } from '../config/site.js';
import { TEXTS } from '../content/texts.js';
import { Brand } from './Brand.jsx';

export function Footer() {
  /** Not in the built HTML: there it would be the year of the build. */
  const [year, setYear] = useState(null);
  useEffect(() => setYear(new Date().getFullYear()), []);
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
          © {year} {DOMAIN}
        </span>
      </div>
    </footer>
  );
}
