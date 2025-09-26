"use client";

import React, { useState, useRef, useEffect } from "react";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCart } from "@/providers/CartProvider";
import Link from "next/link";

export function CartDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const {
    cart,
    removeFromCart,
    updateQuantity,
    getTotalAmount,
    getTotalItems,
    isLoading,
  } = useCart();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleQuantityChange = async (
    productId: string,
    newQuantity: number,
    variant?: string
  ) => {
    try {
      await updateQuantity(productId, newQuantity, variant);
    } catch (error) {
      console.error("Failed to update quantity:", error);
    }
  };

  const handleRemoveItem = async (productId: string, variant?: string) => {
    try {
      await removeFromCart(productId, variant);
    } catch (error) {
      console.error("Failed to remove item:", error);
    }
  };

  const totalItems = getTotalItems();
  const totalAmount = getTotalAmount();

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-white hover:text-emerald-300 transition-colors duration-200 relative"
      >
        <ShoppingBag className="h-6 w-6" />
        {totalItems > 0 && (
          <span className="absolute -top-1 -right-1 bg-emerald-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold">
            {totalItems > 99 ? "99+" : totalItems}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">
                Shopping Cart
              </h3>
              <span className="text-sm text-gray-500">
                {totalItems} {totalItems === 1 ? "item" : "items"}
              </span>
            </div>
          </div>

          <div className="max-h-96 overflow-y-auto">
            {isLoading ? (
              <div className="p-4 text-center">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-emerald-600 mx-auto"></div>
                <p className="text-sm text-gray-500 mt-2">Loading...</p>
              </div>
            ) : !cart?.items || cart.items.length === 0 ? (
              <div className="p-8 text-center">
                <ShoppingBag className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">Your cart is empty</p>
                <p className="text-sm text-gray-400 mt-1">
                  Add some products to get started
                </p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {cart.items.map((item) => (
                  <div
                    key={`${item.productId}-${item.variant || "default"}`}
                    className="p-4"
                  >
                    <div className="flex items-start space-x-3">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-12 w-12 rounded-md object-cover flex-shrink-0"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-gray-900 truncate">
                          {item.name}
                        </h4>
                        {item.variant && (
                          <p className="text-xs text-gray-500 mt-1">
                            Variant: {item.variant}
                          </p>
                        )}
                        <p className="text-sm font-semibold text-emerald-600 mt-1">
                          ₹{item.price.toLocaleString()}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() =>
                            handleQuantityChange(
                              item.productId,
                              item.quantity - 1,
                              item.variant
                            )
                          }
                          disabled={item.quantity <= 1}
                          className="p-1 rounded-full hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-sm font-medium w-6 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            handleQuantityChange(
                              item.productId,
                              item.quantity + 1,
                              item.variant
                            )
                          }
                          className="p-1 rounded-full hover:bg-gray-100"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        <button
                          onClick={() =>
                            handleRemoveItem(item.productId, item.variant)
                          }
                          className="p-1 text-red-500 hover:bg-red-50 rounded-full"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {cart?.items && cart.items.length > 0 && (
            <div className="p-4 border-t border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <span className="text-base font-semibold text-gray-900">
                  Total:
                </span>
                <span className="text-lg font-bold text-emerald-600">
                  ₹{totalAmount.toLocaleString()}
                </span>
              </div>
              <div className="space-y-2">
                <Link
                  href="/checkout"
                  className="w-full bg-emerald-600 text-white py-2 px-4 rounded-md text-sm font-medium hover:bg-emerald-700 transition-colors duration-200 block text-center"
                  onClick={() => setIsOpen(false)}
                >
                  Checkout (₹{totalAmount.toLocaleString()})
                </Link>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
