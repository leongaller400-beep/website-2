
import React from 'react';
import { motion } from 'framer-motion';

interface ContactSectionProps {
  onContactClick: () => void;
}

const ContactSection: React.FC<ContactSectionProps> = ({ onContactClick }) => {
  return (
    <section className="py-12 md:py-32 bg-[#121212] relative overflow-hidden">
      {/* Background Image with increased visibility and centering */}
      <div 
        className="absolute inset-0 bg-[url('https://raw.githubusercontent.com/leongaller400-beep/website-bilder/main/431dbdf1-91ba-4bbc-9729-80135570ebb0.jpg')] bg-cover bg-center opacity-45 md:bg-fixed"
        aria-hidden="true"
      ></div>
      {/* Dark gradient overlays to ensure text remains perfectly readable */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#121212] via-black/20 to-[#121212] pointer-events-none"></div>
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl md:text-7xl font-serif mb-4 md:mb-8 leading-tight drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
            Bereit für den <br />
            <span className="italic text-[#C5A059]">nächsten Schritt?</span>
          </h2>
          <p className="text-sm md:text-xl text-white max-w-2xl mx-auto mb-8 md:mb-12 font-light drop-shadow-[0_4px_10px_rgba(0,0,0,0.9)]">
            Sichern Sie sich jetzt ein unverbindliches Erstgespräch.
          </p>
          
          <button 
            onClick={onContactClick}
            className="w-full md:w-auto bg-[#C5A059] text-[#121212] text-lg md:text-2xl font-bold px-8 md:px-16 py-4 md:py-8 hover:bg-[#b38f4d] transition-all transform hover:scale-110 shadow-[0_10px_30px_rgba(197,160,89,0.3)]"
          >
            Jetzt Erstgespräch vereinbaren
          </button>
          
          <div className="mt-8 md:mt-16 flex flex-row md:flex-row justify-center items-center space-x-4 md:space-x-12 text-[9px] md:text-sm uppercase tracking-widest font-bold">
            <div className="flex flex-col md:flex-col items-center">
              <span className="text-[#C5A059] mb-0.5 md:mb-1">Telefon</span>
              <span className="text-white">+43 660 6753677</span>
            </div>
            <div className="w-[1px] h-4 bg-white/20 md:hidden"></div>
            <div className="flex flex-col md:flex-col items-center">
              <span className="text-[#C5A059] mb-0.5 md:mb-1">E-Mail</span>
              <span className="text-white">info@leon-galler.com</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
