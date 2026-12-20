import { content } from '../../content/content';
import { LegalLayout, LegalSection } from './LegalLayout';

export function Impressum() {
  const l = content.legal;

  return (
    <LegalLayout title="Impressum">
      <LegalSection title="Angaben gemäß § 5 DDG">
        <p>
          {l.businessName}
          <br />
          Inhaber: {l.owner}
          <br />
          {l.street}
          <br />
          {l.city}
          <br />
          Deutschland
        </p>
      </LegalSection>

      <LegalSection title="Kontakt">
        <p>
          Telefon: <a href={`tel:${l.tel.replace(/\s/g, '')}`} className="underline">{l.tel}</a>
          <br />
          Mobil: <a href={`tel:${l.mobil.replace(/\s/g, '')}`} className="underline">{l.mobil}</a>
          <br />
          E-Mail: <a href={`mailto:${l.email}`} className="underline">{l.email}</a>
        </p>
      </LegalSection>

      {l.vatId && (
        <LegalSection title="Umsatzsteuer-ID">
          <p>
            Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:
            <br />
            {l.vatId}
          </p>
        </LegalSection>
      )}

      <LegalSection title="Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV">
        <p>
          {l.owner}
          <br />
          {l.street}, {l.city}
        </p>
      </LegalSection>

      <LegalSection title="Verbraucherstreitbeilegung">
        <p>
          Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
          Verbraucherschlichtungsstelle teilzunehmen.
        </p>
      </LegalSection>

      <LegalSection title="Haftung für Links">
        <p>
          Unsere Website enthält Links zu externen Websites Dritter (z. B. Google Maps), auf deren
          Inhalte wir keinen Einfluss haben. Für diese fremden Inhalte ist stets der jeweilige
          Anbieter oder Betreiber verantwortlich. Bei Bekanntwerden von Rechtsverletzungen werden
          wir derartige Links umgehend entfernen.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
