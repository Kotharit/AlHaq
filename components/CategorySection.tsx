import React from 'react';
import type { Category } from '../types';

interface CategorySectionProps {
  categories: Category[];
  onSelectCategory: (categoryId: number) => void;
}

const CategoryCard: React.FC<{ category: Category; onSelectCategory: (id: number) => void }> = ({ category, onSelectCategory }) => {
    return (
        <a href="#" onClick={(e) => { e.preventDefault(); onSelectCategory(category.id); }} className="group relative block overflow-hidden rounded-lg">
            <img 
                src={category.imageUrl} 
                alt={category.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
            />
            <div className="absolute inset-0 bg-brand-dark bg-opacity-50 group-hover:bg-opacity-60 transition-colors duration-300"></div>
            <div className="absolute inset-0 flex items-center justify-center p-4">
                <h3 className="text-white text-2xl font-serif font-bold text-center drop-shadow-lg">{category.name}</h3>
            </div>
        </a>
    );
};

const CategorySection: React.FC<CategorySectionProps> = ({ categories, onSelectCategory }) => {
  return (
    <section className="bg-white dark:bg-brand-graphite py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-brand-dark dark:text-brand-light mb-12">Shop by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} onSelectCategory={onSelectCategory} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;