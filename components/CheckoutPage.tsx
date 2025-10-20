import React from 'react';
import { ChevronLeftIcon } from './Icons';
import type { CartItem, Page, ShippingInfo } from '../types';

interface CheckoutPageProps {
  cartItems: CartItem[];
  subtotal: number;
  navigate: (page: Page) => void;
  placeOrder: (shippingInfo: ShippingInfo, total: number) => void;
}

const CheckoutPage: React.FC<CheckoutPageProps> = ({ cartItems, subtotal, navigate, placeOrder }) => {
  const shippingCost = cartItems.length > 0 ? 15.00 : 0;
  const total = subtotal + shippingCost;
  
  const handlePayNow = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const shippingInfo: ShippingInfo = {
        name: formData.get('name') as string,
        email: formData.get('email') as string,
        address: formData.get('address') as string,
        phone: formData.get('phone') as string,
    };
    
    placeOrder(shippingInfo, total);
  }

  return (
    <div className="bg-brand-light dark:bg-brand-dark min-h-screen py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-center text-brand-dark dark:text-brand-light mb-12">Checkout</h1>
        
        {cartItems.length === 0 ? (
          <div className="text-center">
            <p className="text-xl text-brand-dark/80 dark:text-brand-light/80 mb-6">Your cart is empty. There's nothing to check out!</p>
            <button onClick={() => navigate('Shop')} className="bg-brand-gold text-brand-light font-bold py-3 px-8 rounded-full hover:bg-brand-gold-dark transition-colors">
              Go Shopping
            </button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Shipping Details Form */}
            <div className="bg-white dark:bg-brand-graphite p-8 rounded-lg shadow-lg order-2 lg:order-1">
              <h2 className="text-2xl font-serif font-bold mb-6">Shipping Information</h2>
              <form onSubmit={handlePayNow} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-brand-dark/90 dark:text-brand-light/90">Full Name</label>
                  <input type="text" name="name" id="name" required className="mt-1 block w-full px-3 py-2 bg-brand-light dark:bg-brand-dark border border-brand-dark/20 dark:border-brand-light/20 rounded-md shadow-sm focus:outline-none focus:ring-brand-gold focus:border-brand-gold" />
                </div>
                 <div>
                  <label htmlFor="email" className="block text-sm font-medium text-brand-dark/90 dark:text-brand-light/90">Email Address</label>
                  <input type="email" name="email" id="email" required className="mt-1 block w-full px-3 py-2 bg-brand-light dark:bg-brand-dark border border-brand-dark/20 dark:border-brand-light/20 rounded-md shadow-sm focus:outline-none focus:ring-brand-gold focus:border-brand-gold" />
                </div>
                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-brand-dark/90 dark:text-brand-light/90">Full Address</label>
                  <input type="text" name="address" id="address" placeholder="Street, City, Country, ZIP" required className="mt-1 block w-full px-3 py-2 bg-brand-light dark:bg-brand-dark border border-brand-dark/20 dark:border-brand-light/20 rounded-md shadow-sm focus:outline-none focus:ring-brand-gold focus:border-brand-gold" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-brand-dark/90 dark:text-brand-light/90">Phone Number</label>
                  <input type="tel" name="phone" id="phone" required className="mt-1 block w-full px-3 py-2 bg-brand-light dark:bg-brand-dark border border-brand-dark/20 dark:border-brand-light/20 rounded-md shadow-sm focus:outline-none focus:ring-brand-gold focus:border-brand-gold" />
                </div>
                <div className="pt-4">
                  <button type="submit" className="w-full bg-brand-gold hover:bg-brand-gold-dark text-brand-light font-bold py-4 px-6 rounded-md transition duration-300 text-lg">
                    Pay Now - {total.toFixed(2)} AED
                  </button>
                </div>
              </form>
            </div>
            
            {/* Order Summary */}
            <div className="order-1 lg:order-2">
              <div className="bg-white dark:bg-brand-graphite p-8 rounded-lg shadow-lg">
                <h2 className="text-2xl font-serif font-bold mb-6">Order Summary</h2>
                <div className="space-y-4">
                  {cartItems.map(item => (
                    <div key={item.id} className="flex justify-between items-center">
                      <div className="flex items-center space-x-4">
                        <img src={item.imageUrl} alt={item.name} className="h-16 w-16 rounded-md object-cover" />
                        <div>
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-sm text-brand-dark/70 dark:text-brand-light/70">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <p className="font-medium">{item.price}</p>
                    </div>
                  ))}
                </div>
                <div className="border-t border-brand-dark/10 dark:border-brand-light/10 my-6"></div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <p>Subtotal</p>
                    <p>{subtotal.toFixed(2)} AED</p>
                  </div>
                  <div className="flex justify-between">
                    <p>Shipping</p>
                    <p>{shippingCost.toFixed(2)} AED</p>
                  </div>
                  <div className="flex justify-between text-xl font-bold pt-2 border-t border-brand-dark/10 dark:border-brand-light/10 mt-2">
                    <p>Total</p>
                    <p>{total.toFixed(2)} AED</p>
                  </div>
                </div>
                <button onClick={() => navigate('Shop')} className="mt-8 text-sm flex items-center text-brand-dark/80 dark:text-brand-light/80 hover:text-brand-gold">
                    <ChevronLeftIcon className="h-4 w-4 mr-1" />
                    Continue Shopping
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutPage;