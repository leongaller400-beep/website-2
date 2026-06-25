
import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

interface HeroProps {
  onContactClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onContactClick }) => {
  const scrollToPortfolio = () => {
    const element = document.getElementById('portfolio');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Cinematic Vimeo Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Dark Overlay for Readability */}
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        
        {/* Vimeo Embed Wrapper */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[56.25vw] min-h-[100vh] min-w-[177.77vh]">
          <iframe
            src="https://player.vimeo.com/video/1163671310?background=1&autoplay=1&loop=1&muted=1&autopause=0&transparent=1"
            className="w-full h-full border-none"
            allow="autoplay; fullscreen; picture-in-picture"
            title="Leon Galler Media Showreel"
          ></iframe>
        </div>

        {/* Cinematic Scanline Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,18,18,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] pointer-events-none opacity-20 z-11"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block px-4 py-1 border border-[#C5A059]/40 text-[#C5A059] text-[10px] md:text-xs tracking-[0.3em] uppercase mb-6 md:mb-8 bg-black/40 backdrop-blur-sm">
            Social Media Agentur für Hotels/Appartments
          </span>
          <h1 className="text-4xl md:text-8xl font-serif mb-6 leading-tight drop-shadow-[0_8px_30px_rgba(0,0,0,0.9)]">
            Perspektiven, die fesseln. <br />
            <span className="italic text-[#C5A059]">Content,</span> der bleibt.
          </h1>
          <p className="max-w-2xl mx-auto text-base md:text-xl text-white/90 font-sans font-light leading-relaxed mb-10 md:mb-12 drop-shadow-[0_4px_12px_rgba(0,0,0,1)]">
            Wir übernehmen Ihr Social Media Management komplett - von der Strategie, zu Interviews bis FPV-Drohnen-Flüge. Steigere dein Engagement und erreiche die richtigen Menschen.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center space-y-6 md:space-y-0 md:space-x-8">
            <button 
              onClick={onContactClick}
              className="w-full md:w-auto bg-[#C5A059] text-[#121212] px-10 py-5 text-lg font-bold hover:bg-[#b38f4d] transition-all transform hover:scale-105 shadow-[0_10px_40px_rgba(197,160,89,0.4)]"
            >
              Jetzt Erstgespräch vereinbaren
            </button>
            <button 
              onClick={scrollToPortfolio}
              className="group flex items-center space-x-3 text-white hover:text-[#C5A059] transition-colors drop-shadow-md"
            >
              <span className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#C5A059]/50 bg-black/20 backdrop-blur-sm">
                <Play fill="currentColor" size={18} />
              </span>
              <span className="uppercase tracking-widest text-xs md:text-sm font-bold">Showreels ansehen</span>
            </button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#121212] to-transparent z-10"></div>
    </section>
  );
};

export default Hero;
