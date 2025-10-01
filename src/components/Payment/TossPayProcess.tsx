import { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { PAYMENT_QR_TIMEOUT_MS } from '@/constants/config';

interface TossPayProcessProps {
  amount: number;
  onCancel: () => void;
}

export function TossPayProcess({ amount, onCancel }: TossPayProcessProps) {
  const [timeLeft, setTimeLeft] = useState(Math.floor(PAYMENT_QR_TIMEOUT_MS / 1000));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formattedAmount = amount.toLocaleString('ko-KR');
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-toss-background p-8">
      <div className="bg-white rounded-3xl p-12 max-w-2xl w-full text-center shadow-lg">
        <div className="text-6xl mb-6">💙</div>
        <h2 className="text-3xl font-bold text-toss-text-primary mb-4">
          토스로 결제하기
        </h2>
        <p className="text-lg text-toss-text-secondary mb-8">
          토스 앱으로 QR 코드를 스캔해주세요
        </p>

        {/* QR 코드 */}
        <div className="flex justify-center mb-8">
          <div className="bg-white p-6 rounded-2xl border-4 border-toss-blue">
            <QRCodeSVG
              value={`toss://payment?amount=${amount}&orderId=${Date.now()}`}
              size={256}
              level="H"
            />
          </div>
        </div>

        {/* 금액 */}
        <div className="mb-8">
          <p className="text-toss-text-secondary mb-2">결제 금액</p>
          <p className="text-4xl font-bold text-toss-blue">{formattedAmount}원</p>
        </div>

        {/* 타이머 */}
        <div className="mb-8">
          <p className="text-lg text-toss-error font-semibold">
            남은 시간: {minutes}:{seconds.toString().padStart(2, '0')}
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
          <p className="ml-2 text-toss-text-secondary">결제 대기 중...</p>
        </div>
      </div>
    </div>
  );
}

