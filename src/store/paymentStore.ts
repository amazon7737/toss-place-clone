import { create } from 'zustand';
import { Payment, PaymentMethod, PaymentStatus } from '@/types/payment';

interface PaymentStore {
  selectedMethod: PaymentMethod | null;
  currentPayment: Payment | null;
  isProcessing: boolean;
  setPaymentMethod: (method: PaymentMethod) => void;
  createPayment: (orderId: string, amount: number) => void;
  updatePaymentStatus: (status: PaymentStatus) => void;
  clearPayment: () => void;
}

export const usePaymentStore = create<PaymentStore>((set) => ({
  selectedMethod: null,
  currentPayment: null,
  isProcessing: false,

  setPaymentMethod: (method) => {
    set({ selectedMethod: method });
  },

  createPayment: (orderId, amount) => {
    set((state) => {
      if (!state.selectedMethod) return state;
      
      const payment: Payment = {
        id: `PAY-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        orderId,
        method: state.selectedMethod,
        amount,
        status: 'pending',
        createdAt: new Date(),
      };
      
      return {
        currentPayment: payment,
        isProcessing: true,
      };
    });
  },

  updatePaymentStatus: (status) => {
    set((state) => {
      if (!state.currentPayment) return state;
      return {
        currentPayment: {
          ...state.currentPayment,
          status,
        },
        isProcessing: status === 'processing',
      };
    });
  },

  clearPayment: () => {
    set({
      selectedMethod: null,
      currentPayment: null,
      isProcessing: false,
    });
  },
}));

