import type { ImageSourcePropType } from 'react-native';

export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  { id: 'notebook', categoryId: 'stationery', name: 'Lecture Notebook', price: 89, quantity: '1 book · 120 pages', image: 'notebook.jpg' },
  { id: 'pens', categoryId: 'stationery', name: 'Blue Gel Pens', price: 45, quantity: 'Pack of 2', image: 'pens.jpg' },
  { id: 'trail-mix', categoryId: 'snacks', name: 'Library Trail Mix', price: 65, quantity: '80 g', image: 'trail-mix.jpg' },
  { id: 'crackers', categoryId: 'snacks', name: 'Baked Crackers', price: 40, quantity: '60 g', image: 'crackers.jpg' },
  { id: 'bottle', categoryId: 'drinkware', name: 'Steel Water Bottle', price: 349, quantity: '750 mL', image: 'bottle.jpg' },
  { id: 'mug', categoryId: 'drinkware', name: 'Campus Travel Mug', price: 279, quantity: '350 mL', image: 'mug.jpg' },
  { id: 'lamp', categoryId: 'dorm', name: 'Clamp Desk Lamp', price: 599, quantity: '1 lamp', image: 'lamp.jpg' },
  { id: 'laundry-bag', categoryId: 'dorm', name: 'Striped Laundry Bag', price: 199, quantity: '1 bag · 35 L', image: 'laundry-bag.jpg' },
];

export const productImages: Record<string, ImageSourcePropType> = {
  'notebook.jpg': require('../../assets/products/notebook.jpg'),
  'pens.jpg': require('../../assets/products/pens.jpg'),
  'trail-mix.jpg': require('../../assets/products/trail-mix.jpg'),
  'crackers.jpg': require('../../assets/products/crackers.jpg'),
  'bottle.jpg': require('../../assets/products/bottle.jpg'),
  'mug.jpg': require('../../assets/products/mug.jpg'),
  'lamp.jpg': require('../../assets/products/lamp.jpg'),
  'laundry-bag.jpg': require('../../assets/products/laundry-bag.jpg'),
};
