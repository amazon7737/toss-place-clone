import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '@/components/Layout/MainLayout';
import { Header } from '@/components/Layout/Header';
import { PaymentMethodSelector } from '@/components/Payment/PaymentMethodSelector';
import { useOrderStore } from '@/store/orderStore';
import { usePaymentStore } from '@/store/paymentStore';
import { FiChevronLeft } from 'react-icons/fi';

export function PaymentPage() {
  const navigate = useNavigate();
  const { currentOrder } = useOrderStore();
  const { selectedMethod, setPaymentMethod } = usePaymentStore();

  useEffect(() => {
    // 주문이 없으면 메인 페이지로 리다이렉트
    if (!currentOrder) {
      navigate('/');
    }
  }, [currentOrder, navigate]);

  const handleBack = () => {
    navigate('/order');
  };

  const handleProceedToProcess = () => {
    if (selectedMethod) {
      navigate('/payment/process');
    }
  };

  if (!currentOrder) {
    return null;
  }

  const formattedAmount = currentOrder.finalAmount.toLocaleString('ko-KR');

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
            <h1 className="text-2xl font-bold text-toss-text-primary">결제 수단 선택</h1>
          </div>
        </div>

        {/* 결제 금액 표시 */}
        <div className="bg-toss-blue text-white py-8">
          <div className="max-w-4xl mx-auto px-8 text-center">
            <p className="text-lg mb-2">결제하실 금액</p>
            <p className="text-5xl font-bold">{formattedAmount}원</p>
          </div>
        </div>

        {/* 결제 수단 선택 */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto p-8">
            <PaymentMethodSelector
              selectedMethod={selectedMethod}
              onSelectMethod={setPaymentMethod}
            />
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
              onClick={handleProceedToProcess}
              disabled={!selectedMethod}
              className={`
                flex-[2] h-16 font-bold text-lg rounded-xl
                active:scale-[0.98] transition-all duration-200
                ${
                  selectedMethod
                    ? 'bg-toss-blue text-white hover:bg-blue-600'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }
              `}
            >
              {selectedMethod ? '결제 진행' : '결제 수단을 선택해주세요'}
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

