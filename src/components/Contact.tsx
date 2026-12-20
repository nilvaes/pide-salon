import { content, legalReady } from '../content/content';
import { useConsent } from '../context/ConsentContext';
import { useLanguage } from '../context/LanguageContext';
import { GoogleMap } from './GoogleMap';

export function Contact() {
  const { lang } = useLanguage();
  const { consent, setConsent } = useConsent();
  const { contact, consent: t } = content;

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-bosporus-cream pt-8 pb-16 sm:py-20"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2
          id="contact-heading"
          className="font-display text-3xl font-bold text-bosporus-red-dark sm:text-4xl"
        >
          {contact.heading[lang]}
        </h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div>
              <p className="font-medium text-bosporus-brown">
                {contact.address[lang]}
              </p>
              <p className="text-bosporus-brown/80">{contact.city[lang]}</p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Frankfurter+Str.+55+51065+K%C3%B6ln"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-bosporus-red font-medium hover:underline focus:outline-none focus:ring-2 focus:ring-bosporus-gold rounded"
              >
                {lang === 'de' ? 'In Google Maps öffnen' : 'Google Maps\'te aç'}
              </a>
            </div>
            <div className="flex flex-col gap-2">
              <a
                href={`tel:${contact.tel.replace(/\s/g, '')}`}
                className="text-bosporus-brown hover:text-bosporus-red font-medium focus:outline-none focus:ring-2 focus:ring-bosporus-gold rounded"
              >
                {contact.telLabel[lang]} {contact.tel}
              </a>
              <a
                href={`tel:${contact.mobil.replace(/\s/g, '')}`}
                className="text-bosporus-brown hover:text-bosporus-red font-medium focus:outline-none focus:ring-2 focus:ring-bosporus-gold rounded"
              >
                {contact.mobilLabel[lang]} {contact.mobil}
              </a>
            </div>
          </div>
          <div className="h-64 overflow-hidden rounded-lg border border-bosporus-red/20 bg-bosporus-red/5 lg:h-80">
            {consent?.maps ? (
              <GoogleMap title={contact.heading[lang]} />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-10 w-10 text-bosporus-red/60" fill="currentColor">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
                </svg>
                <p className="max-w-sm text-sm text-bosporus-brown/80">
                  {t.mapPlaceholder[lang]}
                  {legalReady && (
                    <>
                      {' '}
                      <a href="#/datenschutz" className="text-bosporus-red underline hover:no-underline">
                        {t.privacyLink[lang]}
                      </a>
                    </>
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => setConsent({ maps: true })}
                  className="rounded-md bg-bosporus-red px-5 py-2.5 text-sm font-semibold text-bosporus-cream hover:bg-bosporus-red-dark focus:outline-none focus:ring-2 focus:ring-bosporus-gold"
                >
                  {t.loadMap[lang]}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
