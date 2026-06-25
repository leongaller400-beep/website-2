
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

interface HeaderProps {
  onContactClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onContactClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } });
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Effect to handle scrolling after navigation to home
  useEffect(() => {
    if (location.pathname === '/' && location.state && (location.state as any).scrollTo) {
      const id = (location.state as any).scrollTo;
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
      // Clear state after scrolling
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location, navigate]);

  const handleAction = () => {
    setMobileMenuOpen(false);
    onContactClick();
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-[#121212]/90 backdrop-blur-lg py-4 border-b border-[#C5A059]/20' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2 group">
          <span className="text-2xl font-serif italic font-bold text-[#C5A059] group-hover:text-white transition-colors">Leon Galler</span>
          <span className="text-xl font-sans font-light tracking-widest text-white/80">MEDIA</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-10 text-sm font-medium tracking-widest uppercase">
          <button onClick={() => scrollToSection('why-us')} className="hover:text-[#C5A059] transition-colors uppercase tracking-widest cursor-pointer">Über Uns</button>
          <button onClick={() => scrollToSection('portfolio')} className="hover:text-[#C5A059] transition-colors uppercase tracking-widest cursor-pointer">Showreels</button>
          <button 
            onClick={onContactClick}
            className="bg-[#C5A059] text-[#121212] px-6 py-3 rounded-none font-bold hover:bg-[#b38f4d] transition-all transform hover:scale-105 active:scale-95"
          >
            Erstgespräch vereinbaren
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-[#121212] border-b border-[#C5A059]/20 md:hidden py-10"
          >
            <nav className="flex flex-col items-center space-y-8 text-lg font-medium tracking-widest uppercase">
              <button onClick={() => scrollToSection('why-us')} className="hover:text-[#C5A059] uppercase">Über Uns</button>
              <button onClick={() => scrollToSection('portfolio')} className="hover:text-[#C5A059] uppercase">Showreels</button>
              <button 
                onClick={handleAction}
                className="bg-[#C5A059] text-[#121212] px-8 py-4 w-64 font-bold"
              >
                Erstgespräch
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
