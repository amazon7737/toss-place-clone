import { useState } from 'react';
import { MainLayout } from '@/components/Layout/MainLayout';
import { Header } from '@/components/Layout/Header';
import { CategoryList } from '@/components/Category/CategoryList';
import { ProductGrid } from '@/components/Product/ProductGrid';
import { CartPanel } from '@/components/Cart/CartPanel';
import { ProductDetailModal } from '@/components/Product/ProductDetailModal';
import { useCategories } from '@/hooks/useCategories';
import { useProducts } from '@/hooks/useProducts';
import { Product } from '@/types/product';

export function MainPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const { categories, isLoading: isCategoriesLoading } = useCategories();
  const { products, isLoading: isProductsLoading } = useProducts(selectedCategory);

  const isLoading = isCategoriesLoading || isProductsLoading;

  const handleProductClick = (product: Product) => {
    if (product.isAvailable) {
      setSelectedProduct(product);
    }
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  return (
    <MainLayout>
      <Header />
      
      <div className="flex-1 flex overflow-hidden">
        {/* 상품 영역 */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <CategoryList
            categories={categories}
            activeCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
          
          {isLoading ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-toss-blue border-t-transparent rounded-full animate-spin" />
                <p className="text-toss-text-secondary">상품을 불러오는 중...</p>
              </div>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto">
              <ProductGrid
                products={products}
                onProductClick={handleProductClick}
              />
            </div>
          )}
        </div>

        {/* 장바구니 영역 */}
        <CartPanel />
      </div>

      {/* 상품 상세 모달 */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={handleCloseModal}
        />
      )}
    </MainLayout>
  );
}

