export const SITE_NAME = 'MatExams';
export const DOMAIN = 'matexams.com';

/** Our own site with questions, tests and lessons. Students get its password from us. */
export const PLATFORM_URL = 'https://levon-arakelyan.github.io/math-exams/';

/** The number is only in the links of WhatsApp, Telegram and Viber. */
const PHONE = '+37498253649';

/**
 * The form in the contacts. Web3Forms sends its messages to our email. Get the key at https://web3forms.com:
 * it is public, so it can be here. While it is empty, the form shows an error. The time is in milliseconds.
 */
export const FORM = {
  URL: 'https://api.web3forms.com/submit',
  ACCESS_KEY: '48a5d65c-072c-4864-aefd-bbadfcf71567',
  TIMEOUT: 15000,
  MAX_EMAIL: 254,
  MAX_PHONE: 30,
  /** From 8 to 15 digits, with spaces, hyphens and brackets between them */
  PHONE_PATTERN: String.raw`\s*\+?([ \(\)\-]*[0-9]){8,15}\s*`,
  MAX_MESSAGE: 2000,
  ROWS: 3,
};

export const FACEBOOK_URL = 'https://www.facebook.com/people/MatExams/61598409924935';

/** `id` is also the key of the icon in ICONS. */
export const MESSENGERS = [
  { id: 'whatsapp', name: 'WhatsApp', href: `https://wa.me/${PHONE.slice(1)}` },
  { id: 'telegram', name: 'Telegram', href: `https://t.me/${PHONE}` },
  { id: 'viber', name: 'Viber', href: `viber://chat?number=${encodeURIComponent(PHONE)}` },
  { id: 'facebook', name: 'Facebook', href: FACEBOOK_URL },
];

/**
 * The place of the lessons on Google Maps. It is a home, so only the microdistrict is on the page: don't put the
 * exact address here.
 */
const MAP = { PLACE: 'Nor Nork 6th Microdistrict, Yerevan', ZOOM: 15, LANGUAGE: 'hy' };

export const MAP_EMBED_URL = `https://www.google.com/maps?${new URLSearchParams({
  q: MAP.PLACE,
  z: MAP.ZOOM,
  hl: MAP.LANGUAGE,
  output: 'embed',
})}`;

export const MAP_URL =
  'https://www.google.com/maps/place/Nor+Nork+6th+Microdistrict,+Yerevan/@40.1900449,44.558444,16z/data=!4m6!3m5!1s0x406abcb557e651ef:0x9c38153623be7530!8m2!3d40.1885321!4d44.5616212!16s%2Fg%2F1td5dlz3';

/** The parts of the page. They are also the ends of its addresses, as in /#teachers. */
export const SECTION = {
  TOP: 'top',
  PROGRAMS: 'programs',
  TEACHERS: 'teachers',
  PLATFORM: 'platform',
  STEPS: 'steps',
  FORMATS: 'formats',
  FAQ: 'faq',
  CONTACT: 'contact',
};
