"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle, X, ShoppingCart } from "lucide-react";

interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "info";
  duration?: number;
}

interface ToastContextType {
  showToast: (
    message: string,
    type?: "success" | "error" | "info",
    duration?: number
  ) => void;
  showCartToast: (
    productName: string,
    action: "added" | "removed" | "updated"
  ) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (
      message: string,
      type: "success" | "error" | "info" = "info",
      duration: number = 4000
    ) => {
      const id = Date.now().toString();
      const toast: Toast = { id, message, type, duration };

      setToasts((prev) => [...prev, toast]);

      setTimeout(() => removeToast(id), duration);
    },
    [removeToast]
  );

  const showCartToast = useCallback(
    (productName: string, action: "added" | "removed" | "updated") => {
      const actionMessages = {
        added: `${productName} added to cart`,
        removed: `${productName} removed from cart`,
        updated: `${productName} quantity updated`,
      };

      showToast(actionMessages[action], "success", 3000);
    },
    [showToast]
  );

  const value: ToastContextType = {
    showToast,
    showCartToast,
  };

  return (
    <ToastContext.Provider value={value}>
      {children}

      {/* Toast Container */}
      <div className="fixed top-4 right-4 z-50 space-y-2">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 100, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 100, scale: 0.95 }}
              className={`flex items-center gap-3 p-4 rounded-2xl shadow-2xl backdrop-blur-xl border-2 min-w-[300px] max-w-md ${
                toast.type === "success"
                  ? "bg-emerald-900/90 border-emerald-500/50 text-emerald-100"
                  : toast.type === "error"
                  ? "bg-red-900/90 border-red-500/50 text-red-100"
                  : "bg-blue-900/90 border-blue-500/50 text-blue-100"
              }`}
            >
              {toast.type === "success" && (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              )}
              {toast.type === "error" && (
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
              )}
              {toast.type === "info" && (
                <ShoppingCart className="w-5 h-5 text-blue-400 flex-shrink-0" />
              )}

              <p className="flex-1 font-semibold text-sm">{toast.message}</p>

              <button
                onClick={() => removeToast(toast.id)}
                className="text-slate-400 hover:text-white transition-colors flex-shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (context === undefined) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}
