"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Cart } from "@/lib/models/Cart";
import { useAuth } from "@clerk/nextjs";

interface CartContextType {
  cart: Cart | null;
  isLoading: boolean;
  addToCart: (item: {
    productId: string;
    name: string;
    price: number;
    quantity: number;
    image?: string;
    variant?: string;
  }) => Promise<void>;
  removeFromCart: (productId: string, variant?: string) => Promise<void>;
  updateQuantity: (
    productId: string,
    quantity: number,
    variant?: string
  ) => Promise<void>;
  clearCart: () => Promise<void>;
  refreshCart: () => Promise<void>;
  getTotalItems: () => number;
  getTotalAmount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { userId, isLoaded } = useAuth();
  const [cart, setCart] = useState<Cart | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const refreshCart = async () => {
    if (!userId) return;

    setIsLoading(true);
    try {
      const response = await fetch("/api/cart");
      if (response.ok) {
        const cartData = await response.json();
        setCart(cartData);
      } else {
        console.error("Failed to fetch cart");
      }
    } catch (error) {
      console.error("Error fetching cart:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const addToCart = async (item: {
    productId: string;
    name: string;
    price: number;
    quantity: number;
    image?: string;
    variant?: string;
  }) => {
    try {
      const response = await fetch("/api/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(item),
      });

      if (response.ok) {
        const result = await response.json();
        setCart(result.cart);
      } else {
        const error = await response.json();
        throw new Error(error.error || "Failed to add item to cart");
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
      throw error;
    }
  };

  const removeFromCart = async (productId: string, variant?: string) => {
    try {
      const url = new URL("/api/cart", window.location.origin);
      url.searchParams.set("productId", productId);
      if (variant) {
        url.searchParams.set("variant", variant);
      }

      const response = await fetch(url.toString(), {
        method: "DELETE",
      });

      if (response.ok) {
        const result = await response.json();
        setCart(result.cart);
      } else {
        const error = await response.json();
        throw new Error(error.error || "Failed to remove item from cart");
      }
    } catch (error) {
      console.error("Error removing from cart:", error);
      throw error;
    }
  };

  const updateQuantity = async (
    productId: string,
    quantity: number,
    variant?: string
  ) => {
    try {
      const response = await fetch("/api/cart", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId, quantity, variant }),
      });

      if (response.ok) {
        const result = await response.json();
        setCart(result.cart);
      } else {
        const error = await response.json();
        throw new Error(error.error || "Failed to update cart");
      }
    } catch (error) {
      console.error("Error updating cart:", error);
      throw error;
    }
  };

  const clearCart = async () => {
    try {
      const response = await fetch("/api/cart/clear", {
        method: "DELETE",
      });

      if (response.ok) {
        setCart(null);
      } else {
        const error = await response.json();
        throw new Error(error.error || "Failed to clear cart");
      }
    } catch (error) {
      console.error("Error clearing cart:", error);
      throw error;
    }
  };

  const getTotalItems = () => {
    return cart?.totalItems || 0;
  };

  const getTotalAmount = () => {
    return cart?.totalAmount || 0;
  };

  useEffect(() => {
    if (isLoaded && userId) {
      refreshCart();
    } else if (isLoaded && !userId) {
      setCart(null);
    }
  }, [userId, isLoaded]);

  const value: CartContextType = {
    cart,
    isLoading,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    refreshCart,
    getTotalItems,
    getTotalAmount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
