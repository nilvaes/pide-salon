import { content, legalReady } from '../content/content';
import { useConsent } from '../context/ConsentContext';
import { useLanguage } from '../context/LanguageContext';

export function CookieBanner() {
  const { lang } = useLanguage();
  const { bannerOpen, setConsent } = useConsent();
  const { consent: t } = content;

  if (!bannerOpen) return null;

  const button =
    'flex-1 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-bosporus-gold focus:ring-offset-2 focus:ring-offset-bosporus-red-dark';

  return (
    <div
      role="dialog"
      aria-labelledby="consent-title"
      aria-describedby="consent-text"
      className="fixed inset-x-0 bottom-0 z-[60] p-3 sm:bottom-4 sm:left-4 sm:right-auto sm:max-w-md sm:p-0"
    >
      <div className="rounded-lg border border-bosporus-gold/40 bg-bosporus-red-dark p-5 text-bosporus-cream shadow-2xl">
        <h2 id="consent-title" className="font-display text-lg font-bold text-bosporus-gold">
          {t.title[lang]}
        </h2>
        <p id="consent-text" className="mt-2 text-sm leading-relaxed text-bosporus-cream/90">
          {t.text[lang]}
          {legalReady && (
            <>
              {' '}
              <a href="#/datenschutz" className="font-medium text-bosporus-gold underline hover:text-white">
                {t.privacyLink[lang]}
              </a>
            </>
          )}
        </p>
        {/* Both choices are equally prominent, as required for valid consent */}
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => setConsent({ maps: false })}
            className={`${button} border border-bosporus-gold/70 text-bosporus-cream hover:bg-bosporus-red`}
          >
            {t.decline[lang]}
          </button>
          <button
            type="button"
            onClick={() => setConsent({ maps: true })}
            className={`${button} border border-bosporus-gold bg-bosporus-gold text-bosporus-red-dark hover:bg-bosporus-gold-dark`}
          >
            {t.accept[lang]}
          </button>
        </div>
      </div>
    </div>
  );
}
