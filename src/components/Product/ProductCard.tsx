import { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  const formattedPrice = product.price.toLocaleString('ko-KR');
  const isProductUnavailable = !product.isAvailable;

  return (
    <button
      onClick={onClick}
      disabled={isProductUnavailable}
      className={`
        relative w-full bg-white rounded-2xl overflow-hidden
        shadow-sm hover:shadow-md transition-all duration-200
        ${isProductUnavailable ? 'opacity-60 cursor-not-allowed' : 'hover:scale-[1.02] active:scale-[0.98]'}
      `}
    >
      {/* 상품 이미지 */}
      <div className="relative w-full aspect-square bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        
        {/* 품절 오버레이 */}
        {isProductUnavailable && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-white font-bold text-xl">품절</span>
          </div>
        )}
      </div>

      {/* 상품 정보 */}
      <div className="p-4 text-left">
        <h3 className="font-semibold text-lg text-toss-text-primary mb-1 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-toss-blue font-bold text-xl">
          {formattedPrice}원
        </p>
      </div>
    </button>
  );
}

