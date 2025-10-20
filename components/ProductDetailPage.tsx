import React from 'react';
import type { Product } from '../types';

interface ProductDetailPageProps {
    product: Product;
    addToCart: (product: Product) => void;
    closeProductView: () => void;
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ product, addToCart, closeProductView }) => {
    return (
        <div className="bg-brand-light dark:bg-brand-dark py-16 sm:py-24">
            <div className="container mx-auto px-4">
                <button 
                    onClick={closeProductView}
                    className="text-sm font-medium text-brand-dark/80 dark:text-brand-light/80 hover:text-brand-gold dark:hover:text-brand-gold-light transition-colors mb-8"
                >
                    &larr; Back to collection
                </button>
                <div className="grid md:grid-cols-2 gap-12 items-start">
                    {/* Product Image */}
                    <div className="rounded-lg overflow-hidden bg-white dark:bg-brand-graphite shadow-lg">
                        <img 
                            src={product.imageUrl}
                            alt={product.name} 
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Product Info */}
                    <div>
                        <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark dark:text-brand-light">{product.name}</h1>
                        <p className="text-2xl text-brand-dark/80 dark:text-brand-light/80 mt-4 mb-6">{product.price}</p>
                        
                        <div className="prose dark:prose-invert max-w-none text-brand-dark/90 dark:text-brand-light/90">
                            <p>{product.description}</p>
                        </div>
                        
                        <div className="mt-8">
                            <button 
                                onClick={() => addToCart(product)}
                                className="w-full sm:w-auto bg-brand-gold hover:bg-brand-gold-dark text-brand-light font-bold py-4 px-10 rounded-full text-lg transition-transform transform hover:scale-105 duration-300 ease-in-out shadow-lg"
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailPage;