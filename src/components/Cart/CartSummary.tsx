import { useCartStore } from '@/store/cartStore';
import { useNavigate } from 'react-router-dom';

export function CartSummary() {
  const navigate = useNavigate();
  const { getTotalPrice, getTotalItemCount } = useCartStore();
  
  const totalPrice = getTotalPrice();
  const totalItemCount = getTotalItemCount();
  
  const formattedTotalPrice = totalPrice.toLocaleString('ko-KR');

  const handleOrderClick = () => {
    navigate('/order');
  };

  return (
    <div className="border-t border-toss-border bg-white">
      {/* 총액 표시 */}
      <div className="px-6 py-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-toss-text-secondary">
            총 {totalItemCount}개
          </span>
          <span className="text-sm text-toss-text-secondary">상품 금액</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-toss-blue">
            {formattedTotalPrice}원
          </span>
        </div>
      </div>

      {/* 주문하기 버튼 */}
      <div className="px-6 pb-6">
        <button
          onClick={handleOrderClick}
          className="w-full h-14 bg-toss-blue text-white font-bold text-lg rounded-xl
                     hover:bg-blue-600 active:scale-[0.98] transition-all duration-200"
        >
          주문하기
        </button>
      </div>
    </div>
  );
}

