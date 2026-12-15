export interface CategoryProduct {
  id: number;
  productName: string;
  price: number;
}

export interface Category {
  id: number;
  categoryName: string;
  description: string | null;
  products: Array<CategoryProduct>;
}

export interface ApiResponse<T> {
  message: string;
  data: T;
}