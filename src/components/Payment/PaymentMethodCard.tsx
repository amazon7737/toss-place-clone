import { PaymentMethod } from '@/types/payment';

interface PaymentMethodCardProps {
  method: PaymentMethod;
  icon: string;
  name: string;
  description: string;
  isSelected: boolean;
  onSelect: () => void;
}

export function PaymentMethodCard({
  icon,
  name,
  description,
  isSelected,
  onSelect,
}: PaymentMethodCardProps) {
  return (
    <button
      onClick={onSelect}
      className={`
        relative p-8 rounded-2xl text-left transition-all duration-200
        ${
          isSelected
            ? 'bg-toss-blue text-white shadow-lg scale-105 border-4 border-toss-blue'
            : 'bg-white text-toss-text-primary hover:shadow-md hover:scale-[1.02] border-4 border-transparent'
        }
      `}
    >
      {/* 선택 표시 */}
      {isSelected && (
        <div className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center">
          <span className="text-toss-blue text-xl">✓</span>
        </div>
      )}

      {/* 아이콘 */}
      <div className="text-6xl mb-4">{icon}</div>

      {/* 결제 수단 정보 */}
      <h3 className={`text-2xl font-bold mb-2 ${isSelected ? 'text-white' : 'text-toss-text-primary'}`}>
        {name}
      </h3>
      <p className={`text-sm ${isSelected ? 'text-white/80' : 'text-toss-text-secondary'}`}>
        {description}
      </p>
    </button>
  );
}

