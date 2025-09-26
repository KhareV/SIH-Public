"use client";

import React, { useState } from "react";
import { ShoppingCart, Plus, Check } from "lucide-react";
import { useCart } from "@/providers/CartProvider";
import { useAuth } from "@clerk/nextjs";

interface AddToCartButtonProps {
  productId: string;
  name: string;
  price: number;
  image?: string;
  variant?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  showIcon?: boolean;
  disabled?: boolean;
}

export function AddToCartButton({
  productId,
  name,
  price,
  image,
  variant,
  className = "",
  size = "md",
  showIcon = true,
  disabled = false,
}: AddToCartButtonProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const { addToCart } = useCart();
  const { isSignedIn } = useAuth();

  const handleAddToCart = async () => {
    if (!isSignedIn) {
      // Could show a toast notification here
      console.log("Please sign in to add items to cart");
      return;
    }

    setIsAdding(true);
    try {
      await addToCart({
        productId,
        name,
        price,
        quantity: 1,
        image,
        variant,
      });

      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 2000);
    } catch (error) {
      console.error("Error adding to cart:", error);
    } finally {
      setIsAdding(false);
    }
  };

  const sizeClasses = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  const iconSizes = {
    sm: "h-4 w-4",
    md: "h-4 w-4",
    lg: "h-5 w-5",
  };

  const baseClasses = `
    inline-flex items-center justify-center font-medium rounded-md transition-all duration-200
    focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
    ${sizeClasses[size]}
  `;

  const buttonClasses = justAdded
    ? `${baseClasses} bg-emerald-600 text-white ${className}`
    : `${baseClasses} bg-emerald-600 hover:bg-emerald-700 text-white ${className}`;

  return (
    <button
      onClick={handleAddToCart}
      disabled={disabled || isAdding || justAdded}
      className={buttonClasses}
    >
      {isAdding ? (
        <>
          <div
            className={`animate-spin rounded-full border-2 border-white border-t-transparent ${iconSizes[size]} mr-2`}
          ></div>
          Adding...
        </>
      ) : justAdded ? (
        <>
          {showIcon && <Check className={`${iconSizes[size]} mr-2`} />}
          Added!
        </>
      ) : (
        <>
          {showIcon && <ShoppingCart className={`${iconSizes[size]} mr-2`} />}
          Add to Cart
        </>
      )}
    </button>
  );
}

// Alternative compact version with just a plus icon
export function AddToCartIconButton({
  productId,
  name,
  price,
  image,
  variant,
  className = "",
}: Omit<AddToCartButtonProps, "size" | "showIcon">) {
  const [isAdding, setIsAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const { addToCart } = useCart();
  const { isSignedIn } = useAuth();

  const handleAddToCart = async () => {
    if (!isSignedIn) {
      console.log("Please sign in to add items to cart");
      return;
    }

    setIsAdding(true);
    try {
      await addToCart({
        productId,
        name,
        price,
        quantity: 1,
        image,
        variant,
      });

      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 2000);
    } catch (error) {
      console.error("Error adding to cart:", error);
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <button
      onClick={handleAddToCart}
      disabled={isAdding || justAdded}
      className={`
        p-2 rounded-full transition-all duration-200
        ${
          justAdded
            ? "bg-emerald-600 text-white"
            : "bg-white hover:bg-emerald-50 text-emerald-600 border border-emerald-600"
        }
        hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
      title={justAdded ? "Added to cart!" : "Add to cart"}
    >
      {isAdding ? (
        <div className="animate-spin rounded-full h-4 w-4 border-2 border-current border-t-transparent"></div>
      ) : justAdded ? (
        <Check className="h-4 w-4" />
      ) : (
        <Plus className="h-4 w-4" />
      )}
    </button>
  );
}
