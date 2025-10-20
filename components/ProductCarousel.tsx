import React from 'react';
import type { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductCarouselProps {
  title: string;
  products: Product[];
  addToCart: (product: Product) => void;
  onViewProduct: (product: Product) => void;
}

const ProductCarousel: React.FC<ProductCarouselProps> = ({ title, products, addToCart, onViewProduct }) => {
  return (
    <div className="bg-brand-light dark:bg-brand-dark py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-brand-dark dark:text-brand-light mb-12">{title}</h2>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} addToCart={addToCart} onViewProduct={onViewProduct}/>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductCarousel;