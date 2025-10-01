export interface Product {
  id: string;
  name: string;
  price: number;
  categoryId: string;
  image: string;
  description?: string;
  isAvailable: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

