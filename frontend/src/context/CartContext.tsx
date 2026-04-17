import React, { createContext, useContext, useState, ReactNode } from "react";

export interface CartItem {
  id: number;
  name: string;
  price: number;
  pharmacyId: number;
  pharmacyName: string;
  distance: string;
  quantity: number;
  format?: string;
  requiresPrescription?: boolean;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (itemId: number, pharmacyId: number) => void;
  updateQuantity: (itemId: number, pharmacyId: number, delta: number) => void;
  clearCart: () => void;
  setCartItems: React.Dispatch<React.SetStateAction<CartItem[]>>;
  cartTotal: number;
  cartSubtotal: number;
  cartDeliveryFee: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (newItem: CartItem) => {
    setCartItems((prev) => {
      const existing = prev.find(item => item.id === newItem.id && item.pharmacyId === newItem.pharmacyId);
      if (existing) {
        return prev.map(item => 
          (item.id === newItem.id && item.pharmacyId === newItem.pharmacyId) 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, newItem];
    });
  };

  const removeFromCart = (itemId: number, pharmacyId: number) => {
    setCartItems((prev) => prev.filter((item) => !(item.id === itemId && item.pharmacyId === pharmacyId)));
  };

  const updateQuantity = (itemId: number, pharmacyId: number, delta: number) => {
    setCartItems((prev) => {
      return prev.map((item) => {
        if (item.id === itemId && item.pharmacyId === pharmacyId) {
          const newQuantity = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQuantity };
        }
        return item;
      });
    });
  };

  const clearCart = () => setCartItems([]);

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
      cartDeliveryFee 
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
