import type { Product, Category, Testimonial } from './types';

export const NAV_LINKS = [
  { name: 'Home', page: 'Home' },
  { name: 'Shop', page: 'Shop' },
  { name: 'Our Story', page: 'OurStory' },
  { name: 'Contact Us', page: 'ContactUs' },
];

export const BEST_SELLING_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Aura',
    price: '150 AED',
    imageUrl: 'media/New/AU.png',
    description: 'A captivating and ethereal fragrance that combines floral notes with a hint of musk, creating a truly unforgettable scent experience. Perfect for day or evening wear.',
    categoryId: 1,
  },
  {
    id: 2,
    name: 'Oud Kalemat',
    price: '200 AED',
    imageUrl: 'media/New/OK.png',
    description: 'A rich and opulent scent featuring the finest agarwood (oud), blended with amber and spices. Oud Kalemat is a statement of luxury and sophistication.',
    categoryId: 1,
  },
  {
    id: 3,
    name: 'Misk Muattar Kalemat',
    price: '180 AED',
    imageUrl: 'media/New/MM.png',
    description: 'Experience the traditional art of Bakhoor with these scented woodchips. Infused with the signature Kalemat fragrance, it fills your home with a warm and inviting aroma.',
    categoryId: 2,
  },
  {
    id: 4,
    name: 'Air Freshener Kalemat',
    price: '75 AED',
    imageUrl: 'media/New/fragrance2.png',
    description: 'Bring the luxurious scent of Kalemat to your home or car. This premium air freshener eliminates odors and provides a long-lasting, elegant fragrance.',
    categoryId: 3,
  },
];

export const NEW_ARRIVALS: Product[] = [
  {
    id: 5,
    name: 'Royal Mirage',
    price: '160 AED',
    imageUrl: 'media/New/Roud.png',
    description: 'A majestic blend of citrus top notes with a heart of jasmine and rose, grounded by a woody base. Royal Mirage is a fragrance fit for royalty.',
    categoryId: 1,
  },
  {
    id: 6,
    name: 'Oud Bukhoor',
    price: '220 AED',
    imageUrl: 'media/New/Bukhoor.png',
    description: 'Premium quality oud wood chips that release a deeply aromatic and calming smoke when burned. Ideal for special occasions or creating a tranquil atmosphere.',
    categoryId: 2,
  },
  {
    id: 7,
    name: 'Musk Muattar',
    price: '190 AED',
    imageUrl: 'media/New/Musk.png',
    description: 'A warm and sensual fragrance that combines rich amber with sweet vanilla and a touch of sandalwood. Amber Romance is alluring and comforting.',
    categoryId: 1,
  },
  {
    id: 8,
    name: 'Desert Bloom',
    price: '175 AED',
    imageUrl: 'media/New/DB.png', // Placeholder
    description: 'A unique fragrance inspired by the rare flowers that blossom in the desert. It features delicate floral notes with a hint of earthy tones, capturing the magic of the desert.',
    categoryId: 1,
  },
];

export const CATEGORIES: Category[] = [
  {
    id: 1,
    name: 'Concentrated Perfume Oil',
    imageUrl: 'media/New/Oil.png',
  },
  {
    id: 2,
    name: 'Bakhoor & Oud Muattar',
    imageUrl: 'media/New/Oud.png',
  },
  {
    id: 3,
    name: 'Air Freshener',
    imageUrl: 'media/New/fragrance.png',
  },
];

export const TESTIMONIALS: Testimonial[] = [
    {
        id: 1,
        quote: "The scents are absolutely divine and last all day. I always get compliments whenever I wear Aura. Truly a masterpiece of perfumery.",
        author: "Fatima A."
    },
    {
        id: 2,
        quote: "Al Haq Fragrances has become my go-to for luxury scents. The quality is unmatched, and the packaging is beautiful. Highly recommend Oud Kalemat!",
        author: "Yusuf K."
    },
    {
        id: 3,
        quote: "I'm in love with the Bakhoor collection. It makes my home feel so warm and inviting. The aroma is rich and authentic. Will definitely buy again.",
        author: "Aisha B."
    }
];