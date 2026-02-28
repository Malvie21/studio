
export type Category = 'All' | 'Burgers' | 'Pizza' | 'Sushi' | 'Salads' | 'Mexican' | 'Desserts' | 'Drinks';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  imageUrl: string;
  imageHint: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
  modifications?: string;
}

export interface Coupon {
  code: string;
  discountPercentage: number;
  description: string;
}

export type OrderStatus = 'processing' | 'preparing' | 'out-for-delivery' | 'ready-for-pickup' | 'delivered' | 'completed';

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  discount: number;
  status: OrderStatus;
  deliveryMethod: 'delivery' | 'pickup';
  address?: string;
  createdAt: Date;
}
