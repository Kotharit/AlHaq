import React from 'react';
import { CheckCircleIcon } from './Icons';
import type { Order, Page } from '../types';

interface OrderConfirmationPageProps {
  order: Order;
  navigate: (page: Page) => void;
}

const OrderConfirmationPage: React.FC<OrderConfirmationPageProps> = ({ order, navigate }) => {
  return (
    <div className="bg-brand-light dark:bg-brand-dark min-h-screen py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto bg-white dark:bg-brand-graphite p-8 rounded-lg shadow-lg text-center">
          <CheckCircleIcon className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-brand-dark dark:text-brand-light">Thank you for your order!</h1>
          <p className="mt-4 text-lg text-brand-dark/80 dark:text-brand-light/80">
            Your order has been placed successfully. A confirmation email has been sent to {order.shippingInfo.email}.
          </p>

          <div className="border-t border-brand-dark/10 dark:border-brand-light/10 my-8"></div>
          
          <div className="text-left space-y-8">
            {/* Shipping Details */}
            <div>
                <h2 className="text-xl font-serif font-bold mb-4">Shipping to</h2>
                <div className="text-brand-dark/80 dark:text-brand-light/80">
                    <p>{order.shippingInfo.name}</p>
                    <p>{order.shippingInfo.address}</p>
                    <p>{order.shippingInfo.phone}</p>
                </div>
            </div>

            {/* Order Summary */}
            <div>
                <h2 className="text-xl font-serif font-bold mb-4">Order Summary</h2>
                <div className="space-y-4">
                  {order.items.map(item => (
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
                <div className="border-t border-brand-dark/10 dark:border-brand-light/10 my-4"></div>
                <div className="flex justify-between text-xl font-bold">
                    <p>Total Paid</p>
                    <p>{order.total.toFixed(2)} AED</p>
                </div>
            </div>
          </div>
          
          <div className="mt-10">
            <button 
                onClick={() => navigate('Home')}
                className="bg-brand-gold hover:bg-brand-gold-dark text-brand-light font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105 duration-300 ease-in-out shadow-lg"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;