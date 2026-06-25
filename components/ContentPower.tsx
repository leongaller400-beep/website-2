import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';

const ContentPower: React.FC = () => {
  const [currentPerformanceSlide, setCurrentPerformanceSlide] = useState(0);

  const highlights = [
    "FPV-Drohnen-Touren durch Resorts",
    "Cinematic Reels für Reichweite",
    "Authentisches Storytelling",
    "High-End Food- & Interior"
  ];

  const performanceImages = [
    "https://raw.githubusercontent.com/leongaller400-beep/website-bilder/11251be507e709e85840c26e6d908b54fbd95262/IMG_1336.jpeg",
    "https://raw.githubusercontent.com/leongaller400-beep/website-bilder/11251be507e709e85840c26e6d908b54fbd95262/IMG_1337.jpeg",
    "https://raw.githubusercontent.com/leongaller400-beep/website-bilder/11251be507e709e85840c26e6d908b54fbd95262/IMG_1338.png"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentPerformanceSlide((prev) => (prev + 1) % performanceImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [performanceImages.length]);

  const nextPerformanceSlide = () => {
    setCurrentPerformanceSlide((prev) => (prev + 1) % performanceImages.length);
  };

  const prevPerformanceSlide = () => {
    setCurrentPerformanceSlide((prev) => (prev - 1 + performanceImages.length) % performanceImages.length);
  };

  return (
    <section id="portfolio" className="py-12 md:py-32 bg-[#0a0a0a] overflow-hidden scroll-mt-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Spalte 1: Hebel (Textbereich) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col"
          >
            <span className="text-[#C5A059] font-bold tracking-[0.2em] text-xs md:text-sm uppercase mb-2 md:mb-4 block">Visual Storytelling</span>
            <h2 className="text-2xl md:text-5xl font-serif mb-4 md:mb-6 leading-tight">
              Einblick in <br />
              <span className="italic text-[#C5A059]">unsere Arbeit.</span>
            </h2>
            <p className="text-white/70 text-sm md:text-base mb-6 md:mb-8 font-light leading-relaxed">
              Authentisch. Dynamisch. Messbar. Wir kreieren visuellen Content, der die Seele Ihrer Unterkunft spürbar macht – und wissen exakt, wie man ihn organisch zum Fliegen bringt.
            </p>
            
            <ul className="space-y-3 mb-8">
              {highlights.map((item, i) => (
                <li key={i} className="flex items-center space-x-2 text-white/90">
                  <CheckCircle2 className="text-[#C5A059] flex-shrink-0" size={16} />
                  <span className="font-light text-xs md:text-sm">{item}</span>
                </li>
              ))}
            </ul>

            <button 
              onClick={() => window.open('https://vimeo.com/leongaller', '_blank')}
              className="w-full md:w-auto self-start group relative border border-[#C5A059] text-[#C5A059] px-8 py-3 transition-all duration-300 font-bold uppercase tracking-widest text-[10px] md:text-xs overflow-hidden hover:border-[#e2c185] hover:text-[#e2c185]"
            >
              <span className="relative z-10">Portfolio anfragen</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#C5A059]/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            </button>
          </motion.div>

          {/* Spalte 2: Beweis (Performance Karussell) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <span className="text-white text-[13px] tracking-[0.2em] uppercase font-bold mb-6">Ergebnisse</span>
            <div className="relative group w-full max-w-[280px]">
              <div className="relative aspect-[9/18] w-full max-h-[500px] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 bg-zinc-900 group-hover:scale-[1.02] transition-transform duration-500">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentPerformanceSlide}
                    src={performanceImages[currentPerformanceSlide]}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>

                {/* Navigation Arrows */}
                <button 
                  onClick={prevPerformanceSlide}
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-[#C5A059] hover:text-[#121212] transition-all opacity-0 group-hover:opacity-100"
                >
                  <ChevronLeft size={16} />
                </button>
                <button 
                  onClick={nextPerformanceSlide}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-[#C5A059] hover:text-[#121212] transition-all opacity-0 group-hover:opacity-100"
                >
                  <ChevronRight size={16} />
                </button>
              </div>

              {/* Dots */}
              <div className="flex justify-center space-x-2 mt-4">
                {performanceImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentPerformanceSlide(idx)}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                      currentPerformanceSlide === idx ? 'w-6 bg-[#C5A059]' : 'bg-white/20'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContentPower;
