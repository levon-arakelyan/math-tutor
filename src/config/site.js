/**
 * While true, a ribbon says that the site isn't ready. Set it to false after the contacts, the prices
 * and the photos are real, and remove the "robots" line of index.html.
 */
export const IS_DRAFT = true;

export const SITE_NAME = 'Առաքելյաններ';
export const DOMAIN = 'arakelyantutor.am';

/** Our own site with questions, tests and lessons. Students get its password from us. */
export const PLATFORM_URL = 'https://levon-arakelyan.github.io/math-exams/';

/** PLACEHOLDER: the number and the names are not real. */
const PHONE = '+37400000000';

export const PHONE_LINK = { text: '+374 00 00 00 00', href: `tel:${PHONE}` };

/** `id` is also the key of the icon in ICONS. */
export const MESSENGERS = [
  { id: 'whatsapp', name: 'WhatsApp', href: `https://wa.me/${PHONE.slice(1)}` },
  { id: 'telegram', name: 'Telegram', href: 'https://t.me/arakelyantutor' },
  { id: 'viber', name: 'Viber', href: `viber://chat?number=${encodeURIComponent(PHONE)}` },
  { id: 'instagram', name: 'Instagram', href: 'https://instagram.com/arakelyantutor' },
];

/** The parts of the page. They are also the ends of its addresses, as in /#teachers. */
export const SECTION = {
  TOP: 'top',
  PROGRAMS: 'programs',
  TEACHERS: 'teachers',
  PLATFORM: 'platform',
  STEPS: 'steps',
  PRICES: 'prices',
  FAQ: 'faq',
  CONTACT: 'contact',
};
