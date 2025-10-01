import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '@/components/Layout/MainLayout';
import { Header } from '@/components/Layout/Header';
import { Receipt } from '@/components/Order/Receipt';
import { useOrderStore } from '@/store/orderStore';
import { usePaymentStore } from '@/store/paymentStore';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale/ko';
import { AUTO_REDIRECT_DELAY_MS } from '@/constants/config';

export function CompletePage() {
  const navigate = useNavigate();
  const { currentOrder, clearOrder } = useOrderStore();
  const { currentPayment, clearPayment } = usePaymentStore();
  const [showReceipt, setShowReceipt] = useState(false);
  const [timeLeft, setTimeLeft] = useState(Math.floor(AUTO_REDIRECT_DELAY_MS / 1000));

  useEffect(() => {
    // 주문이나 결제 정보가 없으면 메인 페이지로 리다이렉트
    if (!currentOrder || !currentPayment) {
      navigate('/');
      return;
    }

    // 자동 홈 복귀 타이머
    const redirectTimer = setTimeout(() => {
      handleGoHome();
    }, AUTO_REDIRECT_DELAY_MS);

    // 카운트다운 타이머
    const countdownTimer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(countdownTimer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearTimeout(redirectTimer);
      clearInterval(countdownTimer);
    };
  }, [currentOrder, currentPayment, navigate]);

  const handleGoHome = () => {
    clearOrder();
    clearPayment();
    navigate('/');
  };

  const handleShowReceipt = () => {
    setShowReceipt(true);
  };

  const handleCloseReceipt = () => {
    setShowReceipt(false);
  };

  if (!currentOrder || !currentPayment) {
    return null;
  }

  const formattedDate = format(currentOrder.createdAt, 'yyyy년 M월 d일 (eee) HH:mm', { locale: ko });
  const formattedAmount = currentOrder.finalAmount.toLocaleString('ko-KR');

  return (
    <MainLayout>
      <Header />
      
      <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-b from-toss-background to-blue-50 p-8">
        <div className="bg-white rounded-3xl p-12 max-w-2xl w-full text-center shadow-2xl">
          {/* 성공 애니메이션 */}
          <div className="mb-8">
            <div className="inline-block animate-bounce">
              <div className="w-32 h-32 bg-toss-success rounded-full flex items-center justify-center mx-auto">
                <span className="text-white text-7xl">✓</span>
              </div>
            </div>
          </div>

          {/* 완료 메시지 */}
          <h1 className="text-4xl font-bold text-toss-text-primary mb-4">
            주문이 완료되었습니다
          </h1>
          <p className="text-lg text-toss-text-secondary mb-12">
            감사합니다. 맛있게 드세요! 😊
          </p>

          {/* 주문 정보 */}
          <div className="bg-toss-background rounded-2xl p-8 mb-8">
            <div className="grid grid-cols-2 gap-6 text-left">
              <div>
                <p className="text-sm text-toss-text-secondary mb-2">주문번호</p>
                <p className="text-xl font-bold text-toss-text-primary font-mono">
                  {currentOrder.id.split('-')[1]}
                </p>
              </div>
              <div>
                <p className="text-sm text-toss-text-secondary mb-2">결제 금액</p>
                <p className="text-xl font-bold text-toss-blue">
                  {formattedAmount}원
                </p>
              </div>
              <div className="col-span-2">
                <p className="text-sm text-toss-text-secondary mb-2">주문 일시</p>
                <p className="text-base font-semibold text-toss-text-primary">
                  {formattedDate}
                </p>
              </div>
            </div>
          </div>

          {/* 버튼 */}
          <div className="flex gap-4 mb-8">
            <button
              onClick={handleShowReceipt}
              className="flex-1 h-14 bg-toss-blue text-white font-bold text-lg rounded-xl
                         hover:bg-blue-600 active:scale-[0.98] transition-all duration-200"
            >
              영수증 보기
            </button>
            <button
              onClick={handleGoHome}
              className="flex-1 h-14 bg-gray-100 text-toss-text-primary font-bold text-lg rounded-xl
                         hover:bg-gray-200 active:scale-[0.98] transition-all duration-200"
            >
              처음으로
            </button>
          </div>

          {/* 자동 홈 복귀 안내 */}
          <p className="text-sm text-toss-text-secondary">
            {timeLeft}초 후 자동으로 처음 화면으로 이동합니다
          </p>
        </div>
      </div>

      {/* 영수증 모달 */}
      {showReceipt && (
        <Receipt
          order={currentOrder}
          payment={currentPayment}
          onClose={handleCloseReceipt}
        />
      )}
    </MainLayout>
  );
}

