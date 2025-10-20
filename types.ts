export interface Product {
  id: number;
  name: string;
  price: string;
  imageUrl: string;
  description: string;
  categoryId: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Category {
  id: number;
  name: string;
  imageUrl: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
}

export interface ShippingInfo {
    name: string;
    email: string;
    address: string;
    phone: string;
}

export interface Order {
    shippingInfo: ShippingInfo;
    items: CartItem[];
    total: number;
}

export type Page = 'Home' | 'Shop' | 'OurStory' | 'ContactUs' | 'Checkout' | 'OrderConfirmation';