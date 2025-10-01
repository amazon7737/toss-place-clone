import { CartItem as CartItemType } from '@/types/order';
import { useCartStore } from '@/store/cartStore';
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import { MAX_QUANTITY } from '@/constants/config';

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCartStore();
  const { product, quantity, subtotal } = item;

  const formattedPrice = product.price.toLocaleString('ko-KR');
  const formattedSubtotal = subtotal.toLocaleString('ko-KR');
  
  const isMinQuantity = quantity <= 1;
  const isMaxQuantity = quantity >= MAX_QUANTITY;

  const handleIncrement = () => {
    if (!isMaxQuantity) {
      updateQuantity(product.id, quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (!isMinQuantity) {
      updateQuantity(product.id, quantity - 1);
    }
  };

  const handleRemove = () => {
    removeFromCart(product.id);
  };

  return (
    <div className="bg-toss-background rounded-xl p-4">
      {/* 상품명과 삭제 버튼 */}
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-semibold text-toss-text-primary flex-1">
          {product.name}
        </h3>
        <button
          onClick={handleRemove}
          className="text-toss-text-secondary hover:text-toss-error transition-colors ml-2"
          aria-label="상품 삭제"
        >
          <FiTrash2 size={18} />
        </button>
      </div>

      {/* 가격 정보 */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-toss-text-secondary">
          개당 {formattedPrice}원
        </span>
        <span className="font-bold text-toss-blue">
          {formattedSubtotal}원
        </span>
      </div>

      {/* 수량 조절 */}
      <div className="flex items-center justify-between">
        <span className="text-sm text-toss-text-secondary">수량</span>
        <div className="flex items-center gap-2">
          <button
            onClick={handleDecrement}
            disabled={isMinQuantity}
            className={`
              w-8 h-8 rounded-lg flex items-center justify-center
              transition-colors
              ${
                isMinQuantity
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-white text-toss-text-primary hover:bg-gray-100'
              }
            `}
            aria-label="수량 감소"
          >
            <FiMinus size={16} />
          </button>
          
          <span className="w-10 text-center font-semibold text-toss-text-primary">
            {quantity}
          </span>
          
          <button
            onClick={handleIncrement}
            disabled={isMaxQuantity}
            className={`
              w-8 h-8 rounded-lg flex items-center justify-center
              transition-colors
              ${
                isMaxQuantity
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-toss-blue text-white hover:bg-blue-600'
              }
            `}
            aria-label="수량 증가"
          >
            <FiPlus size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

