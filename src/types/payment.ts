export type PaymentMethod = 'toss' | 'card' | 'naver' | 'kakao' | 'samsung';

export interface Payment {
  id: string;
  orderId: string;
  method: PaymentMethod;
  amount: number;
  status: PaymentStatus;
  createdAt: Date;
}

export type PaymentStatus = 'pending' | 'processing' | 'completed' | 'failed';

export interface PaymentResult {
  success: boolean;
  paymentId?: string;
  errorMessage?: string;
}

