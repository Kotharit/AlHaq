import React from 'react';
import Hero from './Hero';
import ProductCarousel from './ProductCarousel';
import CategorySection from './CategorySection';
import PromoBanner from './PromoBanner';
import AboutSection from './AboutSection';
import Testimonials from './Testimonials';
import { BEST_SELLING_PRODUCTS, NEW_ARRIVALS, CATEGORIES, TESTIMONIALS } from '../constants';
import type { Product, Page } from '../types';

interface HomePageProps {
    addToCart: (product: Product) => void;
    onViewProduct: (product: Product) => void;
    navigate: (page: Page) => void;
}

const HomePage: React.FC<HomePageProps> = ({ addToCart, onViewProduct, navigate }) => {
  const handleCategoryClick = () => {
    navigate('Shop');
  }
  return (
    <>
      <Hero navigate={navigate} />
      <ProductCarousel title="Best Selling Products" products={BEST_SELLING_PRODUCTS} addToCart={addToCart} onViewProduct={onViewProduct} />
      {/* The navigate function passed here is a simple one to just go to the shop page */}
      <CategorySection categories={CATEGORIES} onSelectCategory={() => handleCategoryClick()} />
      <PromoBanner navigate={navigate} />
      <ProductCarousel title="New Arrivals" products={NEW_ARRIVALS} addToCart={addToCart} onViewProduct={onViewProduct} />
      <AboutSection showButton={true} navigate={navigate} />
      <Testimonials testimonials={TESTIMONIALS} />
    </>
  );
};

export default HomePage;