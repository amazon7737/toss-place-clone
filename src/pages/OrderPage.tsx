import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '@/components/Layout/MainLayout';
import { Header } from '@/components/Layout/Header';
import { useCartStore } from '@/store/cartStore';
import { useOrderStore } from '@/store/orderStore';
import { FiChevronLeft } from 'react-icons/fi';

export function OrderPage() {
  const navigate = useNavigate();
  const { items, getTotalPrice, getTotalItemCount } = useCartStore();
  const { createOrder } = useOrderStore();

  const totalAmount = getTotalPrice();
  const discountAmount = 0; // Mock: 할인 없음
  const finalAmount = totalAmount - discountAmount;
  const totalItemCount = getTotalItemCount();

  useEffect(() => {
    // 장바구니가 비어있으면 메인 페이지로 리다이렉트
    if (items.length === 0) {
      navigate('/');
    }
  }, [items, navigate]);

  const handleBack = () => {
    navigate('/');
  };

  const handleProceedToPayment = () => {
    // 주문 생성
    createOrder({
      items,
      totalAmount,
      discountAmount,
      finalAmount,
    });
    
    // 결제 수단 선택 페이지로 이동
    navigate('/payment');
  };

  const formattedTotalAmount = totalAmount.toLocaleString('ko-KR');
  const formattedDiscountAmount = discountAmount.toLocaleString('ko-KR');
  const formattedFinalAmount = finalAmount.toLocaleString('ko-KR');

  return (
    <MainLayout>
      <Header />
      
      <div className="flex-1 flex flex-col overflow-hidden bg-toss-background">
        {/* 상단 헤더 */}
        <div className="bg-white border-b border-toss-border px-8 py-6">
          <div className="flex items-center gap-4">
            <button
              onClick={handleBack}
              className="w-12 h-12 flex items-center justify-center rounded-xl
                         hover:bg-gray-100 transition-colors"
              aria-label="이전"
            >
              <FiChevronLeft size={24} className="text-toss-text-primary" />
            </button>
            <h1 className="text-2xl font-bold text-toss-text-primary">주문 확인</h1>
          </div>
        </div>

        {/* 주문 내역 */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto p-8">
            {/* 주문 상품 목록 */}
            <div className="bg-white rounded-2xl p-8 mb-6">
              <h2 className="text-xl font-bold text-toss-text-primary mb-6">
                주문 상품 ({totalItemCount}개)
              </h2>
              
              <div className="space-y-4">
                {items.map((item) => {
                  const formattedPrice = item.product.price.toLocaleString('ko-KR');
                  const formattedSubtotal = item.subtotal.toLocaleString('ko-KR');
                  
                  return (
                    <div
                      key={item.product.id}
                      className="flex items-center justify-between py-4 border-b border-toss-border last:border-b-0"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        <div>
                          <h3 className="font-semibold text-toss-text-primary mb-1">
                            {item.product.name}
                          </h3>
                          <p className="text-sm text-toss-text-secondary">
                            {formattedPrice}원 × {item.quantity}개
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg text-toss-text-primary">
                          {formattedSubtotal}원
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 결제 금액 */}
            <div className="bg-white rounded-2xl p-8">
              <h2 className="text-xl font-bold text-toss-text-primary mb-6">
                결제 금액
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-toss-text-secondary">상품 금액</span>
                  <span className="font-semibold text-toss-text-primary">
                    {formattedTotalAmount}원
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-toss-text-secondary">할인 금액</span>
                  <span className="font-semibold text-toss-error">
                    -{formattedDiscountAmount}원
                  </span>
                </div>
                
                <div className="h-px bg-toss-border my-4" />
                
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-toss-text-primary">
                    최종 결제 금액
                  </span>
                  <span className="text-3xl font-bold text-toss-blue">
                    {formattedFinalAmount}원
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 하단 버튼 */}
        <div className="bg-white border-t border-toss-border p-8">
          <div className="max-w-4xl mx-auto flex gap-4">
            <button
              onClick={handleBack}
              className="flex-1 h-16 bg-gray-100 text-toss-text-primary font-bold text-lg rounded-xl
                         hover:bg-gray-200 active:scale-[0.98] transition-all duration-200"
            >
              이전
            </button>
            <button
              onClick={handleProceedToPayment}
              className="flex-[2] h-16 bg-toss-blue text-white font-bold text-lg rounded-xl
                         hover:bg-blue-600 active:scale-[0.98] transition-all duration-200"
            >
              결제하기
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

