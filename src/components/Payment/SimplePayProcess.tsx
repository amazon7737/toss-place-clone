import { PaymentMethod } from '@/types/payment';

interface SimplePayProcessProps {
  method: PaymentMethod;
  amount: number;
  onCancel: () => void;
}

const paymentMethodInfo: Record<PaymentMethod, { icon: string; name: string; color: string }> = {
  toss: { icon: '💙', name: '토스페이', color: 'bg-blue-500' },
  card: { icon: '💳', name: '카드', color: 'bg-gray-500' },
  naver: { icon: '🟢', name: '네이버페이', color: 'bg-green-500' },
  kakao: { icon: '💛', name: '카카오페이', color: 'bg-yellow-400' },
  samsung: { icon: '📱', name: '삼성페이', color: 'bg-blue-600' },
};

export function SimplePayProcess({ method, amount, onCancel }: SimplePayProcessProps) {
  const formattedAmount = amount.toLocaleString('ko-KR');
  const info = paymentMethodInfo[method];

  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-toss-background p-8">
      <div className="bg-white rounded-3xl p-12 max-w-2xl w-full text-center shadow-lg">
        <div className="text-8xl mb-6">{info.icon}</div>
        <h2 className="text-3xl font-bold text-toss-text-primary mb-4">
          {info.name}로 결제하기
        </h2>
        <p className="text-lg text-toss-text-secondary mb-12">
          앱에서 결제를 진행해주세요
        </p>

        {/* 앱 아이콘 애니메이션 */}
        <div className="mb-12">
          <div className={`w-32 h-32 mx-auto ${info.color} rounded-3xl shadow-xl flex items-center justify-center animate-pulse`}>
            <span className="text-6xl filter brightness-150">{info.icon}</span>
          </div>
        </div>

        {/* 금액 */}
        <div className="mb-8">
          <p className="text-toss-text-secondary mb-2">결제 금액</p>
          <p className="text-4xl font-bold text-toss-blue">{formattedAmount}원</p>
        </div>

        {/* 안내 메시지 */}
        <div className="bg-toss-background rounded-xl p-6 mb-8">
          <p className="text-toss-text-secondary text-sm">
            📱 스마트폰에서 {info.name} 앱을 실행하여<br />
            결제 승인을 진행해주세요
          </p>
        </div>

        {/* 취소 버튼 */}
        <button
          onClick={onCancel}
          className="w-full h-14 bg-gray-100 text-toss-text-primary font-bold text-lg rounded-xl
                     hover:bg-gray-200 transition-all duration-200"
        >
          결제 취소
        </button>

        {/* 결제 진행 중 표시 */}
        <div className="mt-8 flex items-center justify-center gap-2">
          <div className="w-3 h-3 bg-toss-blue rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-3 h-3 bg-toss-blue rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-3 h-3 bg-toss-blue rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          <p className="ml-2 text-toss-text-secondary">결제 승인 대기 중...</p>
        </div>
      </div>
    </div>
  );
}

