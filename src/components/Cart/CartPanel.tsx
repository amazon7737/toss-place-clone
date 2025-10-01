import { useCartStore } from '@/store/cartStore';
import { CartItem } from './CartItem';
import { CartSummary } from './CartSummary';

export function CartPanel() {
  const { items, clearCart } = useCartStore();
  const hasNoItems = items.length === 0;

  return (
    <div className="w-[400px] bg-white border-l border-toss-border flex flex-col h-full">
      {/* 헤더 */}
      <div className="px-6 py-5 border-b border-toss-border">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-toss-text-primary">
            장바구니
          </h2>
          {!hasNoItems && (
            <button
              onClick={clearCart}
              className="text-sm text-toss-text-secondary hover:text-toss-error transition-colors"
            >
              전체 삭제
            </button>
          )}
        </div>
      </div>

      {/* 장바구니 아이템 목록 */}
      <div className="flex-1 overflow-y-auto">
        {hasNoItems ? (
          <div className="flex flex-col items-center justify-center h-full px-6">
            <div className="text-6xl mb-4">🛒</div>
            <p className="text-toss-text-secondary text-center">
              장바구니가 비어있습니다
            </p>
            <p className="text-sm text-toss-text-secondary text-center mt-2">
              상품을 선택해주세요
            </p>
          </div>
        ) : (
          <div className="p-6 space-y-4">
            {items.map((item) => (
              <CartItem key={item.product.id} item={item} />
            ))}
          </div>
        )}
      </div>

      {/* 주문 요약 및 버튼 */}
      {!hasNoItems && <CartSummary />}
    </div>
  );
}

