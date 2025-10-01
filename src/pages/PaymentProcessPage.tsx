import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '@/components/Layout/MainLayout';
import { Header } from '@/components/Layout/Header';
import { useOrderStore } from '@/store/orderStore';
import { usePaymentStore } from '@/store/paymentStore';
import { useCartStore } from '@/store/cartStore';
import { TossPayProcess } from '@/components/Payment/TossPayProcess';
import { CardPayProcess } from '@/components/Payment/CardPayProcess';
import { SimplePayProcess } from '@/components/Payment/SimplePayProcess';
import { mockApi } from '@/mocks/api';
import { PAYMENT_PROCESSING_DELAY_MS } from '@/constants/config';

export function PaymentProcessPage() {
  const navigate = useNavigate();
  const { currentOrder } = useOrderStore();
  const { selectedMethod, createPayment, updatePaymentStatus, currentPayment } = usePaymentStore();
  const { clearCart } = useCartStore();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // 주문이나 결제 수단이 없으면 리다이렉트
    if (!currentOrder || !selectedMethod) {
      navigate('/');
      return;
    }

    // 결제 시작
    createPayment(currentOrder.id, currentOrder.finalAmount);
  }, [currentOrder, selectedMethod, createPayment, navigate]);

  useEffect(() => {
    // 결제 처리
    if (!currentPayment || currentPayment.status !== 'pending') {
      return;
    }

    const processPayment = async () => {
      try {
        updatePaymentStatus('processing');
        
        // Mock 결제 처리
        const result = await mockApi.processPayment(
          currentPayment.orderId,
          currentPayment.method,
          currentPayment.amount
        );

        await new Promise(resolve => setTimeout(resolve, PAYMENT_PROCESSING_DELAY_MS));

        if (result.success) {
          updatePaymentStatus('completed');
          clearCart(); // 장바구니 비우기
          
          // 완료 페이지로 이동
          setTimeout(() => {
            navigate('/complete');
          }, 1000);
        } else {
          updatePaymentStatus('failed');
          setError(result.errorMessage || '결제에 실패했습니다.');
        }
      } catch (err) {
        updatePaymentStatus('failed');
        setError('결제 처리 중 오류가 발생했습니다.');
      }
    };

    processPayment();
  }, [currentPayment, updatePaymentStatus, clearCart, navigate]);

  const handleRetry = () => {
    setError(null);
    if (currentOrder && selectedMethod) {
      createPayment(currentOrder.id, currentOrder.finalAmount);
    }
  };

  const handleCancel = () => {
    navigate('/payment');
  };

  if (!currentOrder || !selectedMethod) {
    return null;
  }

  // 에러 화면
  if (error) {
    return (
      <MainLayout>
        <Header />
        <div className="flex-1 flex items-center justify-center bg-toss-background">
          <div className="text-center">
            <div className="text-8xl mb-6">❌</div>
            <h2 className="text-3xl font-bold text-toss-text-primary mb-4">
              결제 실패
            </h2>
            <p className="text-lg text-toss-text-secondary mb-8">{error}</p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={handleCancel}
                className="px-8 h-14 bg-gray-100 text-toss-text-primary font-bold text-lg rounded-xl
                           hover:bg-gray-200 transition-all duration-200"
              >
                취소
              </button>
              <button
                onClick={handleRetry}
                className="px-8 h-14 bg-toss-blue text-white font-bold text-lg rounded-xl
                           hover:bg-blue-600 transition-all duration-200"
              >
                다시 시도
              </button>
            </div>
          </div>
        </div>
      </MainLayout>
    );
  }

  // 결제 수단별 화면
  const renderPaymentProcess = () => {
    switch (selectedMethod) {
      case 'toss':
        return <TossPayProcess amount={currentOrder.finalAmount} onCancel={handleCancel} />;
      case 'card':
        return <CardPayProcess amount={currentOrder.finalAmount} onCancel={handleCancel} />;
      case 'naver':
      case 'kakao':
      case 'samsung':
        return <SimplePayProcess method={selectedMethod} amount={currentOrder.finalAmount} onCancel={handleCancel} />;
      default:
        return null;
    }
  };

  return (
    <MainLayout>
      <Header />
      {renderPaymentProcess()}
    </MainLayout>
  );
}

