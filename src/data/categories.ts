import type { ImageSourcePropType } from 'react-native';

export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  { id: 'stationery', name: 'Stationery', image: 'stationery.jpg' },
  { id: 'snacks', name: 'Study Snacks', image: 'snacks.jpg' },
  { id: 'drinkware', name: 'Bottles & Mugs', image: 'drinkware.jpg' },
  { id: 'dorm', name: 'Dorm Essentials', image: 'dorm.jpg' },
];

export const categoryImages: Record<string, ImageSourcePropType> = {
  'stationery.jpg': require('../../assets/categories/stationery.jpg'),
  'snacks.jpg': require('../../assets/categories/snacks.jpg'),
  'drinkware.jpg': require('../../assets/categories/drinkware.jpg'),
  'dorm.jpg': require('../../assets/categories/dorm.jpg'),
};
