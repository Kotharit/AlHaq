import React, { useState, useEffect, useRef } from 'react';
import { NAV_LINKS } from '../constants';
import { SearchIcon, UserIcon, HeartIcon, ShoppingCartIcon, MenuIcon, XIcon, SunIcon, MoonIcon } from './Icons';
import type { Page } from '../types';

interface HeaderProps {
    darkMode: boolean;
    toggleDarkMode: () => void;
    navigate: (page: Page) => void;
    currentPage: Page;
    cartItemCount: number;
    openCart: () => void;
}

const Header: React.FC<HeaderProps> = ({ darkMode, toggleDarkMode, navigate, currentPage, cartItemCount, openCart }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isCartAnimating, setIsCartAnimating] = useState(false);
    const prevCartItemCountRef = useRef(cartItemCount);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        // Animate only when items are added, not removed
        if (cartItemCount > prevCartItemCountRef.current) {
            setIsCartAnimating(true);
            const timer = setTimeout(() => {
                setIsCartAnimating(false);
            }, 500); // Animation duration
            return () => clearTimeout(timer);
        }
        prevCartItemCountRef.current = cartItemCount;
    }, [cartItemCount]);


    const handleNavClick = (page: Page) => {
        navigate(page);
        setIsMenuOpen(false);
    };

    return (
        <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-light/80 dark:bg-brand-dark/80 backdrop-blur-lg shadow-md' : 'bg-transparent'}`}>
            <div>
                
            </div>
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center py-4">
                    <div className="lg:hidden">
                        <button onClick={() => setIsMenuOpen(true)} className="text-brand-dark dark:text-brand-light" aria-label="Open menu">
                            <MenuIcon className="h-6 w-6" />
                        </button>
                    </div>
                    <div className="text-2xl font-serif font-bold text-brand-dark dark:text-brand-light">
                        <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('Home'); }}>AL HAQ</a>
                    </div>
                    <nav className="hidden lg:flex items-center space-x-8">
                        {NAV_LINKS.map((link) => (
                            <a 
                                key={link.name} 
                                href="#" 
                                onClick={(e) => { e.preventDefault(); handleNavClick(link.page as Page); }} 
                                className={`text-sm font-medium hover:text-brand-gold dark:hover:text-brand-gold-light transition-colors ${currentPage === link.page ? 'text-brand-gold dark:text-brand-gold-light' : 'text-brand-dark/80 dark:text-brand-light/80'}`}
                                aria-current={currentPage === link.page ? 'page' : undefined}
                            >
                                {link.name.toUpperCase()}
                            </a>
                        ))}
                    </nav>
                    <div className="flex items-center space-x-4">
                        <button className="text-brand-dark/80 dark:text-brand-light/80 hover:text-brand-gold dark:hover:text-brand-gold-light transition-colors" aria-label="Search">
                            <SearchIcon className="h-5 w-5" />
                        </button>
                        <button className="text-brand-dark/80 dark:text-brand-light/80 hover:text-brand-gold dark:hover:text-brand-gold-light transition-colors hidden md:block" aria-label="Account">
                            <UserIcon className="h-5 w-5" />
                        </button>
                        <button className="text-brand-dark/80 dark:text-brand-light/80 hover:text-brand-gold dark:hover:text-brand-gold-light transition-colors" aria-label="Wishlist">
                            <HeartIcon className="h-5 w-5" />
                        </button>
                        <button onClick={openCart} className={`relative text-brand-dark/80 dark:text-brand-light/80 hover:text-brand-gold dark:hover:text-brand-gold-light transition-colors ${isCartAnimating ? 'cart-bounce-animation' : ''}`} aria-label={`Shopping cart with ${cartItemCount} items`}>
                            <ShoppingCartIcon className="h-5 w-5" />
                            {cartItemCount > 0 && (
                                <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-brand-gold text-xs font-bold text-brand-light">
                                    {cartItemCount}
                                </span>
                            )}
                        </button>
                        <button onClick={toggleDarkMode} className="text-brand-dark/80 dark:text-brand-light/80 hover:text-brand-gold dark:hover:text-brand-gold-light transition-colors" aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}>
                            {darkMode ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsMenuOpen(false)}>
                <div className={`fixed top-0 left-0 h-full w-4/5 max-w-sm bg-brand-light dark:bg-brand-graphite shadow-xl transform transition-transform duration-300 ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`} onClick={(e) => e.stopPropagation()}>
                    <div className="flex justify-between items-center p-4 border-b border-brand-dark/10 dark:border-brand-light/10">
                        <div className="text-xl font-serif font-bold">MENU</div>
                        <button onClick={() => setIsMenuOpen(false)} aria-label="Close menu">
                            <XIcon className="h-6 w-6" />
                        </button>
                    </div>
                    <nav className="flex flex-col p-4 space-y-4">
                        {NAV_LINKS.map((link) => (
                            <a 
                                key={link.name} 
                                href="#" 
                                className={`text-lg font-medium hover:text-brand-gold dark:hover:text-brand-gold-light transition-colors ${currentPage === link.page ? 'text-brand-gold dark:text-brand-gold-light' : 'text-brand-dark dark:text-brand-light'}`} 
                                onClick={(e) => { e.preventDefault(); handleNavClick(link.page as Page); }}
                                aria-current={currentPage === link.page ? 'page' : undefined}
                            >
                                {link.name}
                            </a>
                        ))}
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header;