import { ExamPage } from './components/ExamPage.jsx';
import { Footer } from './components/Footer.jsx';
import { Header } from './components/Header.jsx';
import { HomePage } from './components/HomePage.jsx';
import { LegalPage } from './components/LegalPage.jsx';
import { LessonPage } from './components/LessonPage.jsx';
import { NotFoundPage } from './components/NotFoundPage.jsx';
import { PAGE_KIND } from './config/pages.js';
import { PageProvider, useTexts } from './hooks/usePage.jsx';
import { useReveal } from './hooks/useReveal.js';
import { useScrollToSection } from './hooks/useScrollToSection.js';

const CONTENT = {
  [PAGE_KIND.HOME]: HomePage,
  [PAGE_KIND.EXAM]: ExamPage,
  [PAGE_KIND.LESSON]: LessonPage,
  [PAGE_KIND.LEGAL]: LegalPage,
  [PAGE_KIND.NOT_FOUND]: NotFoundPage,
};

/** `page` is one of PAGES, or NOT_FOUND_PAGE. `isDrawnByScript`: it was not in the HTML. Links between pages load the other page: each has its own HTML. */
export function App({ page, isDrawnByScript = false }) {
  useReveal();
  useScrollToSection(isDrawnByScript);
  const Content = CONTENT[page.kind];
  return (
    <PageProvider page={page}>
      <SkipLink />
      <Header />
      <main id="main">
        <Content />
      </main>
      <Footer />
    </PageProvider>
  );
}

function SkipLink() {
  return (
    <a className="skip-link" href="#main">
      {useTexts().skip}
    </a>
  );
}
