export const SITE_NAME = 'MatExams';
export const DOMAIN = 'matexams.com';
export const SITE_URL = `https://${DOMAIN}/`;

/** The numbers are only in the links. Viber has its own. */
const PHONE = '+37498253649';
const VIBER_PHONE = '+37494253649';

/**
 * The form in the contacts. Web3Forms sends its messages to our email. Get the key at https://web3forms.com:
 * it is public, so it can be here. While it is empty, the form shows an error. The time is in milliseconds.
 */
export const FORM = {
  URL: 'https://api.web3forms.com/submit',
  ACCESS_KEY: '48a5d65c-072c-4864-aefd-bbadfcf71567',
  TIMEOUT: 15000,
  MAX_NAME: 100,
  /** Not only spaces */
  NAME_PATTERN: String.raw`.*\S.*`,
  MAX_EMAIL: 254,
  MAX_PHONE: 30,
  /** From 8 to 15 digits, with spaces, hyphens and brackets between them */
  PHONE_PATTERN: String.raw`\s*\+?([ \(\)\-]*[0-9]){8,15}\s*`,
  /** What can't be typed in the phone field */
  NOT_IN_PHONE: /[^\d+() \-]/g,
  MAX_MESSAGE: 2000,
  ROWS: 3,
};

/** How we can answer: people choose one of them in the form. The first one is chosen at the start. `id` is also the key of its texts and of its icon. */
export const CONTACT_TYPES = [
  {
    id: 'phone',
    type: 'tel',
    pattern: FORM.PHONE_PATTERN,
    maxLength: FORM.MAX_PHONE,
    forbidden: FORM.NOT_IN_PHONE,
  },
  { id: 'email', type: 'email', maxLength: FORM.MAX_EMAIL },
];

/** For the questions about personal data. It is public: it is in the privacy policy. */
export const PRIVACY_EMAIL = 'yourmatexams@gmail.com';

export const FACEBOOK_URL = 'https://www.facebook.com/people/MatExams/61598409924935';

/** `id` is also the key of the icon in ICONS. */
export const MESSENGERS = [
  { id: 'whatsapp', name: 'WhatsApp', href: `https://wa.me/${PHONE.slice(1)}` },
  { id: 'telegram', name: 'Telegram', href: `https://t.me/${PHONE}` },
  { id: 'viber', name: 'Viber', href: `viber://chat?number=${encodeURIComponent(VIBER_PHONE)}` },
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
  /** The exam in numbers. Only the pages of the exams have it. */
  FACTS: 'facts',
  CONTACT: 'contact',
};
