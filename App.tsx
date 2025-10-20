import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Cart from './components/Cart';

// Page Components
import HomePage from './components/HomePage';
import ShopPage from './components/ShopPage';
import OurStoryPage from './components/OurStoryPage';
import ContactUsPage from './components/ContactUsPage';
import ProductDetailPage from './components/ProductDetailPage';
import CheckoutPage from './components/CheckoutPage';
import OrderConfirmationPage from './components/OrderConfirmationPage';

import type { Page, Product, CartItem, Order, ShippingInfo } from './types';

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('Home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setDarkMode(true);
    } else {
      setDarkMode(false);
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(prevMode => !prevMode);
  
  const navigate = (page: Page) => {
    setCurrentPage(page);
    setSelectedProduct(null); // Close product view when navigating
    window.scrollTo(0, 0);
  };

  const viewProduct = (product: Product) => {
    setSelectedProduct(product);
    window.scrollTo(0, 0);
  };

  const closeProductView = () => {
    setSelectedProduct(null);
  };
  
  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };
  
  const proceedToCheckout = () => {
    setIsCartOpen(false);
    navigate('Checkout');
  };

  const placeOrder = (shippingInfo: ShippingInfo, total: number) => {
    const newOrder: Order = {
        shippingInfo,
        items: cart,
        total,
    };
    setConfirmedOrder(newOrder);
    setCart([]);
    navigate('OrderConfirmation');
  };

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => {
    const price = parseFloat(item.price.replace(' AED', ''));
    return sum + price * item.quantity;
  }, 0);

  const renderPage = () => {
    if (selectedProduct) {
        return <ProductDetailPage product={selectedProduct} addToCart={addToCart} closeProductView={closeProductView} />;
    }
    switch (currentPage) {
      case 'Shop':
        return <ShopPage addToCart={addToCart} onViewProduct={viewProduct} />;
      case 'OurStory':
        return <OurStoryPage />;
      case 'ContactUs':
        return <ContactUsPage />;
      case 'Checkout':
        return <CheckoutPage cartItems={cart} subtotal={cartSubtotal} placeOrder={placeOrder} navigate={navigate} />;
      case 'OrderConfirmation':
        return confirmedOrder ? <OrderConfirmationPage order={confirmedOrder} navigate={navigate} /> : <HomePage addToCart={addToCart} onViewProduct={viewProduct} navigate={navigate} />;
      case 'Home':
      default:
        return <HomePage addToCart={addToCart} onViewProduct={viewProduct} navigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-light dark:bg-brand-dark">
      <Header 
        darkMode={darkMode} 
        toggleDarkMode={toggleDarkMode} 
        navigate={navigate}
        currentPage={currentPage}
        cartItemCount={cartItemCount}
        openCart={() => setIsCartOpen(true)}
      />
      <main className="overflow-x-hidden flex-grow">
        <div key={`${currentPage}-${selectedProduct?.id}`} className="page-transition">
          {renderPage()}
        </div>
      </main>
      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cart}
        removeFromCart={removeFromCart}
        updateQuantity={updateQuantity}
        proceedToCheckout={proceedToCheckout}
      />
      <Footer navigate={navigate} />
    </div>
  );
};

export default App;