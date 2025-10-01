import { Category } from '@/types/product';
import { CategoryTab } from './CategoryTab';

interface CategoryListProps {
  categories: Category[];
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
}

export function CategoryList({
  categories,
  activeCategory,
  onCategoryChange,
}: CategoryListProps) {
  return (
    <div className="bg-toss-background px-8 py-4">
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((category) => (
          <CategoryTab
            key={category.id}
            category={category}
            isActive={activeCategory === category.id}
            onClick={() => onCategoryChange(category.id)}
          />
        ))}
      </div>
    </div>
  );
}

