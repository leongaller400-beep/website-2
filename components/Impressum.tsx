import React from 'react';

const Impressum: React.FC = () => {
  return (
    <div className="pt-32 pb-24 min-h-[80vh] bg-[#121212]">
      <div className="container mx-auto px-6 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-serif mb-12 text-[#C5A059]">Impressum & Offenlegung</h1>
        
        <div className="space-y-12 text-white/80 leading-relaxed font-sans">
          {/* Section 1: Media Owner */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-wider">Medieninhaber, Herausgeber und Redaktion:</h2>
            <p>
              Leon Galler<br />
              Gerlos 20<br />
              6281 Gerlos<br />
              Österreich
            </p>
          </section>

          {/* Section 2: Contact */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-wider">Kontakt:</h2>
            <p>
              Telefon: <a href="tel:+436606753677" className="hover:text-[#C5A059] transition-colors">+43 660 6753677</a><br />
              E-Mail: <a href="mailto:info@leongaller.com" className="text-[#C5A059] hover:underline">info@leongaller.com</a>
            </p>
          </section>

          {/* Section 3: Business Data */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-wider">Unternehmensdaten:</h2>
            <div className="space-y-2">
              <p><span className="text-white font-medium">Gewerbebezeichnung:</span> Multimedia-Agentur</p>
              <p><span className="text-white font-medium">GISA-Zahl:</span> 39130853</p>
              <p><span className="text-white font-medium">Behörde gem. ECG:</span> Bezirkshauptmannschaft Schwaz</p>
              <p><span className="text-white font-medium">Mitgliedschaften:</span> Mitglied der Wirtschaftskammer Tirol (Fachgruppe Werbung und Marktkommunikation)</p>
              <p><span className="text-white font-medium">Anwendbare Rechtsvorschriften:</span> Gewerbeordnung (GewO), abrufbar unter <a href="https://www.ris.bka.gv.at" target="_blank" rel="noopener noreferrer" className="hover:text-[#C5A059] transition-colors">www.ris.bka.gv.at</a></p>
            </div>
          </section>

          {/* Section 4: VAT Note */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-wider">Umsatzsteuer-Hinweis:</h2>
            <p>Nicht umsatzsteuerpflichtig aufgrund der Kleinunternehmerregelung gemäß § 6 Abs. 1 Z 27 UStG.</p>
          </section>

          {/* Section 5: EU Dispute Resolution */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-wider">EU-Streitbeilegung:</h2>
            <p>
              Informationen zur Online-Streitbeilegung: <a href="http://ec.europa.eu/odr" target="_blank" rel="noopener noreferrer" className="hover:text-[#C5A059] transition-colors">http://ec.europa.eu/odr</a>
            </p>
          </section>

          {/* Section 6: Disclosure § 25 Mediengesetz */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-wider">Offenlegung gemäß § 25 Mediengesetz</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium text-white mb-2">Unternehmensgegenstand:</h3>
                <p>Erbringung von Multimedia-Dienstleistungen sowie Leistungen im Bereich der Marktkommunikation.</p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-white mb-2">Blattlinie:</h3>
                <p>Die Website dient der Präsentation der Leistungen von Leon Galler sowie der Förderung des Absatzes der angebotenen Dienstleistungen.</p>
              </div>
            </div>
          </section>

          {/* Section 7: Liability & Copyright */}
          <section className="pt-8 border-t border-white/10">
            <h2 className="text-2xl font-serif text-[#C5A059] mb-6">Haftungsausschluss & Urheberrecht</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-white mb-2">Haftung für Inhalte dieser Webseite:</h3>
                <p>Die Inhalte dieser Webseite werden mit größtmöglicher Sorgfalt erstellt. Ich übernehme jedoch keine Gewähr für die Richtigkeit, Vollständigkeit und Aktualität der bereitgestellten Inhalte.</p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-white mb-2">Haftung für Links:</h3>
                <p>Mein Angebot enthält Links zu externen Webseiten Dritter. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber verantwortlich.</p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-white mb-2">Urheberrechtshinweis:</h3>
                <p>Alle Inhalte dieser Webseite (Texte, Grafiken, Fotos, Videos, Layouts) unterliegen dem Urheberrecht. Eine Verwertung außerhalb der Grenzen des Urheberrechtes bedarf der schriftlichen Zustimmung des Erstellers.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Impressum;
