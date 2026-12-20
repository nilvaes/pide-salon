import { useEffect, useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { ConsentProvider } from './context/ConsentContext';
import { Header } from './components/Header';
import { MarqueeBanner } from './components/MarqueeBanner';
import { Hero } from './components/Hero';
import { Menu } from './components/Menu';
import { Catering } from './components/Catering';
import { OpeningHours } from './components/OpeningHours';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';
import { Impressum } from './components/legal/Impressum';
import { Datenschutz } from './components/legal/Datenschutz';
import { legalReady } from './content/content';

type Page = 'home' | 'impressum' | 'datenschutz';

const DEFAULT_TITLE = document.title;
const PAGE_TITLES: Record<Exclude<Page, 'home'>, string> = {
  impressum: 'Impressum | BOSPORUS Lahmacun & Pide Salonu',
  datenschutz: 'Datenschutzerklärung | BOSPORUS Lahmacun & Pide Salonu',
};

/** Legal pages use hash routes (#/impressum) so they work on any static host. */
function pageFromHash(hash: string): Page {
  if (!legalReady) return 'home';
  if (hash === '#/impressum') return 'impressum';
  if (hash === '#/datenschutz') return 'datenschutz';
  return 'home';
}

function App() {
  const [page, setPage] = useState<Page>(() => pageFromHash(window.location.hash));

  useEffect(() => {
    const onHashChange = () => {
      const next = pageFromHash(window.location.hash);
      setPage(next);
      if (next !== 'home') window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = page === 'home' ? DEFAULT_TITLE : PAGE_TITLES[page];
    // Coming back from a legal page via a section link (e.g. #menu): scroll to that section
    if (page === 'home' && window.location.hash.length > 1) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    }
  }, [page]);

  return (
    <LanguageProvider>
      <ConsentProvider>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            {page === 'impressum' && <Impressum />}
            {page === 'datenschutz' && <Datenschutz />}
            {page === 'home' && (
              <>
                <Hero />
                <MarqueeBanner />
                <Menu />
                <Catering />
                <OpeningHours />
                <Contact />
              </>
            )}
          </main>
          <Footer />
          <CookieBanner />
        </div>
      </ConsentProvider>
    </LanguageProvider>
  );
}

export default App;
