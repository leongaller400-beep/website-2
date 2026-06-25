
import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Leon ist eigentlich der Cutter, den alle suchen, aber nicht finden. Und genau deshalb gebe ich auch nur ungern gutes Feedback raus, weil ich ehrlich gesagt nicht will, dass ihn mir jemand wegnimmt. 😅\n\nAber die Zusammenarbeit is einfach super. Er ist nicht so wie andere, die Zeitpläne ignorieren, die Videos kommen immer pünktlich, sauber und mit Blick fürs Detail. Auch auf Kleinigkeiten wird geachtet, und Änderungswünsche sind natürlich auch kein Problem.\n\nIch bin nach wie vor Kunde und werde es definitiv auch in Zukunft bleiben.",
    author: "Anton S.",
    position: "Inhaber Tonital Media"
  },
  {
    quote: "Leon ist ein echtes One-Man-Powerhouse. Als Top-Drohnen-Pilot liefert er millimetergenaue, spektakuläre FPV-Flüge auf Kino-Niveau. Gepaart mit seinen Fähigkeiten als exzellenter Cutter entstehen durch perfektes Pacing und kreatives Storytelling visuell fesselnde Reels im luxuriösen Look. Wer High-End-Content sucht, der aus der Masse heraussticht, ist hier genau richtig!",
    author: "Johannes K.",
    position: "Inhaber Johannes Kroell Marketing"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-[#0d0d0d]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif italic text-[#C5A059]">Stimmen aus der Hotellerie</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#121212] p-8 border border-white/5 hover:border-[#C5A059]/20 transition-all group flex flex-col justify-between"
            >
              <div>
                <Quote className="text-[#C5A059]/30 mb-6 group-hover:text-[#C5A059] transition-colors" size={40} />
                <p className="text-white/80 font-light italic mb-8 leading-relaxed whitespace-pre-line">
                  "{t.quote}"
                </p>
              </div>
              <div>
                <p className="font-bold text-white">{t.author}</p>
                <p className="text-sm text-[#C5A059]/70 uppercase tracking-tighter">{t.position}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
