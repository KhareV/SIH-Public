"use client";

import React from "react";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/providers/CartProvider";

interface CartIconProps {
  className?: string;
  showCount?: boolean;
}

export function CartIcon({ className = "", showCount = true }: CartIconProps) {
  const { getTotalItems } = useCart();
  const itemCount = getTotalItems();

  return (
    <div className={`relative ${className}`}>
      <ShoppingCart className="h-6 w-6" />
      {showCount && itemCount > 0 && (
        <span className="absolute -top-2 -right-2 bg-emerald-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold">
          {itemCount > 99 ? "99+" : itemCount}
        </span>
      )}
    </div>
  );
}
