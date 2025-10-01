import { useState } from 'react';
import { Product } from '@/types/product';
import { useCartStore } from '@/store/cartStore';
import { FiX, FiMinus, FiPlus } from 'react-icons/fi';
import { MIN_QUANTITY, MAX_QUANTITY } from '@/constants/config';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
}

export function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(MIN_QUANTITY);
  const addToCart = useCartStore((state) => state.addToCart);

  const totalPrice = product.price * quantity;
  const formattedPrice = product.price.toLocaleString('ko-KR');
  const formattedTotalPrice = totalPrice.toLocaleString('ko-KR');

  const isMinQuantity = quantity <= MIN_QUANTITY;
  const isMaxQuantity = quantity >= MAX_QUANTITY;

  const handleIncrement = () => {
    if (!isMaxQuantity) {
      setQuantity(quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (!isMinQuantity) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl">
        {/* 헤더 */}
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full
                       flex items-center justify-center hover:bg-white transition-colors"
            aria-label="닫기"
          >
            <FiX size={24} className="text-toss-text-primary" />
          </button>
          
          {/* 상품 이미지 */}
          <div className="w-full aspect-[16/10] bg-gray-100">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* 상품 정보 */}
        <div className="p-8">
          <h2 className="text-3xl font-bold text-toss-text-primary mb-2">
            {product.name}
          </h2>
          
          {product.description && (
            <p className="text-toss-text-secondary mb-6">
              {product.description}
            </p>
          )}

          <div className="flex items-center justify-between mb-8">
            <span className="text-lg text-toss-text-secondary">가격</span>
            <span className="text-2xl font-bold text-toss-blue">
              {formattedPrice}원
            </span>
          </div>

          {/* 수량 선택 */}
          <div className="flex items-center justify-between mb-8 bg-toss-background rounded-xl p-6">
            <span className="text-lg font-semibold text-toss-text-primary">수량</span>
            <div className="flex items-center gap-4">
              <button
                onClick={handleDecrement}
                disabled={isMinQuantity}
                className={`
                  w-12 h-12 rounded-xl flex items-center justify-center
                  transition-colors
                  ${
                    isMinQuantity
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      : 'bg-white text-toss-text-primary hover:bg-gray-100'
                  }
                `}
                aria-label="수량 감소"
              >
                <FiMinus size={20} />
              </button>
              
              <span className="w-16 text-center text-2xl font-bold text-toss-text-primary">
                {quantity}
              </span>
              
              <button
                onClick={handleIncrement}
                disabled={isMaxQuantity}
                className={`
                  w-12 h-12 rounded-xl flex items-center justify-center
                  transition-colors
                  ${
                    isMaxQuantity
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      : 'bg-toss-blue text-white hover:bg-blue-600'
                  }
                `}
                aria-label="수량 증가"
              >
                <FiPlus size={20} />
              </button>
            </div>
          </div>

          {/* 하단: 총 금액 및 버튼 */}
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <p className="text-sm text-toss-text-secondary mb-1">총 금액</p>
              <p className="text-3xl font-bold text-toss-blue">
                {formattedTotalPrice}원
              </p>
            </div>
            <button
              onClick={handleAddToCart}
              className="flex-1 h-16 bg-toss-blue text-white font-bold text-lg rounded-xl
                         hover:bg-blue-600 active:scale-[0.98] transition-all duration-200"
            >
              담기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

