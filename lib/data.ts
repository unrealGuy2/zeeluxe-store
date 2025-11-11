// 1. No change to the 'type'
export type Product = {
  id: string;
  name: string;
  price: string;
  images: string[];
  description: string;
};

// 2. Update all image paths to use .jpeg
export const products: Product[] = [
  {
    id: '1',
    name: 'Classic Bead Bracelet',
    price: '₦15,000',
    images: [
      '/images/bracelet-1.jpeg',
      '/images/bracelet-2.jpeg',
      '/images/bracelet-3.jpeg',
      '/images/bracelet-4.jpeg'
    ],
    description: 'A beautiful, handcrafted bead bracelet made with premium materials. Perfect for any occasion.'
  },
  {
    id: '2',
    name: 'Zeeluxe Snapback',
    price: '₦22,000',
    images: [
      '/images/snapback-1.jpeg',
      '/images/snapback-2.jpeg',
      '/images/snapback-3.jpeg',
      '/images/snapback-4.jpeg'
    ],
    description: 'Our signature Zeeluxe snapback cap. Features a high-quality embroidered logo and a comfortable fit.'
  },
  {
    id: '3',
    name: 'Waist Beads (Gold)',
    price: '₦18,500',
    images: [
      '/images/waistbeads-1.jpeg',
      '/images/waistbeads-2.jpeg',
      '/images/waistbeads-3.jpeg',
      '/images/waistbeads-4.jpeg'
    ],
    description: 'Elegant gold-toned waist beads, designed to add a touch of sparkle and story to your style.'
  },
  {
    id: '4',
    name: 'Classic Dad Hat',
    price: '₦19,000',
    images: [
      '/images/dadhat-1.jpeg',
      '/images/dadhat-2.jpeg',
      '/images/dadhat-3.jpeg',
      '/images/dadhat-4.jpeg'
    ],
    description: 'A timeless and comfortable dad hat in a neutral color. Easy to pair with any outfit.'
  },
];