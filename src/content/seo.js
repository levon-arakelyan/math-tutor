import { LANGUAGE } from '../config/pages.js';
import { TEXTS } from './texts.js';

/** The first page. The texts for search results and shared links. Google shows about 60 letters of the title and 155 of the description. */
export const SEO_TEXTS = {
  title: 'Մաթեմատիկայի պարապմունքներ և կրկնուսույց Երևանում | MatExams',
  description:
    'Մաթեմատիկայի անհատական և խմբային պարապմունքներ՝ Երևանում և առցանց։ Պատրաստում ենք Միասնական, SAT և ACT քննություններին։ Երեք կրկնուսույց և սեփական հարթակ',
  city: 'Երևան',
  country: 'Հայաստան',
  topics: ['Մաթեմատիկա', 'Միասնական քննություն', 'SAT', 'ACT'],
};

/** What is on the picture of shared links, by the language of the page */
export const IMAGE_ALT = {
  [LANGUAGE.ARMENIAN]: 'MatExams՝ մաթեմատիկայի դասեր',
  [LANGUAGE.ENGLISH]: 'MatExams: math lessons, SAT and ACT',
};

/** The same questions as on the page: search engines require it. */
export const FAQ_ITEMS = TEXTS.faq.items;
