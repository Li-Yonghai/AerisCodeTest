import { CartItem } from "../types";

export const getCart = (): CartItem[] => {
  try {
    const data = localStorage.getItem("cart");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const saveCart = (list: CartItem[]) => {
  localStorage.setItem("cart", JSON.stringify(list));
};

export const addCartItem = (item: CartItem) => {
  const cart = getCart();
  const existIndex = cart.findIndex(i => i.skuId === item.skuId);

  if (existIndex > -1) {
    cart[existIndex].quantity += item.quantity;
  } else {
    cart.push(item);
  }
  saveCart(cart);
  return cart.length;
};

export const getCartTotalCount = () => {
  return getCart().reduce((sum, item) => sum + item.quantity, 0);
};