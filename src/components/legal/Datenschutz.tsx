import { content } from '../../content/content';
import { useConsent } from '../../context/ConsentContext';
import { LegalLayout, LegalSection } from './LegalLayout';

export function Datenschutz() {
  const l = content.legal;
  const { consent, openSettings } = useConsent();

  return (
    <LegalLayout title="Datenschutzerklärung">
      <LegalSection title="1. Verantwortlicher">
        <p>Verantwortlich für die Datenverarbeitung auf dieser Website ist:</p>
        <p>
          {l.businessName}
          <br />
          Inhaber: {l.owner}
          <br />
          {l.street}, {l.city}
          <br />
          Telefon: {l.tel}
          <br />
          E-Mail: {l.email}
        </p>
      </LegalSection>

      <LegalSection title="2. Allgemeines">
        <p>
          Der Schutz Ihrer persönlichen Daten ist uns wichtig. Wir verarbeiten personenbezogene
          Daten nur, soweit dies zur Bereitstellung dieser Website erforderlich ist oder Sie
          eingewilligt haben. Rechtsgrundlagen sind insbesondere Art. 6 Abs. 1 lit. a DSGVO
          (Einwilligung), Art. 6 Abs. 1 lit. b DSGVO (Vertrag/Vertragsanbahnung) und Art. 6 Abs. 1
          lit. f DSGVO (berechtigtes Interesse). Diese Website verwendet kein Tracking, keine
          Analyse-Tools und keine Werbung.
        </p>
      </LegalSection>

      <LegalSection title="3. Hosting und Content Delivery Network (Cloudflare)">
        <p>
          Diese Website wird über Cloudflare bereitgestellt. Anbieter ist die Cloudflare, Inc.,
          101 Townsend St., San Francisco, CA 94107, USA. Beim Aufruf der Website verarbeitet
          Cloudflare technisch notwendige Daten, insbesondere Ihre IP-Adresse, um die Seite
          auszuliefern und vor Angriffen zu schützen.
        </p>
        <p>
          Die Nutzung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes
          Interesse liegt in einer sicheren, schnellen und zuverlässigen Bereitstellung der
          Website. Cloudflare ist unter dem EU-US Data Privacy Framework zertifiziert, das einen
          angemessenen Datenschutz bei Übermittlungen in die USA sicherstellt. Weitere
          Informationen:{' '}
          <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer" className="underline">
            cloudflare.com/privacypolicy
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="4. Server-Logfiles">
        <p>
          Beim Besuch der Website werden automatisch Informationen erfasst, die Ihr Browser
          übermittelt: IP-Adresse, Datum und Uhrzeit des Zugriffs, aufgerufene Seite,
          Referrer-URL, Browsertyp und Betriebssystem. Diese Daten sind technisch erforderlich, um
          die Website anzuzeigen und die Sicherheit zu gewährleisten (Art. 6 Abs. 1 lit. f DSGVO).
          Sie werden nicht mit anderen Datenquellen zusammengeführt und nach kurzer Zeit gelöscht.
        </p>
      </LegalSection>

      <LegalSection title="5. Speicherung Ihrer Datenschutz-Einstellungen">
        <p>
          Ihre Entscheidung im Datenschutz-Banner wird im lokalen Speicher Ihres Browsers
          (localStorage) abgelegt, damit wir Sie nicht bei jedem Besuch erneut fragen müssen.
          Diese Information wird nicht an uns oder Dritte übertragen. Die Speicherung ist
          unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG, Art. 6 Abs. 1 lit. f DSGVO). Sie können
          sie jederzeit löschen, indem Sie die Website-Daten in Ihrem Browser entfernen.
        </p>
      </LegalSection>

      <LegalSection title="6. Google Maps">
        <p>
          Auf unserer Kontaktseite können wir eine Karte von Google Maps einbinden. Anbieter ist
          die Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Die Karte wird{' '}
          <strong>erst geladen, nachdem Sie eingewilligt haben</strong>. Vorher wird keine
          Verbindung zu Google hergestellt.
        </p>
        <p>
          Nach Ihrer Einwilligung werden u. a. Ihre IP-Adresse und Informationen über Ihre Nutzung
          der Karte an Google übertragen, und Google kann Cookies oder ähnliche Technologien
          einsetzen. Dabei kann es zu einer Übermittlung an Server der Google LLC in den USA
          kommen. Google ist unter dem EU-US Data Privacy Framework zertifiziert.
        </p>
        <p>
          Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG).
          Sie können die Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen, z. B. über
          den Link „Cookie-Einstellungen“ am Ende jeder Seite.
        </p>
        <p>
          Aktueller Status:{' '}
          <strong>{consent?.maps ? 'Google Maps erlaubt' : 'Google Maps nicht erlaubt'}</strong>{' '}
          <button type="button" onClick={openSettings} className="ml-1 text-bosporus-red underline hover:no-underline">
            Einstellungen ändern
          </button>
        </p>
        <p>
          Weitere Informationen:{' '}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="underline">
            policies.google.com/privacy
          </a>
          .
        </p>
        <p>
          Der Link „In Google Maps öffnen“ führt Sie auf die Website von Google. Erst wenn Sie ihn
          anklicken, werden Daten an Google übertragen.
        </p>
      </LegalSection>

      <LegalSection title="7. Schriftarten">
        <p>
          Die auf dieser Website verwendeten Schriftarten sind lokal auf unserem Server
          gespeichert. Beim Aufruf der Seite wird keine Verbindung zu Servern von Google oder
          anderen Anbietern von Schriftarten hergestellt.
        </p>
      </LegalSection>

      <LegalSection title="8. Kontaktaufnahme per Telefon oder E-Mail">
        <p>
          Wenn Sie uns per Telefon oder E-Mail kontaktieren, verarbeiten wir Ihre Angaben (z. B.
          Name, Telefonnummer, E-Mail-Adresse, Inhalt der Anfrage) zur Bearbeitung Ihres Anliegens,
          etwa einer Bestellung oder Catering-Anfrage (Art. 6 Abs. 1 lit. b bzw. f DSGVO). Die
          Daten werden gelöscht, sobald sie nicht mehr erforderlich sind und keine gesetzlichen
          Aufbewahrungspflichten entgegenstehen.
        </p>
      </LegalSection>

      <LegalSection title="9. Ihre Rechte">
        <p>Sie haben im Rahmen der gesetzlichen Bestimmungen jederzeit das Recht auf:</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO)</li>
          <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
          <li>Löschung (Art. 17 DSGVO)</li>
          <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
          <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
          <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
          <li>Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)</li>
        </ul>
        <p>
          Außerdem haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren
          (Art. 77 DSGVO). Für uns zuständig ist: Landesbeauftragte für Datenschutz und
          Informationsfreiheit Nordrhein-Westfalen, Kavalleriestraße 2–4, 40213 Düsseldorf,{' '}
          <a href="https://www.ldi.nrw.de" target="_blank" rel="noopener noreferrer" className="underline">
            www.ldi.nrw.de
          </a>
          .
        </p>
      </LegalSection>

      <p className="text-sm text-bosporus-brown/70">Stand: {l.lastUpdated}</p>
    </LegalLayout>
  );
}
