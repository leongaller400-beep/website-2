
import React from 'react';
import { Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-[#0a0a0a] border-t border-white/5">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-8 md:mb-0">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-serif italic font-bold text-[#C5A059]">Leon Galler</span>
            <span className="text-lg font-sans font-light tracking-widest text-white/50">MEDIA</span>
          </div>
          <p className="mt-2 text-white/30 text-sm">© 2026 Leon Galler MEDIA. Alle Rechte vorbehalten.</p>
        </div>

        <div className="flex space-x-8 mb-8 md:mb-0">
          <a 
            href="https://www.instagram.com/l3on.fpv/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-white/40 hover:text-[#C5A059] transition-colors"
          >
            <Instagram size={24} />
          </a>
        </div>

        <div className="flex space-x-8 text-xs uppercase tracking-widest font-sans">
          <Link to="/impressum" className="text-[#C5A059]/60 hover:text-[#C5A059] transition-colors">Impressum</Link>
          <Link to="/datenschutz" className="text-[#C5A059]/60 hover:text-[#C5A059] transition-colors">Datenschutz</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
