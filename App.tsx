
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import Home from './components/Home';
import Impressum from './components/Impressum';
import Datenschutz from './components/Datenschutz';
import ScrollToTop from './components/ScrollToTop';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <Router>
      <ScrollToTop />
      <div className="bg-[#121212] text-white selection:bg-[#C5A059] selection:text-[#121212]">
        <Header onContactClick={openModal} />
        
        <Routes>
          <Route path="/" element={<Home onContactClick={openModal} />} />
          <Route path="/impressum" element={<Impressum />} />
          <Route path="/datenschutz" element={<Datenschutz />} />
        </Routes>

        <Footer />
        
        <ContactModal isOpen={isModalOpen} onClose={closeModal} />
      </div>
    </Router>
  );
};

export default App;
