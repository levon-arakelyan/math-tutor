import react from '@vitejs/plugin-react';
import { createServer, defineConfig } from 'vite';
import { HEAD_TAGS } from './src/config/seo.js';

const SERVER_ENTRY = '/src/entry-server.jsx';
/** Not the cache of `npm run dev`, which can be running at the same time */
const CACHE = 'node_modules/.vite-prerender';
const EMPTY_ROOT = '<div id="root"></div>';

/** At the end of the head: the charset must be at its start. */
const seoHead = () => ({
  name: 'seo-head',
  transformIndexHtml: () => HEAD_TAGS.map((tag) => ({ ...tag, injectTo: 'head' })),
});

/** Puts the text of the page in the built index.html, for the search engines that don't run scripts. */
const prerender = () => ({
  name: 'prerender',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    async handler(html) {
      if (!html.includes(EMPTY_ROOT)) throw new Error(`index.html has no ${EMPTY_ROOT}`);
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
        const page = render();
        return html.replace(EMPTY_ROOT, () => EMPTY_ROOT.replace('><', () => `>${page}<`));
      } finally {
        await server.close();
      }
    },
  },
});

/** The site has its own domain, so it is at the root of the address. */
export default defineConfig({ plugins: [react(), seoHead(), prerender()] });
