import React from 'react';
import { MailIcon, PhoneIcon, MapPinIcon } from './Icons';

const ContactUsPage: React.FC = () => {
    return (
        <section className="bg-brand-light dark:bg-brand-dark py-24 sm:py-32">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark dark:text-brand-light">Get in Touch</h1>
                    <p className="mt-4 text-lg text-brand-dark/80 dark:text-brand-light/80">We'd love to hear from you. Send us a message and we'll get back to you shortly.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-16 items-start">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="flex items-start space-x-4">
                            <div className="flex-shrink-0 bg-brand-gold/10 dark:bg-brand-gold/20 p-3 rounded-full">
                                <MapPinIcon className="h-6 w-6 text-brand-gold" />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-brand-dark dark:text-brand-light">Our Address</h3>
                                <p className="text-brand-dark/80 dark:text-brand-light/80 mt-1">123 Fragrance Lane, Scent City, DU 45678, UAE</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-4">
                             <div className="flex-shrink-0 bg-brand-gold/10 dark:bg-brand-gold/20 p-3 rounded-full">
                                <PhoneIcon className="h-6 w-6 text-brand-gold" />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-brand-dark dark:text-brand-light">Call Us</h3>
                                <p className="text-brand-dark/80 dark:text-brand-light/80 mt-1">+971 4 123 4567</p>
                            </div>
                        </div>
                         <div className="flex items-start space-x-4">
                             <div className="flex-shrink-0 bg-brand-gold/10 dark:bg-brand-gold/20 p-3 rounded-full">
                                <MailIcon className="h-6 w-6 text-brand-gold" />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-brand-dark dark:text-brand-light">Email Us</h3>
                                <p className="text-brand-dark/80 dark:text-brand-light/80 mt-1">contact@alhaqfragrances.com</p>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white dark:bg-brand-graphite p-8 rounded-lg shadow-lg">
                         <form onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-brand-dark/90 dark:text-brand-light/90">Full Name</label>
                                    <input type="text" name="name" id="name" autoComplete="name" className="mt-1 block w-full px-3 py-2 bg-brand-light dark:bg-brand-dark border border-brand-dark/20 dark:border-brand-light/20 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-brand-gold focus:border-brand-gold" />
                                </div>
                                 <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-brand-dark/90 dark:text-brand-light/90">Email Address</label>
                                    <input type="email" name="email" id="email" autoComplete="email" className="mt-1 block w-full px-3 py-2 bg-brand-light dark:bg-brand-dark border border-brand-dark/20 dark:border-brand-light/20 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-brand-gold focus:border-brand-gold" />
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-brand-dark/90 dark:text-brand-light/90">Message</label>
                                    <textarea id="message" name="message" rows={4} className="mt-1 block w-full px-3 py-2 bg-brand-light dark:bg-brand-dark border border-brand-dark/20 dark:border-brand-light/20 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-brand-gold focus:border-brand-gold"></textarea>
                                </div>
                                <div>
                                    <button type="submit" className="w-full bg-brand-gold hover:bg-brand-gold-dark text-brand-light font-bold py-3 px-6 rounded-md transition duration-300">
                                        Send Message
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactUsPage;