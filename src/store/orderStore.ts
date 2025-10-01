import { create } from 'zustand';
import { Order, OrderStatus } from '@/types/order';

interface OrderStore {
  currentOrder: Order | null;
  createOrder: (order: Omit<Order, 'id' | 'createdAt' | 'status'>) => void;
  updateOrderStatus: (status: OrderStatus) => void;
  clearOrder: () => void;
}

export const useOrderStore = create<OrderStore>((set) => ({
  currentOrder: null,

  createOrder: (orderData) => {
    const order: Order = {
      ...orderData,
      id: `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date(),
      status: 'pending',
    };
    set({ currentOrder: order });
  },

  updateOrderStatus: (status) => {
    set((state) => {
      if (!state.currentOrder) return state;
      return {
        currentOrder: {
          ...state.currentOrder,
          status,
        },
      };
    });
  },

  clearOrder: () => {
    set({ currentOrder: null });
  },
}));

