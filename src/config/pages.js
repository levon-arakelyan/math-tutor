import { SITE_URL } from './site.js';

export const LANGUAGE = { ARMENIAN: 'hy', ENGLISH: 'en' };
/** In the switch, in this order */
export const LANGUAGE_NAMES = {
  [LANGUAGE.ARMENIAN]: { name: 'Հայերեն', short: 'Հայ' },
  [LANGUAGE.ENGLISH]: { name: 'English', short: 'Eng' },
};

/** What a page is. Each kind has its own component in App.jsx. */
export const PAGE_KIND = { HOME: 'home', EXAM: 'exam', LESSON: 'lesson', LEGAL: 'legal', NOT_FOUND: 'not-found' };

/**
 * All pages of the site. The texts of an exam page are in content/exams.js, and those of a lesson in
 * content/lessons.js, and those of a legal page in content/legal.js, all under its `id`. `translation` is the ID of the same page in the other language.
 * The addresses are in search results and in links of other sites, so they should not change.
 */
export const PAGES = [
  { id: 'home', kind: PAGE_KIND.HOME, path: '/', language: LANGUAGE.ARMENIAN },
  { id: 'miasnakan', kind: PAGE_KIND.EXAM, path: '/miasnakan/', language: LANGUAGE.ARMENIAN },
  {
    id: 'sat',
    kind: PAGE_KIND.EXAM,
    path: '/sat/',
    language: LANGUAGE.ARMENIAN,
    translation: 'sat-en',
  },
  {
    id: 'act',
    kind: PAGE_KIND.EXAM,
    path: '/act/',
    language: LANGUAGE.ARMENIAN,
    translation: 'act-en',
  },
  {
    id: 'sat-en',
    kind: PAGE_KIND.EXAM,
    path: '/en/sat/',
    language: LANGUAGE.ENGLISH,
    translation: 'sat',
  },
  {
    id: 'act-en',
    kind: PAGE_KIND.EXAM,
    path: '/en/act/',
    language: LANGUAGE.ENGLISH,
    translation: 'act',
  },
  {
    id: 'quadratic-equations',
    kind: PAGE_KIND.LESSON,
    path: '/daser/qarakusayin-havasarumner/',
    language: LANGUAGE.ARMENIAN,
  },
  {
    id: 'coordinates-vectors',
    kind: PAGE_KIND.LESSON,
    path: '/daser/koordinatner-ev-vektorner/',
    language: LANGUAGE.ARMENIAN,
  },
  {
    id: 'arithmetic-progression',
    kind: PAGE_KIND.LESSON,
    path: '/daser/tvabanakan-progresia/',
    language: LANGUAGE.ARMENIAN,
  },
  {
    id: 'privacy',
    kind: PAGE_KIND.LEGAL,
    path: '/privacy/',
    language: LANGUAGE.ARMENIAN,
  },
];

/** GitHub Pages shows this file for all addresses that don't exist. It is not in PAGES, so nothing leads to it. */
export const NOT_FOUND_PAGE = {
  id: 'not-found',
  kind: PAGE_KIND.NOT_FOUND,
  file: '404.html',
  language: LANGUAGE.ARMENIAN,
};

const INDEX_FILE = 'index.html';

export const getPage = (id) => PAGES.find((page) => page.id === id);

/** It is only in Armenian, and the English pages lead to it too. */
export const PRIVACY_PAGE = getPage('privacy');

/** By the address in the browser. */
export function findPage(pathname) {
  const path = pathname.replace(INDEX_FILE, '');
  return PAGES.find((page) => page.path === (path.endsWith('/') ? path : `${path}/`)) ?? NOT_FOUND_PAGE;
}

export const getPageUrl = ({ path }) => new URL(path, SITE_URL).href;

/** Where the built page is, in dist/ */
export const getPageFile = ({ path, file }) => file ?? `${path.slice(1)}${INDEX_FILE}`;
