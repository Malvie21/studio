
import { MenuItem, Category } from '@/types/food';
import { PlaceHolderImages } from './placeholder-images';

export const CATEGORIES: Category[] = ['All', 'Burgers', 'Pizza', 'Sushi', 'Salads', 'Mexican', 'Desserts', 'Drinks'];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'The Flavor King Burger',
    description: 'Double beef patty, aged cheddar, caramelized onions, and secret Flavor sauce.',
    price: 15.99,
    category: 'Burgers',
    imageUrl: PlaceHolderImages.find(i => i.id === 'hero-food')?.imageUrl || '',
    imageHint: 'gourmet burger'
  },
  {
    id: '2',
    name: 'Margherita Dream',
    description: 'Fresh mozzarella, San Marzano tomatoes, and organic basil on a sourdough crust.',
    price: 13.50,
    category: 'Pizza',
    imageUrl: PlaceHolderImages.find(i => i.id === 'pizza-margherita')?.imageUrl || '',
    imageHint: 'margherita pizza'
  },
  {
    id: '3',
    name: 'Zen Sushi Platter',
    description: 'Chef\'s selection of 12 premium pieces including bluefin tuna and atlantic salmon.',
    price: 24.00,
    category: 'Sushi',
    imageUrl: PlaceHolderImages.find(i => i.id === 'sushi-platter')?.imageUrl || '',
    imageHint: 'sushi platter'
  },
  {
    id: '4',
    name: 'Harvest Garden Salad',
    description: 'Spring mix, heirloom tomatoes, cucumber, feta, and toasted walnuts with balsamic.',
    price: 11.25,
    category: 'Salads',
    imageUrl: PlaceHolderImages.find(i => i.id === 'garden-salad')?.imageUrl || '',
    imageHint: 'garden salad'
  },
  {
    id: '5',
    name: 'Street Style Tacos',
    description: 'Three tacos with slow-roasted pork, pineapple salsa, and fresh cilantro.',
    price: 12.00,
    category: 'Mexican',
    imageUrl: PlaceHolderImages.find(i => i.id === 'tacos-al-pastor')?.imageUrl || '',
    imageHint: 'mexican tacos'
  },
  {
    id: '6',
    name: 'Midnight Lava Cake',
    description: 'Rich dark chocolate cake with a molten center, served with vanilla bean ice cream.',
    price: 8.50,
    category: 'Desserts',
    imageUrl: PlaceHolderImages.find(i => i.id === 'chocolate-lava-cake')?.imageUrl || '',
    imageHint: 'chocolate cake'
  },
  {
    id: '7',
    name: 'Caramel Cloud Iced Latte',
    description: 'Cold-brewed espresso with frothy milk and artisanal caramel syrup.',
    price: 5.75,
    category: 'Drinks',
    imageUrl: PlaceHolderImages.find(i => i.id === 'iced-latte')?.imageUrl || '',
    imageHint: 'iced latte'
  }
];
