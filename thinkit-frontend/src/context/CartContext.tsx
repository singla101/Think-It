import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { api, CartItem, isLoggedIn } from "@/lib/api";
import { useAuth } from "./AuthContext";

interface CartContextType {
  items: CartItem[];
  loading: boolean;
  addToCart: (productId: number, quantity?: number) => Promise<void>;
  updateQuantity: (productId: number, quantity: number) => Promise<void>;
  removeItem: (productId: number) => Promise<void>;
  clearCart: () => Promise<void>;
  refreshCart: () => Promise<void>;
  itemCount: number;
  subtotal: number;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const refreshCart = useCallback(async () => {
    if (!isLoggedIn()) {
      setItems([]);
      return;
    }
    setLoading(true);
    try {
      const data = await api.getCart();
      setItems(data);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user) {
      refreshCart();
    } else {
      setItems([]);
    }
  }, [user, refreshCart]);

  const addToCart = async (productId: number, quantity = 1) => {
    await api.addToCart(productId, quantity);
    await refreshCart();
  };

  const updateQuantity = async (productId: number, quantity: number) => {
    await api.updateCartItem(productId, quantity);
    await refreshCart();
  };

  const removeItem = async (productId: number) => {
    await api.removeFromCart(productId);
    await refreshCart();
  };

  const clearCartFn = async () => {
    await api.clearCart();
    setItems([]);
  };

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, loading, addToCart, updateQuantity, removeItem, clearCart: clearCartFn, refreshCart, itemCount, subtotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
