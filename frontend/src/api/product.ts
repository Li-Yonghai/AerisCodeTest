import { Product, CartResponse } from "../types";

export const fetchProduct = async (): Promise<Product> => {
  await new Promise(resolve => setTimeout(resolve, 600));
  
  return {
    id: "prod_001",
    name: "Premium Wireless Headphones",
    image: "https://fastly.picsum.photos/id/96/800/800",
    description: "High-quality sound, noise cancellation, long battery life.",
    colors: ["Black", "White"],
    sizes: ["Standard", "Pro"],
    skus: [
      { id: "sku1", color: "Black", size: "Standard", price: 99.99, stock: 15 },
      { id: "sku2", color: "Black", size: "Pro", price: 149.99, stock: 8 },
      { id: "sku3", color: "White", size: "Standard", price: 109.99, stock: 0 },
      { id: "sku4", color: "White", size: "Pro", price: 159.99, stock: 12 },
    ],
  };
};

export const addToCartAPI = async (
  productId: string,
  skuId: string,
  quantity: number
): Promise<CartResponse> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return { success: true, cartCount: Math.floor(Math.random() * 20) + 1 };
};