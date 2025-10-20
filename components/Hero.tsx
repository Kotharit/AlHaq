import React from 'react';
import type { Page } from '../types';

interface HeroProps {
  navigate: (page: Page) => void;
}

const Hero: React.FC<HeroProps> = ({ navigate }) => {
  return (
    <section 
      className="relative h-[80vh] min-h-[500px] flex items-center justify-center text-white bg-cover bg-center" 
      style={{ backgroundImage: "url('media/New/Hero2.png')" }}
    >
      <div className="absolute inset-0 bg-brand-dark opacity-60"></div>
      <div className="relative z-10 text-center p-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-4 drop-shadow-lg">A Symphony of Scents</h1>
        <p className="max-w-xl mx-auto text-lg md:text-xl mb-8 drop-shadow">Discover our exclusive collection of fine fragrances, crafted to perfection.</p>
        <button 
          onClick={() => navigate('Shop')}
          className="bg-brand-gold hover:bg-brand-gold-dark text-brand-light font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105 duration-300 ease-in-out shadow-lg"
        >
          Shop Now
        </button>
      </div>
    </section>
  );
};

export default Hero;
