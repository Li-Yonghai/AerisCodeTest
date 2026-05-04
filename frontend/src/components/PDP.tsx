import { useEffect, useState } from "react";
import { Product, Sku, CartItem } from "../types";
import { fetchProduct, addToCartAPI } from "../api/product";
import { addCartItem, getCart, getCartTotalCount } from "../utils/cart";
import LoadingError from "./LoadingError";
import VariantSelector from "./VariantSelector";
import QuantityControl from "./QuantityControl";
import AddToCartButton from "./AddToCartButton";

export default function PDP() {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [color, setColor] = useState("");
  const [size, setSize] = useState("");
  const [currentSku, setCurrentSku] = useState<Sku | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [cartLoading, setCartLoading] = useState(false);
  const [cartList, setCartList] = useState<CartItem[]>([]);
  const [cartCount, setCartCount] = useState(0);
  const [message, setMessage] = useState("");

  const refreshCart = () => {
    setCartList(getCart());
    setCartCount(getCartTotalCount());
  };

  useEffect(() => {
    refreshCart();
  }, []);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchProduct();
        setProduct(data);
        setColor(data.colors[0]);
        setSize(data.sizes[0]);
      } catch (err) {
        setError("Failed to load product");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  useEffect(() => {
    if (!product) return;
    const sku = product.skus.find(
      s => s.color === color && s.size === size
    );
    setCurrentSku(sku || null);
    setQuantity(1);
  }, [color, size, product]);

  const handleAddCart = async () => {
    if (!product || !currentSku) return;
    setCartLoading(true);
    setMessage("");
    try {
      await addToCartAPI(product.id, currentSku.id, quantity);
      const item: CartItem = {
        skuId: currentSku.id,
        productName: product.name,
        image: product.image,
        color: currentSku.color,
        size: currentSku.size,
        price: currentSku.price,
        quantity
      };
      addCartItem(item);
      refreshCart();
      setMessage("Added to cart successfully!");
    } catch (err) {
      setMessage("Failed to add cart");
    } finally {
      setCartLoading(false);
    }
  };

  if (loading || error) return <LoadingError loading={loading} error={error} />;

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "2rem" }}>
        <h2>Product Detail</h2>
        <div>Cart: {cartCount} items</div>
      </div>

      <div style={{ display: "flex", gap: "3rem" }}>
        <img
          src={product!.image}
          alt={product!.name}
          loading="lazy"
          style={{ width: "400px", objectFit: "cover" }}
        />

        <div style={{ flex: 1 }}>
          <h1>{product!.name}</h1>
          <h2 style={{ color: "#e63946" }}>${currentSku?.price.toFixed(2)}</h2>
          <p>Stock: {currentSku?.stock ?? 0}</p>

          <VariantSelector
            label="Color"
            options={product!.colors}
            value={color}
            onChange={setColor}
          />

          <VariantSelector
            label="Size"
            options={product!.sizes}
            value={size}
            onChange={setSize}
          />

          <QuantityControl
            value={quantity}
            max={currentSku?.stock || 0}
            onChange={setQuantity}
            disabled={!currentSku || currentSku.stock === 0}
          />

          <AddToCartButton
            loading={cartLoading}
            disabled={!currentSku || currentSku.stock === 0}
            onClick={handleAddCart}
          />

          {message && <p style={{ marginTop: "1rem", color: message.includes("success") ? "green" : "red" }}>
            {message}
          </p>}

          <div style={{ marginTop: "2rem" }}>
            <h3>Description</h3>
            <p>{product!.description}</p>
          </div>
        </div>
      </div>

      <div style={{ marginTop: "4rem", borderTop: "1px solid #eee", paddingTop: "2rem" }}>
        <h3>Cart List</h3>
        {cartList.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          <div>
            {cartList.map(item => (
              <div key={item.skuId} style={{ display: "flex", gap: "2rem", padding: "1rem 0", borderBottom: "1px solid #f5f5f5" }}>
                <img src={item.image} alt="" style={{ width: "80px", height: "80px", objectFit: "cover" }} />
                <div>
                  <div>{item.productName}</div>
                  <div>Color: {item.color} | Size: {item.size}</div>
                  <div>Price: ${item.price.toFixed(2)} | Qty: {item.quantity}</div>
                  <div>Subtotal: ${(item.price * item.quantity).toFixed(2)}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}