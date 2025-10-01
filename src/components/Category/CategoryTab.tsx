import { Category } from '@/types/product';

interface CategoryTabProps {
  category: Category;
  isActive: boolean;
  onClick: () => void;
}

export function CategoryTab({ category, isActive, onClick }: CategoryTabProps) {
  return (
    <button
      onClick={onClick}
      className={`
        flex flex-col items-center justify-center
        min-w-[100px] h-20 px-6 py-3
        rounded-xl font-semibold text-base
        transition-all duration-200
        ${
          isActive
            ? 'bg-toss-blue text-white shadow-lg scale-105'
            : 'bg-white text-toss-text-secondary hover:bg-gray-50 hover:text-toss-text-primary'
        }
      `}
    >
      <span className="text-2xl mb-1">{category.icon}</span>
      <span>{category.name}</span>
    </button>
  );
}

