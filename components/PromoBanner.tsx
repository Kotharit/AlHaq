import React from 'react';
import type { Page } from '../types';

interface PromoBannerProps {
    navigate: (page: Page) => void;
}

const PromoBanner: React.FC<PromoBannerProps> = ({ navigate }) => {
    return (
        <section className="bg-white dark:bg-brand-graphite py-16 sm:py-24">
            <div className="container mx-auto px-4">
                {/* This div contains the background image and is constrained by the container */}
                <div
                    className="relative bg-cover bg-center rounded-lg overflow-hidden py-24 sm:py-32"
                    style={{ backgroundImage: "url('media/New/Hero.png')" }}
                >
                    {/* The content container, now positioned inside the banner div */}
                    <div className="relative z-10 px-4 sm:px-8">
                         {/* This div provides the readable background for the text */}
                        <div className="max-w-2xl bg-brand-dark/60 p-8 rounded-lg">
                            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">The Scent of Elegance</h2>
                            <p className="text-white text-lg mb-6">
                                Each bottle holds more than a fragrance; it holds a story, a memory, an emotion waiting to be unveiled.
                            </p>
                            <button
                                onClick={() => navigate('Shop')}
                                className="bg-brand-gold hover:bg-brand-gold-light text-brand-light font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 ease-in-out transform hover:scale-105">
                                Explore Collections
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default PromoBanner;
