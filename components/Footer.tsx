import React from 'react';
import type { Page } from '../types';

interface FooterProps {
    navigate: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ navigate }) => {
  return (
    <footer className="bg-brand-dark text-brand-light/80">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-serif font-bold text-brand-light mb-4">
                <a href="#" onClick={(e) => { e.preventDefault(); navigate('Home'); }} className="hover:text-brand-gold-light transition-colors">
                    AL HAQ FRAGRANCES
                </a>
            </h3>
            <p className="text-brand-light/70 max-w-md">Crafting unforgettable scents that capture the essence of luxury and elegance. Experience the art of perfumery with our exclusive collections.</p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-brand-light mb-4">QUICK LINKS</h3>
            <ul className="space-y-2">
              <li><a href="#" onClick={(e) => { e.preventDefault(); navigate('Home'); }} className="text-brand-light/70 hover:text-brand-gold-light transition-colors">Home</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); navigate('Shop'); }} className="text-brand-light/70 hover:text-brand-gold-light transition-colors">Shop</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); navigate('OurStory'); }} className="text-brand-light/70 hover:text-brand-gold-light transition-colors">Our Story</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); navigate('ContactUs'); }} className="text-brand-light/70 hover:text-brand-gold-light transition-colors">Contact Us</a></li>
            </ul>
          </div>
          
          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold text-brand-light mb-4">NEWSLETTER</h3>
            <p className="text-brand-light/70 mb-4">Subscribe for updates and exclusive offers.</p>
            <form className="flex">
              <input type="email" placeholder="Your email" aria-label="Your email" className="w-full bg-brand-graphite text-brand-light px-4 py-2 rounded-l-md focus:outline-none focus:ring-2 focus:ring-brand-gold" />
              <button type="submit" className="bg-brand-gold hover:bg-brand-gold-dark text-brand-light font-bold px-4 py-2 rounded-r-md transition-colors">Go</button>
            </form>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-brand-light/20 pt-8 flex flex-col md:flex-row justify-between items-center text-center">
          <p className="text-brand-light/50 text-sm mb-4 md:mb-0">&copy; {new Date().getFullYear()} Al Haq Fragrances. Modern clonenpm .</p>
          <div className="flex space-x-4">
            {/* Social Icons would go here */}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;