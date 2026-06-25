
import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Zap } from 'lucide-react';

const WhySocialMedia: React.FC = () => {
  return (
    <section className="py-20 md:py-32 bg-[#0d0d0d] border-t border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 md:mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-serif leading-tight"
          >
            Warum Social Media mit uns <br />
            <span className="text-[#C5A059] italic">den Unterschied macht</span>
          </motion.h2>
          <div className="w-20 h-1 bg-[#C5A059] mx-auto mt-6 md:mt-8 opacity-50"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
          {/* Column 1: Direct Bookings */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group"
          >
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#C5A059]/10 flex items-center justify-center mb-6 md:mb-8 border border-[#C5A059]/20 group-hover:bg-[#C5A059]/20 transition-all duration-500">
                <TrendingUp className="text-[#C5A059]" size={32} />
              </div>
              <h3 className="text-xl md:text-2xl font-serif mb-4 md:mb-6">Maximale Direktbuchungen</h3>
              <p className="text-white/60 text-sm md:text-base font-light leading-relaxed">
                Wir senken durch gezieltes emotionales Branding die Abhängigkeit von großen Buchungsportalen. Durch Storytelling, das Sehnsüchte weckt, leiten wir potenzielle Gäste direkt auf Ihre Hotel-Website. Das bedeutet: Weniger Provisionen für Dritte, mehr Marge für Sie.
              </p>
            </div>
          </motion.div>

          {/* Column 2: FPV Power */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group"
          >
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#C5A059]/10 flex items-center justify-center mb-6 md:mb-8 border border-[#C5A059]/20 group-hover:bg-[#C5A059]/20 transition-all duration-500">
                <Zap className="text-[#C5A059]" size={32} />
              </div>
              <h3 className="text-xl md:text-2xl font-serif mb-4 md:mb-6">Unsere Geheimzutat – FPV Drohnen</h3>
              <p className="text-white/60 text-sm md:text-base font-light leading-relaxed">
                Klassische Hotel-Videos werden heute oft in Sekunden weggeiswiped. Unsere FPV-Drohnen-Flüge sind der ultimative „Scroll-Stopper“. Wir fliegen durch Lobbys, über Infinity-Pools und direkt in die Suiten. Diese Perspektiven fesseln die Aufmerksamkeit und sind die Basis für virale Reels.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhySocialMedia;
