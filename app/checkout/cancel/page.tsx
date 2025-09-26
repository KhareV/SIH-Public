"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Layout from "../../components/layout/Layout";
import { XCircle, ArrowLeft, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";

export default function CheckoutCancelPage() {
  const router = useRouter();

  return (
    <Layout>
      <div className="min-h-screen bg-slate-900 pt-20">
        <div className="max-w-4xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="text-red-400 mb-6">
              <XCircle className="w-24 h-24 mx-auto" />
            </div>

            <h1 className="text-4xl font-bold text-white mb-4">
              Payment Cancelled
            </h1>

            <p className="text-xl text-slate-300 mb-8">
              Your payment was cancelled. No charges were made to your account.
            </p>

            <div className="bg-slate-800 rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">
                Your items are still in your cart
              </h2>
              <p className="text-slate-400 mb-6">
                Don't worry! All your selected items are safely stored in your
                cart. You can continue shopping or try checking out again when
                you're ready.
              </p>

              <div className="flex items-center justify-center text-emerald-400">
                <ShoppingCart className="w-6 h-6 mr-2" />
                <span className="font-semibold">Cart items preserved</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => router.push("/checkout")}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-5 h-5" />
                Back to Cart
              </button>
              <button
                onClick={() => router.push("/marketplace")}
                className="border border-emerald-500 text-emerald-400 hover:bg-emerald-500 hover:text-white px-8 py-3 rounded-xl font-semibold transition-colors"
              >
                Continue Shopping
              </button>
            </div>

            <div className="mt-8 text-sm text-slate-500">
              Need help? Contact our support team at support@ayurvedicchain.com
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
