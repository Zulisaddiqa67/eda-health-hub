import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useAuth } from "./AuthContext";
import apiFetch from "../api/apiClient";

// Accept both string (UUIDs from real DB) and number (mock/legacy IDs) for compatibility
export interface CartItem {
  id: string | number;
  productId?: string;
  name: string;
  price: number;
  branchId: string | number;
  branchName: string;
  distance: string;
  quantity: number;
  format?: string;
  requiresPrescription?: boolean;
  imageUrl?: string;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (itemId: string | number, branchId: string | number) => void;
  updateQuantity: (itemId: string | number, branchId: string | number, delta: number) => void;
  clearCart: () => void;
  setCartItems: React.Dispatch<React.SetStateAction<CartItem[]>>;
  cartTotal: number;
  cartSubtotal: number;
  cartDeliveryFee: number;
  fetchCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { user, isAuthenticated } = useAuth();

  const fetchCart = async () => {
    if (!isAuthenticated || !user) {
      setCartItems([]);
      return;
    }
    try {
      const res = await apiFetch("/api/v1/cart");
      if (res.ok) {
        const data = await res.json();
        const mappedItems: CartItem[] = data.map((item: any) => ({
          id: item.productId,
          productId: item.productId,
          name: item.productName,
          price: Number(item.price),
          branchId: item.pharmacyId,
          branchName: item.branchName || "Unknown Pharmacy",
          distance: "Nearby",
          quantity: item.quantity,
          format: item.packSize,
          requiresPrescription: item.rxRequired,
          imageUrl: item.imageUrl
        }));
        setCartItems(mappedItems);
      }
    } catch (err) {
      console.error("Error fetching cart from server:", err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [user, isAuthenticated]);

  const addToCart = async (newItem: CartItem) => {
    const qty = newItem.quantity || 1;

    // Optimistic Update
    setCartItems((prev) => {
      const existing = prev.find(item => String(item.id) === String(newItem.id) && String(item.branchId) === String(newItem.branchId));
      if (existing) {
        return prev.map(item => 
          (String(item.id) === String(newItem.id) && String(item.branchId) === String(newItem.branchId)) 
            ? { ...item, quantity: item.quantity + qty } 
            : item
        );
      }
      return [...prev, { ...newItem, quantity: qty }];
    });

    try {
      await apiFetch("/api/v1/cart", {
        method: "POST",
        body: JSON.stringify({
          productId: String(newItem.id),
          pharmacyId: String(newItem.branchId),
          price: newItem.price,
          quantity: qty
        })
      });
      fetchCart();
    } catch (err) {
      console.error("Error adding item to cart:", err);
    }
  };

  const removeFromCart = async (itemId: string | number, branchId: string | number) => {
    // Optimistic Update
    setCartItems((prev) => prev.filter((item) => !(String(item.id) === String(itemId) && String(item.branchId) === String(branchId))));

    try {
      await apiFetch(`/api/v1/cart/${branchId}/${itemId}`, {
        method: "DELETE"
      });
      fetchCart();
    } catch (err) {
      console.error("Error removing item from cart:", err);
    }
  };

  const updateQuantity = async (itemId: string | number, branchId: string | number, delta: number) => {
    const existing = cartItems.find(item => String(item.id) === String(itemId) && String(item.branchId) === String(branchId));
    if (!existing) return;

    const targetQuantity = existing.quantity + delta;
    const shouldDelete = targetQuantity <= 0;

    // Optimistic Update
    setCartItems((prev) => {
      return prev.map((item) => {
        if (String(item.id) === String(itemId) && String(item.branchId) === String(branchId)) {
          return { ...item, quantity: Math.max(0, targetQuantity) };
        }
        return item;
      }).filter(item => item.quantity > 0);
    });

    try {
      if (shouldDelete) {
        await apiFetch(`/api/v1/cart/${branchId}/${itemId}`, {
          method: "DELETE"
        });
      } else {
        await apiFetch("/api/v1/cart/quantity", {
          method: "PUT",
          body: JSON.stringify({
            productId: String(itemId),
            pharmacyId: String(branchId),
            quantity: targetQuantity
          })
        });
      }
      fetchCart();
    } catch (err) {
      console.error("Error updating cart item quantity:", err);
    }
  };

  const clearCart = async () => {
    setCartItems([]);
    try {
      await apiFetch("/api/v1/cart", {
        method: "DELETE"
      });
      fetchCart();
    } catch (err) {
      console.error("Error clearing cart:", err);
    }
  };

  const cartSubtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const cartDeliveryFee = cartItems.length > 0 ? 1000 : 0;
  const cartTotal = cartSubtotal + cartDeliveryFee;

  return (
    <CartContext.Provider value={{ 
      cartItems, 
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      clearCart, 
      setCartItems, 
      cartTotal, 
      cartSubtotal, 
      cartDeliveryFee,
      fetchCart
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
