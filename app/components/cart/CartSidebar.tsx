"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingCart, Plus, Minus, Trash2, CreditCard } from "lucide-react";
import { useCart } from "@/providers/CartProvider";
import { useRouter } from "next/navigation";
import { useToast } from "@/providers/ToastProvider";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    getTotalItems,
    getTotalAmount,
  } = useCart();
  const router = useRouter();
  const { showCartToast, showToast } = useToast();

  const cartItems = cart?.items || [];

  const handleCheckout = () => {
    onClose();
    router.push("/checkout");
  };

  const handleQuantityUpdate = async (
    productId: string,
    newQuantity: number,
    variant?: string
  ) => {
    try {
      if (newQuantity <= 0) {
        await removeFromCart(productId, variant);
        // Don't show toast for removal since we have a separate remove button
      } else {
        await updateQuantity(productId, newQuantity, variant);
        // showCartToast("Item", "updated"); // Uncomment if you want update notifications
      }
    } catch (error) {
      showToast("Failed to update cart. Please try again.", "error");
    }
  };

  const handleRemoveItem = async (
    productId: string,
    itemName: string,
    variant?: string
  ) => {
    try {
      await removeFromCart(productId, variant);
      showCartToast(itemName, "removed");
    } catch (error) {
      showToast("Failed to remove item. Please try again.", "error");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-gradient-to-b from-slate-800 to-slate-900 shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-600">
              <div className="flex items-center gap-3">
                <ShoppingCart className="w-6 h-6 text-emerald-400" />
                <h2 className="text-xl font-bold text-white">
                  Shopping Cart ({getTotalItems()})
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-slate-700 rounded-xl transition-colors text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full p-6 text-center">
                  <div className="w-20 h-20 bg-slate-700/50 rounded-full flex items-center justify-center mb-4">
                    <ShoppingCart className="w-10 h-10 text-slate-500" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    Your cart is empty
                  </h3>
                  <p className="text-slate-400 mb-6">
                    Add some products to get started
                  </p>
                  <button
                    onClick={() => {
                      onClose();
                      router.push("/marketplace");
                    }}
                    className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="p-4 space-y-4">
                  {cartItems.map((item) => (
                    <motion.div
                      key={`${item.productId}-${item.variant || ""}`}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="flex items-center gap-4 p-4 bg-slate-700/50 rounded-2xl border border-slate-600/30"
                    >
                      {/* Product Image */}
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-xl"
                        />
                      )}

                      {/* Product Info */}
                      <div className="flex-1 min-w-0">
                        <h4 className="text-white font-semibold text-sm line-clamp-2">
                          {item.name}
                        </h4>
                        {item.variant && (
                          <p className="text-slate-400 text-xs">
                            Variant: {item.variant}
                          </p>
                        )}
                        <p className="text-emerald-400 font-bold text-lg">
                          ₹{item.price.toLocaleString()}
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex flex-col items-center gap-2">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              handleQuantityUpdate(
                                item.productId,
                                item.quantity - 1,
                                item.variant
                              )
                            }
                            className="w-6 h-6 bg-slate-600 hover:bg-slate-500 rounded-lg flex items-center justify-center text-white transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-white font-semibold text-sm w-8 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              handleQuantityUpdate(
                                item.productId,
                                item.quantity + 1,
                                item.variant
                              )
                            }
                            className="w-6 h-6 bg-slate-600 hover:bg-slate-500 rounded-lg flex items-center justify-center text-white transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() =>
                            handleRemoveItem(
                              item.productId,
                              item.name,
                              item.variant
                            )
                          }
                          className="w-6 h-6 bg-red-600 hover:bg-red-700 rounded-lg flex items-center justify-center text-white transition-colors"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Item Total */}
                      <div className="text-right">
                        <p className="text-white font-bold">
                          ₹{(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="border-t border-slate-600 p-6">
                {/* Total */}
                <div className="flex justify-between items-center mb-6">
                  <span className="text-slate-300 text-lg">Total:</span>
                  <span className="text-white font-bold text-2xl">
                    ₹{getTotalAmount().toLocaleString()}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <button
                    onClick={handleCheckout}
                    className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-bold text-lg transition-colors flex items-center justify-center gap-3"
                  >
                    <CreditCard className="w-5 h-5" />
                    Proceed to Checkout
                  </button>
                  <button
                    onClick={() => {
                      onClose();
                      router.push("/marketplace");
                    }}
                    className="w-full py-3 border border-slate-600 text-slate-300 hover:text-white hover:border-slate-500 rounded-2xl font-semibold transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
