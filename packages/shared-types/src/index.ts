export interface Category {
  id: number;
  name: string;
  slug: string;
  parentId?: number;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  categoryId: number;
}
