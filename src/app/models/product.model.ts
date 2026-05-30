export interface Product {
  id?: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  description: string;
  createdAt?: string;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
  total?: number;
}

export type ProductCategory = 'Electronics' | 'Clothing' | 'Food' | 'Books' | 'Sports' | 'Other';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Electronics', 'Clothing', 'Food', 'Books', 'Sports', 'Other'
];
