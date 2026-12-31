import { FAQ_ITEMS, SEO_TEXTS } from '../content/seo.js';
import { TEACHERS } from '../content/teachers.js';
import { DOMAIN, FACEBOOK_URL, SITE_NAME } from './site.js';

/** What search engines and social networks read. vite.config.js puts it in the head of the page. */
const SITE_URL = `https://${DOMAIN}/`;
const LANGUAGE = 'hy';
const LOCALE = 'hy_AM';
const COUNTRY = 'AM';
const THEME_COLOR = '#cfdffb';
const LOGO = 'favicon.svg';
/** The picture of shared links. It is in public/. */
const IMAGE = { PATH: 'og.png', TYPE: 'image/png', WIDTH: 1200, HEIGHT: 630 };

const getUrl = (path) => new URL(path, SITE_URL).href;
const ID = { SITE: getUrl('#website'), SCHOOL: getUrl('#organization'), FAQ: getUrl('#faq-page') };

/** https://schema.org. There is no phone and no exact address here on purpose: they would become public. */
const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': ID.SITE,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: LANGUAGE,
      publisher: { '@id': ID.SCHOOL },
    },
    {
      '@type': 'EducationalOrganization',
      '@id': ID.SCHOOL,
      url: SITE_URL,
      name: SITE_NAME,
      description: SEO_TEXTS.description,
      logo: getUrl(LOGO),
      image: getUrl(IMAGE.PATH),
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
    {
      '@type': 'FAQPage',
      '@id': ID.FAQ,
      url: SITE_URL,
      inLanguage: LANGUAGE,
      isPartOf: { '@id': ID.SITE },
      mainEntity: FAQ_ITEMS.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
};

const getMeta = (key, values) =>
  Object.entries(values).map(([name, content]) => ({
    tag: 'meta',
    attrs: { [key]: name, content: String(content) },
  }));

/** In the format of Vite's transformIndexHtml */
export const HEAD_TAGS = [
  { tag: 'title', children: SEO_TEXTS.title },
  { tag: 'link', attrs: { rel: 'canonical', href: SITE_URL } },
  ...getMeta('name', {
    description: SEO_TEXTS.description,
    'theme-color': THEME_COLOR,
    'twitter:card': 'summary_large_image',
  }),
  ...getMeta('property', {
    'og:type': 'website',
    'og:site_name': SITE_NAME,
    'og:locale': LOCALE,
    'og:url': SITE_URL,
    'og:title': SEO_TEXTS.title,
    'og:description': SEO_TEXTS.description,
    'og:image': getUrl(IMAGE.PATH),
    'og:image:type': IMAGE.TYPE,
    'og:image:width': IMAGE.WIDTH,
    'og:image:height': IMAGE.HEIGHT,
    'og:image:alt': SEO_TEXTS.imageAlt,
  }),
  {
    tag: 'script',
    attrs: { type: 'application/ld+json' },
    /** Without `<`, no text can close the script. */
    children: JSON.stringify(STRUCTURED_DATA).replaceAll('<', '\\u003c'),
  },
];
