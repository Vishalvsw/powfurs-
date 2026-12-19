import clothingImage from "../assets/images/product_pet_clothing_1792649046033.jpg";
import groomingImage from "../assets/images/product_pet_grooming_1792649046383.jpg";
import accessoriesImage from "../assets/images/product_pet_accessories_1792649046805.jpg";
import toysImage from "../assets/images/product_pet_toys_1792649048598.jpg";
/**
 * Pawfurrs Brand Data and Configuration
 * "Spoiling Pets Since Day 1."
 */

export interface ProductCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
  highlights: string[];
  whatsappMessage: string;
}

export interface ComboItem {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  iconName: string;
}

export const BRAND_CONFIG = {
  name: 'PAWFURRS',
  tagline: 'Spoiling Pets Since Day 1.',
  eyebrow: 'A LITTLE MORE LOVE FOR EVERY PAW',
  // Official WhatsApp business number (without spaces or plus sign for wa.me API)
  whatsappNumber: '9019070425', 
  displayWhatsappNumber: '+91 9019070425'  +  ' +91 6364030338',
  phone: '+91 9019070425',
  email: 'vinaykamble068@gmail.com',
  location: '1st Cross, Old Managammanapalya Road, 560068 Bangalore',
  social: {
    instagram: 'https://www.instagram.com/pawf_urrs/',
    facebook: 'https://facebook.com/pawfurrs',
    youtube: 'https://youtube.com/@pawfurrs',
  },
  colors: {
    ivory: '#FFF9F2',
    forestGreen: '#244A3B',
    softSage: '#C8D8C0',
    mutedPeach: '#F4B9A6',
    charcoal: '#292B28',
    white: '#FFFFFF',
  },
};

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'clothing',
    title: 'Pet Clothing',
    subtitle: 'Comfort & Style',
    description: 'Comfortable and stylish clothing designed to make your pet feel special.',
    image: clothingImage,
    alt: 'Happy dog wearing cozy stylish beige and forest green knitted pet sweater',
    highlights: ['Soft breathable yarns', 'Non-restrictive ergonomic fit', 'Gentle on sensitive coats'],
    whatsappMessage: "Hi Pawfurrs! I'm interested in Pet Clothing and would like to know more about the available styles and sizing.",
  },
  {
    id: 'grooming',
    title: 'Pet Grooming',
    subtitle: 'Daily Care & Wellness',
    description: 'Everyday grooming essentials to help keep your pet clean, comfortable and cared for.',
    image: groomingImage,
    alt: 'Premium natural bamboo pet brush, stainless comb, and organic soothing paw balm',
    highlights: ['Natural bamboo & gentle bristles', 'Smooth deshedding action', 'Skin-friendly organic balms'],
    whatsappMessage: "Hi Pawfurrs! I'm interested in Pet Grooming essentials and would like to know more about product details.",
  },
  {
    id: 'accessories',
    title: 'Pet Accessories',
    subtitle: 'Everyday Convenience',
    description: 'Thoughtful accessories that bring convenience and style to everyday pet life.',
    image: accessoriesImage,
    alt: 'Sage green pet collar with solid brass hardware and matching braided leash',
    highlights: ['Supple durable materials', 'Rust-resistant brass hardware', 'Comfort-padded inner lining'],
    whatsappMessage: "Hi Pawfurrs! I'm interested in Pet Accessories and would like to know more about sizes and colors.",
  },
  {
    id: 'toys',
    title: 'Pet Toys',
    subtitle: 'Play & Engagement',
    description: 'Fun and engaging toys to keep your furry companions curious, active and entertained.',
    image: toysImage,
    alt: 'Safe modern pet toys including cotton chew rope, textured rubber ball, and plush lion',
    highlights: ['Pet-safe chew-resistant textures', 'Engaging interactive play', 'Mental stimulation'],
    whatsappMessage: "Hi Pawfurrs! I'm interested in Pet Toys and would like to know more about suitable options for my pet.",
  },
];

export const COMBO_ITEMS: ComboItem[] = [
  {
    id: 'combo-1',
    number: '01',
    category: 'Style',
    title: '1 Pet Clothing Item',
    description: 'Thoughtfully tailored apparel designed for effortless comfort, warm hugs, and everyday charm.',
    iconName: 'Shirt',
  },
  {
    id: 'combo-2',
    number: '02',
    category: 'Care',
    title: '1 Pet Grooming Item',
    description: 'Boutique grooming essential crafted to nurture a clean, smooth, healthy coat and pampered paws.',
    iconName: 'Sparkles',
  },
  {
    id: 'combo-3',
    number: '03',
    category: 'Daily',
    title: '1 Pet Accessory',
    description: 'Durable and elegant accessory built to accompany every daily stroll and park adventure.',
    iconName: 'Compass',
  },
  {
    id: 'combo-4',
    number: '04',
    category: 'Play',
    title: '1 Pet Toy',
    description: 'Carefully curated interactive toy to spark joyful zoomies, bonding play, and active curiosity.',
    iconName: 'Smile',
  },
];

export const WHY_PAWFURRS_FEATURES = [
  {
    id: 'quality',
    title: 'Quality',
    description: 'Products selected with quality and usability in mind.',
    accent: '#244A3B',
  },
  {
    id: 'comfort',
    title: 'Comfort',
    description: 'Pet-friendly products designed around comfort.',
    accent: '#C8D8C0',
  },
  {
    id: 'care',
    title: 'Care',
    description: 'Everyday essentials to support thoughtful pet care.',
    accent: '#F4B9A6',
  },
  {
    id: 'fun',
    title: 'Fun',
    description: 'Toys and accessories that make everyday life more enjoyable for pets.',
    accent: '#244A3B',
  },
];

/**
 * Builds a direct, standard WhatsApp chat link with URL-encoded message
 */
export function buildWhatsAppLink(message: string, customNumber?: string): string {
  const number = (customNumber || BRAND_CONFIG.whatsappNumber).replace(/[^\d]/g, '');
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${number}?text=${encodedText}`;
}
