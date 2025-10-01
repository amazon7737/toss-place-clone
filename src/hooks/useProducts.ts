import { useState, useEffect } from 'react';
import { Product } from '@/types/product';
import { mockApi } from '@/mocks/api';

export function useProducts(categoryId: string = 'all') {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const data = await mockApi.getProductsByCategory(categoryId);
        setProducts(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to fetch products'));
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [categoryId]);

  return { products, isLoading, error };
}

