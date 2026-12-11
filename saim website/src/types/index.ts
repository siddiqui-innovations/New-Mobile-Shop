export type PublicCategory = 'Mobiles' | 'Tablets' | 'Accessories';
export type ProductCondition = 'New' | 'Used';

export interface PublicApiProduct {
  id: string;
  category: PublicCategory;
  condition: ProductCondition;
  status: string;
  brand: string;
  name: string;
  price: number;
  stockQuantity: number;
  inStock: boolean;
  updatedAt?: string;
}

export interface PublicProductsResponse {
  success: boolean;
  count: number;
  categories: Record<PublicCategory, number>;
  data: PublicApiProduct[];
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  brand: string;
  category: PublicCategory;
  condition: ProductCondition;
  status: string;
  price: number;
  stockQuantity: number;
  inStock: boolean;
  image: string;
  updatedAt?: string;
  specs: string[];
  description: string;
}

export interface Category {
  id: string;
  name: PublicCategory;
  slug: string;
  image: string;
  itemCount?: number;
  iconName: string;
}

export interface Brand {
  id: string;
  name: string;
  logoText: string;
  tagline?: string;
}

export interface ToastMessage {
  id: string;
  type: 'wishlist' | 'newsletter' | 'info';
  title: string;
  message: string;
}
