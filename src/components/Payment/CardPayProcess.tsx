interface CardPayProcessProps {
  amount: number;
  onCancel: () => void;
}

export function CardPayProcess({ amount, onCancel }: CardPayProcessProps) {
  const formattedAmount = amount.toLocaleString('ko-KR');

  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-toss-background p-8">
      <div className="bg-white rounded-3xl p-12 max-w-2xl w-full text-center shadow-lg">
        <div className="text-8xl mb-6">💳</div>
        <h2 className="text-3xl font-bold text-toss-text-primary mb-4">
          카드를 단말기에 넣어주세요
        </h2>
        <p className="text-lg text-toss-text-secondary mb-8">
          IC 카드는 삽입, NFC 카드는 터치해주세요
        </p>

        {/* 카드 리더기 애니메이션 */}
        <div className="mb-12">
          <div className="relative w-64 h-40 mx-auto bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl shadow-xl">
            {/* 카드 슬롯 */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-48 h-8 bg-black rounded-lg flex items-center justify-center">
              <div className="w-44 h-6 bg-gray-700 rounded animate-pulse" />
            </div>
            {/* NFC 마크 */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white text-4xl opacity-50">
              📡
            </div>
          </div>
        </div>

        {/* 금액 */}
        <div className="mb-8">
          <p className="text-toss-text-secondary mb-2">결제 금액</p>
          <p className="text-4xl font-bold text-toss-blue">{formattedAmount}원</p>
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
          <p className="ml-2 text-toss-text-secondary">카드 인식 대기 중...</p>
        </div>
      </div>
    </div>
  );
}

