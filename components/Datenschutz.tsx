import React from 'react';

const Datenschutz: React.FC = () => {
  return (
    <div className="pt-32 pb-24 min-h-[80vh] bg-[#121212]">
      <div className="container mx-auto px-6 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-serif mb-12 text-[#C5A059]">Datenschutzerklärung</h1>
        
        <div className="space-y-12 text-white/80 leading-relaxed font-sans">
          {/* Section 1: General */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-wider">Allgemeines:</h2>
            <p>Wir verarbeiten Ihre Daten ausschließlich auf Grundlage der gesetzlichen Bestimmungen (DSGVO, TKG 2003).</p>
          </section>

          {/* Section 2: Server Logfiles */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-wider">Server-Logfiles:</h2>
            <p>Beim Besuch dieser Webseite werden technisch bedingt IP-Adresse sowie Beginn und Ende der Sitzung erfasst (Berechtigtes Interesse gemäß Art 6 Abs 1 lit f DSGVO).</p>
          </section>

          {/* Section 3: Contact */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-wider">Kontakt:</h2>
            <p>
              Wenn Sie uns per E-Mail kontaktieren, speichern wir Ihre Daten zur Bearbeitung der Anfrage für sechs Monate. Eine Weitergabe ohne Einwilligung erfolgt nicht.<br />
              Kontakt-E-Mail: <a href="mailto:info@leon-galler.com" className="text-[#C5A059] hover:underline">info@leon-galler.com</a>
            </p>
          </section>

          {/* Section 4: Your Rights */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-wider">Ihre Rechte:</h2>
            <p>
              Ihnen stehen grundsätzlich die Rechte auf Auskunft, Löschung, Berichtigung, Übertragbarkeit, Widerruf und Einschränkung zu. Beschwerden können an die E-Mail <a href="mailto:info@leon-galler.com" className="text-[#C5A059] hover:underline">info@leon-galler.com</a> oder die Datenschutzbehörde gerichtet werden.
            </p>
          </section>

          {/* Section 5: Responsible Person */}
          <section className="pt-8 border-t border-white/10">
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-wider">Verantwortlicher:</h2>
            <p>
              Leon Galler<br />
              Gerlos 20<br />
              6281 Gerlos
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Datenschutz;
