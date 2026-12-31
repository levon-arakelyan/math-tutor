import { EXAMS } from '../content/exams.js';
import { LEGAL } from '../content/legal.js';
import { LESSONS } from '../content/lessons.js';
import { FAQ_ITEMS, IMAGE_ALT, SEO_TEXTS } from '../content/seo.js';
import { TEACHERS } from '../content/teachers.js';
import { TEXTS } from '../content/texts.js';
import { getPage, getPageUrl, LANGUAGE, PAGE_KIND, PAGES } from './pages.js';
import { FACEBOOK_URL, SITE_NAME, SITE_URL } from './site.js';

/** What search engines and social networks read. vite.config.js puts it in the head of each page. */
const LOCALE = { [LANGUAGE.ARMENIAN]: 'hy_AM', [LANGUAGE.ENGLISH]: 'en_US' };
const COUNTRY = 'AM';
const THEME_COLOR = '#cfdffb';
const LOGO = 'favicon.svg';
/** The pictures of shared links. They are in public/. */
const IMAGE = {
  PATH: { [LANGUAGE.ARMENIAN]: 'og.png', [LANGUAGE.ENGLISH]: 'og-en.png' },
  TYPE: 'image/png',
  WIDTH: 1200,
  HEIGHT: 630,
};

const getUrl = (path) => new URL(path, SITE_URL).href;
const ID = { SITE: getUrl('#website'), SCHOOL: getUrl('#organization') };

/** { title, description, name, faq } of a page */
const getContent = ({ id, kind }) =>
  ({
    [PAGE_KIND.HOME]: { ...SEO_TEXTS, name: SITE_NAME, faq: FAQ_ITEMS },
    [PAGE_KIND.EXAM]: EXAMS[id],
    [PAGE_KIND.LESSON]: LESSONS[id],
    [PAGE_KIND.LEGAL]: LEGAL[id],
  })[kind];

/** There is no phone and no exact address here on purpose: they would become public. */
const SITE_DATA = [
  {
    '@type': 'WebSite',
    '@id': ID.SITE,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: LANGUAGE.ARMENIAN,
    publisher: { '@id': ID.SCHOOL },
  },
  {
    '@type': 'EducationalOrganization',
    '@id': ID.SCHOOL,
    url: SITE_URL,
    name: SITE_NAME,
    description: SEO_TEXTS.description,
    logo: getUrl(LOGO),
    image: getUrl(IMAGE.PATH[LANGUAGE.ARMENIAN]),
    sameAs: [FACEBOOK_URL],
    address: { '@type': 'PostalAddress', addressLocality: SEO_TEXTS.city, addressCountry: COUNTRY },
    areaServed: { '@type': 'Country', name: SEO_TEXTS.country },
    knowsAbout: SEO_TEXTS.topics,
    employee: TEACHERS.map(({ name, role, subjects }) => ({
      '@type': 'Person',
      name,
      jobTitle: role,
      knowsAbout: subjects,
    })),
  },
];

const getFaqData = (page, items) => ({
  '@type': 'FAQPage',
  '@id': `${getPageUrl(page)}#faq-page`,
  url: getPageUrl(page),
  inLanguage: page.language,
  isPartOf: { '@id': ID.SITE },
  mainEntity: items.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});

const getLessonData = (page, { name, description }) => ({
  '@type': 'LearningResource',
  '@id': `${getPageUrl(page)}#lesson`,
  url: getPageUrl(page),
  name,
  description,
  inLanguage: page.language,
  isAccessibleForFree: true,
  provider: { '@id': ID.SCHOOL },
  isPartOf: { '@id': ID.SITE },
});

const getPathData = (page, name) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: SITE_NAME, item: SITE_URL },
    { '@type': 'ListItem', position: 2, name, item: getPageUrl(page) },
  ],
});

/** https://schema.org */
function getStructuredData(page) {
  const content = getContent(page);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...SITE_DATA,
      ...(content.faq ? [getFaqData(page, content.faq)] : []),
      ...(page.kind === PAGE_KIND.LESSON ? [getLessonData(page, content)] : []),
      ...(page.kind === PAGE_KIND.HOME ? [] : [getPathData(page, content.name)]),
    ],
  };
}

const getMeta = (key, values) =>
  Object.entries(values).map(([name, content]) => ({
    tag: 'meta',
    attrs: { [key]: name, content: String(content) },
  }));

/** The same page in all its languages, itself too: search engines show each person the right one. */
const getLanguageLinks = (page) =>
  page.translation
    ? [page, getPage(page.translation)].map((other) => ({
        tag: 'link',
        attrs: { rel: 'alternate', hreflang: other.language, href: getPageUrl(other) },
      }))
    : [];

/** Search engines must not show this page. */
const getNotFoundTags = () => [
  { tag: 'title', children: TEXTS.notFound.title },
  ...getMeta('name', { robots: 'noindex', 'theme-color': THEME_COLOR }),
];

/** In the format of Vite's transformIndexHtml */
export function getHeadTags(page) {
  if (page.kind === PAGE_KIND.NOT_FOUND) return getNotFoundTags();
  const { title, description } = getContent(page);
  return [
    { tag: 'title', children: title },
    { tag: 'link', attrs: { rel: 'canonical', href: getPageUrl(page) } },
    ...getLanguageLinks(page),
    ...getMeta('name', {
      description,
      'theme-color': THEME_COLOR,
      'twitter:card': 'summary_large_image',
    }),
    ...getMeta('property', {
      'og:type': 'website',
      'og:site_name': SITE_NAME,
      'og:locale': LOCALE[page.language],
      'og:url': getPageUrl(page),
      'og:title': title,
      'og:description': description,
      'og:image': getUrl(IMAGE.PATH[page.language]),
      'og:image:type': IMAGE.TYPE,
      'og:image:width': IMAGE.WIDTH,
      'og:image:height': IMAGE.HEIGHT,
      'og:image:alt': IMAGE_ALT[page.language],
    }),
    {
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      /** Without `<`, no text can close the script. */
      children: JSON.stringify(getStructuredData(page)).replaceAll('<', '\\u003c'),
    },
  ];
}

/** All pages, for the search engines */
export const SITEMAP = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map((page) => `  <url>\n    <loc>${getPageUrl(page)}</loc>\n  </url>`).join('\n')}
</urlset>
`;
