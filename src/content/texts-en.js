import { SECTION } from '../config/site.js';

/** The Միասնական, for those who don't know its name */
const UNIFIED_EXAM = 'Unified exam (Armenia)';

/** The texts of the English pages. They have only the parts of TEXTS that these pages show. */
export const TEXTS_EN = {
  skip: 'Skip to content',
  menu: 'Sections',
  language: 'Language',
  write: 'Book a lesson',
  links: [
    { id: SECTION.PROGRAMS, name: 'All exams' },
    { id: SECTION.TEACHERS, name: 'Tutors' },
    { id: SECTION.FAQ, name: 'Questions' },
    { id: SECTION.CONTACT, name: 'Contact' },
  ],
  exam: { topics: 'What we cover', plan: 'How we prepare' },
  teachers: { title: 'Our tutors', text: '' },
  faq: { title: 'Common questions' },
  footer: {
    about: 'One-to-one math lessons in Yerevan and online',
    exams: 'Exams',
    /** The exams that have only an Armenian page, by the ID of the page */
    armenianExams: { miasnakan: UNIFIED_EXAM },
    sections: 'Sections',
    privacy: 'Privacy policy',
    /** The rules of College Board: it must be at the bottom of each page that names the SAT. */
    trademarks:
      'SAT® is a trademark registered by the College Board, which is not affiliated with, and does not endorse, this website. ACT® is a registered trademark of ACT Education Corp., which is not affiliated with, and does not endorse, this website.',
  },
  contact: {
    title: 'Shall we start?',
    text: 'Write to us in the way that suits you. We will answer your questions and arrange the first lesson',
    messengers: 'Message us',
    form: {
      hint: 'Leave your details, and we will get back to you',
      name: 'Name',
      missingName: 'Enter your name',
      contact: 'Contact',
      phone: {
        name: 'Phone',
        label: 'Phone number',
        example: 'E.g. +374 91 23 45 67',
        missing: 'Enter your phone number',
        invalid: 'Enter the phone number in digits, for example +374 91 23 45 67',
      },
      email: {
        name: 'Email',
        label: 'Email address',
        example: 'E.g. name@example.com',
        missing: 'Enter your email address',
        invalid: 'Enter your email address, for example name@example.com',
      },
      message: 'Message',
      example: 'For example: your test date and target score',
      consent: {
        text: 'I agree that my data is used to contact me, as described in the',
        link: 'Privacy policy',
        missing: 'We need your consent to send the form',
        /** What comes to our inbox */
        sent: 'Agreed to the processing of the data',
      },
      send: 'Send',
      sending: 'Sending…',
      sent: 'Sent. We will contact you soon',
      failed: 'It could not be sent. Try again, or write to us in one of the apps',
      subject: 'New message from the site (English page)',
    },
    address: 'Nor Nork 6th Microdistrict, Yerevan',
    addressNote: 'We send the exact address after you book a lesson',
    map: 'Map: Nor Nork 6th Microdistrict, Yerevan',
    showMap: 'Show the map',
    mapNote: 'The map is from Google: when you open it, Google receives your IP address',
    openMap: 'Open in Maps',
  },
};

/** By the ID of the teacher in TEACHERS */
export const TEACHERS_EN = {
  lilit: {
    name: 'Lilit Arakelyan',
    role: 'Math teacher',
    badge: 'Certified',
    number: '20+ years',
    numberNote: 'of teaching at schools, colleges and universities; passed voluntary teacher certification',
    subjects: [UNIFIED_EXAM],
  },
  varuzhan: {
    name: 'Varuzhan Arakelyan',
    role: 'Math teacher',
    number: '15+ years',
    numberNote: 'of teaching at schools and universities',
    subjects: [UNIFIED_EXAM],
  },
  levon: {
    name: 'Levon Arakelyan',
    role: 'Tutor and software developer',
    number: '6+ years',
    numberNote: 'of experience in software development, author of our learning platform',
    subjects: ['SAT', 'ACT', UNIFIED_EXAM],
  },
};
