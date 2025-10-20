import React from 'react';
import { XIcon, TrashIcon } from './Icons';
import type { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, newQuantity: number) => void;
  proceedToCheckout: () => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose, cartItems, removeFromCart, updateQuantity, proceedToCheckout }) => {
  const subtotal = cartItems.reduce((sum, item) => {
    const price = parseFloat(item.price.replace(' AED', ''));
    return sum + price * item.quantity;
  }, 0);

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black bg-opacity-60 z-50 transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
        onClick={onClose}
        aria-hidden="true"
      ></div>

      {/* Cart Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-brand-light dark:bg-brand-graphite shadow-2xl transform transition-transform duration-500 ease-in-out z-50 flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex justify-between items-center p-6 border-b border-brand-dark/10 dark:border-brand-light/10">
          <h2 className="text-2xl font-serif font-bold">Your Cart</h2>
          <button onClick={onClose} className="hover:text-brand-gold dark:hover:text-brand-gold-light" aria-label="Close cart">
            <XIcon className="h-6 w-6" />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="flex-grow flex flex-col items-center justify-center text-center p-6">
            <p className="text-lg text-brand-dark/80 dark:text-brand-light/80">Your cart is empty.</p>
            <button onClick={onClose} className="mt-4 bg-brand-gold text-brand-light font-bold py-2 px-6 rounded-full hover:bg-brand-gold-dark transition-colors">
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="flex-grow overflow-y-auto p-6">
            <ul className="divide-y divide-brand-dark/10 dark:divide-brand-light/10">
              {cartItems.map(item => (
                <li key={item.id} className="flex py-6 space-x-4">
                  <img src={item.imageUrl} alt={item.name} className="h-24 w-24 rounded-md object-cover flex-shrink-0" />
                  <div className="flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-sm text-brand-dark/70 dark:text-brand-light/70 mt-1">{item.price}</p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-brand-dark/20 rounded-md">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-2 py-1 text-lg">-</button>
                        <span className="px-3 py-1 text-sm">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2 py-1 text-lg">+</button>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-brand-dark/60 hover:text-brand-gold" aria-label={`Remove ${item.name}`}>
                        <TrashIcon className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
        
        {cartItems.length > 0 && (
          <div className="border-t border-brand-dark/10 dark:border-brand-light/10 p-6 bg-white dark:bg-brand-dark">
            <div className="flex justify-between items-center font-semibold text-lg mb-4">
              <span>Subtotal</span>
              <span>{subtotal.toFixed(2)} AED</span>
            </div>
            <p className="text-sm text-center text-brand-dark/60 dark:text-brand-light/60 mb-4">Shipping & taxes calculated at checkout.</p>
            <button 
              onClick={proceedToCheckout}
              className="w-full bg-brand-dark dark:bg-brand-light text-brand-light dark:text-brand-dark font-bold py-3 rounded-full hover:bg-brand-graphite dark:hover:bg-brand-light/80 transition-colors"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;