
import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Users, BarChart3 } from 'lucide-react';

const steps = [
  {
    icon: <Users className="w-8 h-8 md:w-12 md:h-12 text-[#C5A059]" />,
    title: "1. Strategie & Planung",
    description: "Wir entwickeln eine maßgeschneiderte Social Media Strategie, die Ihre Markenwerte widerspiegelt."
  },
  {
    icon: <Camera className="w-8 h-8 md:w-12 md:h-12 text-[#C5A059]" />,
    title: "2. Content-Produktion",
    description: "Wir kommen persönlich vor Ort vorbei. Mit Top-Equipment und FPV-Drohnen produzieren wir Content."
  },
  {
    icon: <BarChart3 className="w-8 h-8 md:w-12 md:h-12 text-[#C5A059]" />,
    title: "3. Management & Reporting",
    description: "Vom Posting bis zum Community Management. Wir interagieren mit Ihren Gästen und liefern Reports."
  }
];

const RetainerSection: React.FC = () => {
  return (
    <section id="services" className="py-12 md:py-24 bg-[#121212]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-10 md:mb-20">
          <h2 className="text-2xl md:text-5xl font-serif mb-4">Das 'Retainer' Modell</h2>
          <div className="w-16 h-1 bg-[#C5A059] mx-auto mb-4 md:mb-6"></div>
          <p className="text-white/60 text-sm md:text-base max-w-xl mx-auto font-light">
            Social Media ist kein Sprint, sondern ein Marathon. Unsere monatliche Betreuung sorgt für Beständigkeit.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group p-6 md:p-10 bg-[#1a1a1a] border border-white/5 hover:border-[#C5A059]/30 transition-all duration-500 relative overflow-hidden"
            >
              <div className="mb-4 md:mb-8 transform group-hover:scale-110 transition-transform duration-500">
                {step.icon}
              </div>
              <h3 className="text-lg md:text-2xl font-serif mb-2 md:mb-4 text-white group-hover:text-[#C5A059] transition-colors">
                {step.title}
              </h3>
              <p className="text-white/50 text-xs md:text-base leading-relaxed font-light">
                {step.description}
              </p>
              
              <div className="absolute top-0 right-0 p-2 md:p-4 opacity-5 text-4xl md:text-8xl font-serif select-none">
                0{idx + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RetainerSection;
