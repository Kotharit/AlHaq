import React from 'react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  addToCart: (product: Product) => void;
  onViewProduct: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, addToCart, onViewProduct }) => {
  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click when clicking button
    addToCart(product);
  };
  
  const handleViewProduct = () => {
    onViewProduct(product);
  };

  return (
    <div onClick={handleViewProduct} className="group relative overflow-hidden rounded-lg bg-white dark:bg-brand-graphite shadow-sm hover:shadow-xl transition-shadow duration-300 cursor-pointer">
      <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-brand-light dark:bg-brand-dark">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>
      <div className="p-4 text-center">
        <h3 className="text-lg font-semibold text-brand-dark dark:text-brand-light">
          {product.name}
        </h3>
        <p className="mt-1 text-md font-medium text-brand-dark/70 dark:text-brand-light/70">{product.price}</p>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/20 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        <button 
          onClick={handleAddToCart}
          className="w-full bg-brand-gold text-brand-light font-bold py-2 px-4 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          aria-label={`Add ${product.name} to cart`}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;