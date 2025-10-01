import { Product, Category } from '@/types/product';
import { PaymentMethod, PaymentResult } from '@/types/payment';
import { mockProducts } from './products';
import { mockCategories } from './categories';

const NETWORK_DELAY_MS = 500;

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApi = {
  // 카테고리 목록 조회
  async getCategories(): Promise<Category[]> {
    await delay(NETWORK_DELAY_MS);
    return mockCategories;
  },

  // 상품 목록 조회
  async getProducts(): Promise<Product[]> {
    await delay(NETWORK_DELAY_MS);
    return mockProducts;
  },

  // 카테고리별 상품 조회
  async getProductsByCategory(categoryId: string): Promise<Product[]> {
    await delay(NETWORK_DELAY_MS);
    if (categoryId === 'all') {
      return mockProducts;
    }
    return mockProducts.filter(product => product.categoryId === categoryId);
  },

  // 상품 상세 조회
  async getProductById(productId: string): Promise<Product | undefined> {
    await delay(NETWORK_DELAY_MS);
    return mockProducts.find(product => product.id === productId);
  },

  // 결제 처리 (Mock)
  async processPayment(
    _orderId: string,
    _paymentMethod: PaymentMethod,
    _amount: number
  ): Promise<PaymentResult> {
    await delay(2000); // 결제 처리 시간 시뮬레이션

    // 90% 성공률
    const isSuccess = Math.random() > 0.1;

    if (isSuccess) {
      return {
        success: true,
        paymentId: `PAY-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      };
    } else {
      return {
        success: false,
        errorMessage: '결제에 실패했습니다. 다시 시도해주세요.',
      };
    }
  },
};
