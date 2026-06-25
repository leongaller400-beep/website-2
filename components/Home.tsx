import React from 'react';
import Hero from './Hero';
import RetainerSection from './RetainerSection';
import WhySocialMedia from './WhySocialMedia';
import ContentPower from './ContentPower';
import WhyUs from './WhyUs';
import Testimonials from './Testimonials';
import ContactSection from './ContactSection';

interface HomeProps {
  onContactClick: () => void;
}

const Home: React.FC<HomeProps> = ({ onContactClick }) => {
  return (
    <main>
      <Hero onContactClick={onContactClick} />
      <RetainerSection />
      <WhySocialMedia />
      <ContentPower />
      <WhyUs />
      <Testimonials />
      <ContactSection onContactClick={onContactClick} />
    </main>
  );
};

export default Home;
