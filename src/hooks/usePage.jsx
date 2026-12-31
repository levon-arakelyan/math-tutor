import { createContext, use } from 'react';
import { LANGUAGE } from '../config/pages.js';
import { TEXTS_EN } from '../content/texts-en.js';
import { TEXTS } from '../content/texts.js';

const TEXTS_BY_LANGUAGE = { [LANGUAGE.ARMENIAN]: TEXTS, [LANGUAGE.ENGLISH]: TEXTS_EN };

const PageContext = createContext(null);

export const PageProvider = ({ page, children }) => (
  <PageContext value={page}>{children}</PageContext>
);

/** The open page: one of PAGES */
export const usePage = () => use(PageContext);

/** The texts that all pages have, in the language of the open one */
export const useTexts = () => TEXTS_BY_LANGUAGE[usePage().language];
