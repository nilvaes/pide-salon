import type { ReactNode } from 'react';
import { content } from '../../content/content';
import { useLanguage } from '../../context/LanguageContext';

export function LegalLayout({ title, children }: { title: string; children: ReactNode }) {
  const { lang } = useLanguage();
  const { legal } = content;
  const note = legal.germanOnlyNote[lang];

  return (
    <section className="bg-bosporus-cream py-10 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <a
          href="#"
          className="text-sm font-medium text-bosporus-red hover:underline focus:outline-none focus:ring-2 focus:ring-bosporus-gold rounded"
        >
          {legal.backLink[lang]}
        </a>
        <h1 className="mt-6 font-display text-3xl font-bold text-bosporus-red-dark sm:text-4xl">{title}</h1>
        {note && (
          <p className="mt-4 rounded-md border border-bosporus-gold/40 bg-bosporus-gold/10 px-4 py-2 text-sm">
            {note}
          </p>
        )}
        <div className="legal-text mt-8 space-y-8 leading-relaxed text-bosporus-brown">{children}</div>
      </div>
    </section>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="space-y-3">
      <h2 className="font-display text-xl font-semibold text-bosporus-red-dark">{title}</h2>
      {children}
    </div>
  );
}
