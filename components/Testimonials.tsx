import React from 'react';
import type { Testimonial } from '../types';

interface TestimonialsProps {
  testimonials: Testimonial[];
}

const Testimonials: React.FC<TestimonialsProps> = ({ testimonials }) => {
  return (
    <section className="bg-brand-light dark:bg-brand-dark py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-brand-dark dark:text-brand-light mb-12">
          What Our Customers Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white dark:bg-brand-graphite p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <p className="text-brand-dark/90 dark:text-brand-light/90 italic mb-6">"{testimonial.quote}"</p>
              <p className="font-bold text-right text-brand-gold">- {testimonial.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;