import { Product } from './product';

export interface CartItem {
  product: Product;
  quantity: number;
  subtotal: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number;
  discountAmount: number;
  finalAmount: number;
  createdAt: Date;
  status: OrderStatus;
}

export type OrderStatus = 'pending' | 'processing' | 'completed' | 'failed';

