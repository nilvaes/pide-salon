import { content, legalReady } from '../content/content';
import { useConsent } from '../context/ConsentContext';
import { useLanguage } from '../context/LanguageContext';

export function Footer() {
  const { lang } = useLanguage();
  const { openSettings } = useConsent();
  const { footer } = content;

  const link =
    'text-bosporus-cream/80 hover:text-bosporus-gold transition-colors focus:outline-none focus:ring-2 focus:ring-bosporus-gold rounded';

  return (
    <footer className="border-t border-bosporus-red/20 bg-bosporus-red-dark py-5 text-bosporus-cream/90 sm:py-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 sm:px-6">
        <nav aria-label="Rechtliches" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          {legalReady && (
            <>
              <a href="#/impressum" className={link}>
                {footer.impressum[lang]}
              </a>
              <a href="#/datenschutz" className={link}>
                {footer.datenschutz[lang]}
              </a>
            </>
          )}
          <button type="button" onClick={openSettings} className={link}>
            {footer.cookieSettings[lang]}
          </button>
        </nav>
        <p className="text-center text-sm text-bosporus-cream/70">{footer.legal[lang]}</p>
      </div>
    </footer>
  );
}
