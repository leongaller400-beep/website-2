
import React from 'react';
import { motion } from 'framer-motion';
import { Mountain, Globe } from 'lucide-react';

const WhyUs: React.FC = () => {
  return (
    <section id="why-us" className="py-24 relative overflow-hidden bg-[#121212]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-1/2">
            <h2 className="text-4xl md:text-5xl font-serif mb-10 leading-tight">
              Im Herzen des Zillertals zu Hause, in der Welt der Hotellerie daheim.
            </h2>
            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-[#C5A059]/10 flex items-center justify-center border border-[#C5A059]/20">
                  <Mountain className="text-[#C5A059]" size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Alpine Expertise</h4>
                  <p className="text-white/60 font-light leading-relaxed">
                    Wir kennen die Berge, wir sind hier zuhause. Wir verstehen, was Gäste suchen, wenn sie in den Alpen buchen.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-[#C5A059]/10 flex items-center justify-center border border-[#C5A059]/20">
                  <Globe className="text-[#C5A059]" size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Weltweiter Einsatz</h4>
                  <p className="text-white/60 font-light leading-relaxed">
                    Unsere Wurzeln liegen in Österreich, doch wir sind auch offen weltweit zu agieren.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="md:w-1/2 mt-12 md:mt-0 relative">
             <div className="relative z-10 bg-[#1a1a1a] p-10 border border-[#C5A059]/20">
                <blockquote className="text-2xl font-serif italic mb-6 leading-relaxed">
                  "Wir verstehen den Hotel-Alltag und liefern Ergebnisse, keine Ausreden. Ihr Erfolg ist unsere beste Referenz."
                </blockquote>
                <div className="flex items-center space-x-4">
                  <img 
                    src="https://raw.githubusercontent.com/leongaller400-beep/website-bilder/3e96e3e3d6c863e9b60eaa94bc2497b9fc60ff68/au%20(56).png" 
                    alt="Leon Galler" 
                    className="w-14 h-14 rounded-full border border-[#C5A059]/40 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <p className="font-bold text-[#C5A059]">Leon Galler</p>
                    <p className="text-xs uppercase tracking-widest text-white/50">Founder</p>
                  </div>
                </div>
             </div>
             {/* Background Decoration */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#C5A059]/5 blur-[120px] rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
