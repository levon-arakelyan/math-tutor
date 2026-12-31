import { PAGES } from '../config/pages.js';
import { SECTION, SITE_NAME } from '../config/site.js';

export function Brand() {
  return (
    <a className="brand" href={`${PAGES[0].path}#${SECTION.TOP}`}>
      <img src="/favicon.svg" alt="" width="36" height="36" />
      {SITE_NAME}
    </a>
  );
}
