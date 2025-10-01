import { PaymentMethod } from '@/types/payment';
import { PaymentMethodCard } from './PaymentMethodCard';

interface PaymentMethodSelectorProps {
  selectedMethod: PaymentMethod | null;
  onSelectMethod: (method: PaymentMethod) => void;
}

const paymentMethods: Array<{
  method: PaymentMethod;
  icon: string;
  name: string;
  description: string;
}> = [
  {
    method: 'toss',
    icon: '💙',
    name: '토스페이',
    description: 'QR 코드로 간편하게',
  },
  {
    method: 'card',
    icon: '💳',
    name: '카드 결제',
    description: 'IC/NFC 카드 결제',
  },
  {
    method: 'naver',
    icon: '🟢',
    name: '네이버페이',
    description: '네이버 간편결제',
  },
  {
    method: 'kakao',
    icon: '💛',
    name: '카카오페이',
    description: '카카오 간편결제',
  },
  {
    method: 'samsung',
    icon: '📱',
    name: '삼성페이',
    description: '삼성 간편결제',
  },
];

export function PaymentMethodSelector({
  selectedMethod,
  onSelectMethod,
}: PaymentMethodSelectorProps) {
  return (
    <div className="grid grid-cols-2 gap-6">
      {paymentMethods.map((pm) => (
        <PaymentMethodCard
          key={pm.method}
          method={pm.method}
          icon={pm.icon}
          name={pm.name}
          description={pm.description}
          isSelected={selectedMethod === pm.method}
          onSelect={() => onSelectMethod(pm.method)}
        />
      ))}
    </div>
  );
}

