
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2 } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    
    try {
      const response = await fetch("https://formspree.io/f/xwvapgda", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setSubmitted(true);
        // Auto-close after 3 seconds
        setTimeout(() => {
          handleClose();
        }, 3000);
      } else {
        alert("Es gab ein Problem beim Senden Ihrer Nachricht. Bitte versuchen Sie es später erneut.");
      }
    } catch (error) {
      alert("Es gab ein Problem beim Senden Ihrer Nachricht. Bitte versuchen Sie es später erneut.");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    onClose();
    // Reset success state after modal close animation
    setTimeout(() => setSubmitted(false), 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] cursor-pointer"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 flex items-center justify-center z-[101] pointer-events-none p-4 md:p-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-[#1a1a1a]/95 backdrop-blur-2xl border border-[#C5A059]/30 w-full max-w-xl relative pointer-events-auto overflow-hidden shadow-2xl"
            >
              {/* Gold accent line at the top */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent"></div>

              {/* Close Button */}
              <button 
                onClick={handleClose}
                className="absolute top-6 right-6 text-white/50 hover:text-[#C5A059] transition-colors z-10"
              >
                <X size={28} />
              </button>

              <div className="p-6 md:p-10">
                {!submitted ? (
                  <>
                    <div className="mb-6 text-center">
                      <h2 className="text-2xl md:text-4xl font-serif mb-1">Erstgespräch vereinbaren</h2>
                      <p className="text-white/50 text-sm font-light">Lassen Sie uns gemeinsam die Zukunft Ihrer Hotelmarke gestalten.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 gap-3">
                        <div className="group">
                          <label className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-bold block mb-1 opacity-70">Name</label>
                          <input 
                            required
                            type="text" 
                            name="name"
                            className="w-full bg-white/5 border border-white/10 px-4 py-2 focus:border-[#C5A059]/50 outline-none transition-all text-sm text-white font-light"
                            placeholder="Ihr Name"
                          />
                        </div>

                        <div className="group">
                          <label className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-bold block mb-1 opacity-70">E-Mail Adresse</label>
                          <input 
                            required
                            type="email" 
                            name="email"
                            className="w-full bg-white/5 border border-white/10 px-4 py-2 focus:border-[#C5A059]/50 outline-none transition-all text-sm text-white font-light"
                            placeholder="ihre@email.de"
                          />
                        </div>

                        <div className="group">
                          <label className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-bold block mb-1 opacity-70">Telefonnummer</label>
                          <input 
                            type="tel" 
                            name="phone"
                            className="w-full bg-white/5 border border-white/10 px-4 py-2 focus:border-[#C5A059]/50 outline-none transition-all text-sm text-white font-light"
                            placeholder="Ihre Telefonnummer"
                          />
                        </div>

                        <div className="group">
                          <label className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-bold block mb-1 opacity-70">Interesse an</label>
                          <select name="interest" className="w-full bg-[#252525] border border-white/10 px-4 py-2 focus:border-[#C5A059]/50 outline-none transition-all text-sm text-white font-light appearance-none">
                            <option>Social Media Betreuung</option>
                            <option>FPV-Drohnen-Produktion</option>
                            <option>Imagefilm</option>
                            <option>Sonstiges</option>
                          </select>
                        </div>

                        <div className="group">
                          <label className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-bold block mb-1 opacity-70">Nachricht</label>
                          <textarea 
                            rows={3}
                            name="message"
                            className="w-full bg-white/5 border border-white/10 px-4 py-2 focus:border-[#C5A059]/50 outline-none transition-all text-sm text-white font-light resize-none"
                            placeholder="Erzählen Sie uns kurz von Ihrem Projekt..."
                          ></textarea>
                        </div>
                      </div>

                      <button 
                        disabled={loading}
                        type="submit" 
                        className="w-full bg-[#C5A059] text-[#121212] py-4 font-bold uppercase tracking-[0.2em] text-[11px] hover:bg-[#b38f4d] transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                      >
                        {loading ? "Wird gesendet..." : "Anfrage jetzt absenden"}
                      </button>
                    </form>
                  </>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-10"
                  >
                    <div className="w-20 h-20 bg-[#C5A059]/10 border border-[#C5A059]/30 rounded-full flex items-center justify-center mx-auto mb-8">
                      <CheckCircle2 className="text-[#C5A059]" size={40} />
                    </div>
                    <h2 className="text-3xl font-serif mb-4">Vielen Dank!</h2>
                    <p className="text-white/60 font-light leading-relaxed max-w-sm mx-auto">
                      Vielen Dank! Ich melde mich in Kürze.
                    </p>
                    <button 
                      onClick={handleClose}
                      className="mt-10 text-[#C5A059] uppercase tracking-widest text-sm font-bold border-b border-[#C5A059]/30 hover:border-[#C5A059] transition-all"
                    >
                      Fenster schließen
                    </button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;
