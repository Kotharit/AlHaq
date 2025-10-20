import React, { useState } from 'react';
import ProductCard from './ProductCard';
import CategorySection from './CategorySection';
import { BEST_SELLING_PRODUCTS, NEW_ARRIVALS, CATEGORIES } from '../constants';
import type { Product } from '../types';

interface ShopPageProps {
  addToCart: (product: Product) => void;
  onViewProduct: (product: Product) => void;
}

const allProducts = [...BEST_SELLING_PRODUCTS, ...NEW_ARRIVALS];

const ShopPage: React.FC<ShopPageProps> = ({ addToCart, onViewProduct }) => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);

  const filteredProducts = selectedCategoryId
    ? allProducts.filter(p => p.categoryId === selectedCategoryId)
    : allProducts;
  
  const categoryName = selectedCategoryId
    ? CATEGORIES.find(c => c.id === selectedCategoryId)?.name
    : 'All Products';

  return (
    <>
      <div className="bg-brand-light dark:bg-brand-dark">
        <div className="container mx-auto px-4 text-center pt-32 pb-8">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark dark:text-brand-light">Our Collection</h1>
            <p className="mt-4 text-lg text-brand-dark/80 dark:text-brand-light/80 max-w-2xl mx-auto">Explore our curated selection of fine fragrances, bakhoor, and more.</p>
        </div>
      </div>

      <div className="bg-brand-light dark:bg-brand-dark pt-16 sm:pt-0 pb-16">
        <div className="container mx-auto px-4">
           <div className="flex justify-between items-center mb-12">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-dark dark:text-brand-light">
                    {categoryName}
                </h2>
                {selectedCategoryId && (
                    <button 
                        onClick={() => setSelectedCategoryId(null)}
                        className="text-sm font-medium text-brand-gold hover:text-brand-gold-dark dark:hover:text-brand-gold-light transition-colors"
                    >
                        Clear Filter
                    </button>
                )}
            </div>
            <div key={selectedCategoryId} className="page-transition">
              {filteredProducts.length > 0 ? (
                  <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
                      {filteredProducts.map((product) => (
                          <ProductCard key={product.id} product={product} addToCart={addToCart} onViewProduct={onViewProduct} />
                      ))}
                  </div>
              ) : (
                  <p className="text-center text-brand-dark/80 dark:text-brand-light/80 py-10">No products found in this category.</p>
              )}
            </div>
        </div>
      </div>
      
      <CategorySection categories={CATEGORIES} onSelectCategory={setSelectedCategoryId} />
    </>
  );
};

export default ShopPage;