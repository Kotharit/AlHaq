import React from 'react';
import type { Page } from '../types';

interface AboutSectionProps {
    showButton?: boolean;
    navigate?: (page: Page) => void;
}

const AboutSection: React.FC<AboutSectionProps> = ({ showButton = true, navigate }) => {
    
    const handleNavigate = () => {
        if (navigate) {
            navigate('OurStory');
        }
    }

    return (
        <section className="bg-white dark:bg-brand-graphite py-16 sm:py-24">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="order-2 md:order-1">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-dark dark:text-brand-light mb-6">The Essence of Luxury</h2>
                        <p className="text-brand-dark/80 dark:text-brand-light/80 mb-4 leading-relaxed">
                            Al Haq Fragrances is a brand that embodies the essence of luxury and sophistication. Our perfumes are crafted with the finest ingredients, sourced from around the world, to create a truly unique and unforgettable olfactory experience.
                        </p>
                        <p className="text-brand-dark/80 dark:text-brand-light/80 leading-relaxed">
                            We believe that a fragrance is more than just a scent; it is an expression of one's personality and style. Our perfumes are designed to evoke emotions, memories, and sensations that are as unique as the individual who wears them.
                        </p>
                        {showButton && navigate && (
                            <button 
                                onClick={handleNavigate}
                                className="mt-8 bg-brand-dark dark:bg-brand-light text-brand-light dark:text-brand-dark font-bold py-3 px-8 rounded-full hover:bg-slate-700 dark:hover:bg-slate-300 transition-colors duration-300"
                            >
                                Discover Our Story
                            </button>
                        )}
                    </div>
                    <div className="order-1 md:order-2">
                        <img 
                            src="media/New/LX.png"
                            alt="Luxury perfume bottle" 
                            className="rounded-lg shadow-xl"
                            loading="lazy"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default AboutSection;