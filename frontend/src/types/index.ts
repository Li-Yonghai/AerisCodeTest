export interface VariantOption {
  name: string;
  value: string;
}

export interface Sku {
  id: string;
  color: string;
  size: string;
  price: number;
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  image: string;
  description: string;
  colors: string[];
  sizes: string[];
  skus: Sku[];
}

export interface CartResponse {
  success: boolean;
  cartCount: number;
}
export interface CartItem {
  skuId: string;
  productName: string;
  image: string;
  color: string;
  size: string;
  price: number;
  quantity: number;
}