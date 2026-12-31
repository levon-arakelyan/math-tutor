import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import react from '@vitejs/plugin-react';
import { createServer, defineConfig } from 'vite';
import { findPage, getPageFile, NOT_FOUND_PAGE, PAGES } from './src/config/pages.js';
import { getHeadTags, SITEMAP } from './src/config/seo.js';

const SERVER_ENTRY = '/src/entry-server.jsx';
/** Not the cache of `npm run dev`, which can be running at the same time */
const CACHE = 'node_modules/.vite-prerender';
/** The places in index.html that are different on each page */
const PLACE = { LANGUAGE: '<html>', HEAD: '<!-- head -->', ROOT: '<div id="root"></div>' };
const SITEMAP_FILE = 'sitemap.xml';

const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

const writeTag = ({ tag, attrs = {}, children }) => {
  const opening = [tag, ...Object.entries(attrs).map(([name, value]) => `${name}="${escape(value)}"`)];
  if (children === undefined) return `<${opening.join(' ')} />`;
  // The script is JSON, which must stay as it is.
  return `<${opening.join(' ')}>${tag === 'script' ? children : escape(children)}</${tag}>`;
};

function fill(html, values) {
  return Object.entries(values).reduce((text, [place, value]) => {
    if (!text.includes(place)) throw new Error(`index.html has no ${place}`);
    return text.replace(place, () => value);
  }, html);
}

const getPlaces = (page) => ({
  [PLACE.LANGUAGE]: `<html lang="${page.language}">`,
  [PLACE.HEAD]: getHeadTags(page).map(writeTag).join('\n    '),
});

/** In development the HTML has only the head of the page, and the script draws the rest. */
const developPages = () => ({
  name: 'develop-pages',
  apply: 'serve',
  transformIndexHtml: (html, { originalUrl = '/' }) =>
    fill(html, getPlaces(findPage(originalUrl.split(/[?#]/)[0]))),
});

/** Makes an HTML file with the text of each page, for the search engines that don't run scripts. */
const buildPages = () => ({
  name: 'build-pages',
  apply: 'build',
  async writeBundle({ dir }) {
    const template = await readFile(join(dir, getPageFile(PAGES[0])), 'utf8');
    const server = await createServer({
      configFile: false,
      cacheDir: CACHE,
      plugins: [react()],
      appType: 'custom',
      server: { middlewareMode: true, ws: false, watch: null },
      optimizeDeps: { noDiscovery: true },
    });
    try {
      const { render } = await server.ssrLoadModule(SERVER_ENTRY);
      for (const page of [...PAGES, NOT_FOUND_PAGE]) {
        const root = PLACE.ROOT.replace('><', () => `>${render(page)}<`);
        const file = join(dir, getPageFile(page));
        await mkdir(dirname(file), { recursive: true });
        await writeFile(file, fill(template, { ...getPlaces(page), [PLACE.ROOT]: root }));
      }
    } finally {
      await server.close();
    }
    await writeFile(join(dir, SITEMAP_FILE), SITEMAP);
  },
});

/** The site has its own domain, so it is at the root of the address. */
export default defineConfig({ plugins: [react(), developPages(), buildPages()] });
