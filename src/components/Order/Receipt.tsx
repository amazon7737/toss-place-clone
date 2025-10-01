import { Order } from '@/types/order';
import { Payment, PaymentMethod } from '@/types/payment';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale/ko';
import { FiX, FiPrinter } from 'react-icons/fi';

interface ReceiptProps {
  order: Order;
  payment: Payment;
  onClose: () => void;
}

const paymentMethodNames: Record<PaymentMethod, string> = {
  toss: '토스페이',
  card: '카드결제',
  naver: '네이버페이',
  kakao: '카카오페이',
  samsung: '삼성페이',
};

export function Receipt({ order, payment, onClose }: ReceiptProps) {
  const handlePrint = () => {
    window.print();
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const formattedDate = format(order.createdAt, 'yyyy-MM-dd HH:mm:ss', { locale: ko });
  const formattedTotalAmount = order.totalAmount.toLocaleString('ko-KR');
  const formattedDiscountAmount = order.discountAmount.toLocaleString('ko-KR');
  const formattedFinalAmount = order.finalAmount.toLocaleString('ko-KR');

  return (
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-8"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl">
        {/* 헤더 */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-toss-border">
          <h2 className="text-2xl font-bold text-toss-text-primary">영수증</h2>
          <div className="flex gap-2">
            <button
              onClick={handlePrint}
              className="w-12 h-12 flex items-center justify-center rounded-xl
                         hover:bg-gray-100 transition-colors"
              aria-label="인쇄"
            >
              <FiPrinter size={24} className="text-toss-text-primary" />
            </button>
            <button
              onClick={onClose}
              className="w-12 h-12 flex items-center justify-center rounded-xl
                         hover:bg-gray-100 transition-colors"
              aria-label="닫기"
            >
              <FiX size={24} className="text-toss-text-primary" />
            </button>
          </div>
        </div>

        {/* 영수증 내용 */}
        <div className="overflow-y-auto max-h-[calc(90vh-100px)] p-8">
          <div className="max-w-md mx-auto font-mono text-sm">
            {/* 매장 정보 */}
            <div className="text-center mb-8 pb-8 border-b-2 border-dashed border-gray-300">
              <h1 className="text-2xl font-bold mb-2">토스 플레이스</h1>
              <p className="text-toss-text-secondary">Toss Place Kiosk</p>
              <p className="text-toss-text-secondary mt-2">서울시 강남구 테헤란로 123</p>
              <p className="text-toss-text-secondary">Tel: 02-1234-5678</p>
            </div>

            {/* 주문 정보 */}
            <div className="mb-6">
              <div className="flex justify-between mb-2">
                <span className="text-toss-text-secondary">주문번호</span>
                <span className="font-bold">{order.id.split('-')[1]}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-toss-text-secondary">주문일시</span>
                <span>{formattedDate}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-toss-text-secondary">결제수단</span>
                <span>{paymentMethodNames[payment.method]}</span>
              </div>
            </div>

            {/* 구분선 */}
            <div className="border-t-2 border-dashed border-gray-300 my-6" />

            {/* 주문 상품 */}
            <div className="mb-6">
              <h3 className="font-bold mb-4 text-base">주문 내역</h3>
              {order.items.map((item) => {
                const formattedPrice = item.product.price.toLocaleString('ko-KR');
                const formattedSubtotal = item.subtotal.toLocaleString('ko-KR');
                
                return (
                  <div key={item.product.id} className="mb-4">
                    <div className="flex justify-between mb-1">
                      <span className="font-semibold">{item.product.name}</span>
                    </div>
                    <div className="flex justify-between text-toss-text-secondary pl-2">
                      <span>{formattedPrice}원 × {item.quantity}</span>
                      <span className="font-semibold">{formattedSubtotal}원</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 구분선 */}
            <div className="border-t-2 border-dashed border-gray-300 my-6" />

            {/* 결제 금액 */}
            <div className="mb-6">
              <div className="flex justify-between mb-3">
                <span className="text-toss-text-secondary">상품금액</span>
                <span>{formattedTotalAmount}원</span>
              </div>
              <div className="flex justify-between mb-3">
                <span className="text-toss-text-secondary">할인금액</span>
                <span className="text-toss-error">-{formattedDiscountAmount}원</span>
              </div>
              <div className="border-t border-gray-300 pt-3 mt-3">
                <div className="flex justify-between">
                  <span className="font-bold text-lg">총 결제금액</span>
                  <span className="font-bold text-lg text-toss-blue">{formattedFinalAmount}원</span>
                </div>
              </div>
            </div>

            {/* 구분선 */}
            <div className="border-t-2 border-dashed border-gray-300 my-6" />

            {/* 하단 안내 */}
            <div className="text-center text-toss-text-secondary text-xs">
              <p className="mb-2">이용해 주셔서 감사합니다</p>
              <p>Thank you for your purchase</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

