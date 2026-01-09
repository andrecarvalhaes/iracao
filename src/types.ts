export interface Product {
  id: string;
  name: string;
  brand: string;
  weight: string;
  price: number;
  image: string;
  description: string;
  rating: number;
  category: 'dog' | 'cat' | 'bird' | 'fish';
  inStock: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface RecurringPurchase {
  frequency: 'weekly' | 'biweekly' | 'monthly';
  nextDelivery: Date;
  active: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'preparing' | 'delivering' | 'delivered' | 'cancelled';
  createdAt: Date;
  address: string;
  paymentMethod: string;
  recurring?: RecurringPurchase;
  customerName: string;
  customerPhone: string;
}

export type ViewMode = 'customer' | 'delivery';
