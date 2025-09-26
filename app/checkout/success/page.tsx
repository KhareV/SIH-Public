"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Layout from "../../components/layout/Layout";
import { CheckCircle, Package, Clock, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function CheckoutSuccessPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [orderDetails, setOrderDetails] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sessionId = searchParams.get("session_id");

    if (sessionId) {
      // You could fetch order details here if needed
      // For now, we'll just show a success message
      setLoading(false);
    } else {
      // If no session ID, redirect to marketplace
      router.push("/marketplace");
    }
  }, [searchParams, router]);

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen bg-slate-900 flex items-center justify-center">
          <div className="text-white text-xl">Loading...</div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-slate-900 pt-20">
        <div className="max-w-4xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="text-emerald-400 mb-6">
              <CheckCircle className="w-24 h-24 mx-auto" />
            </div>

            <h1 className="text-4xl font-bold text-white mb-4">
              Order Confirmed!
            </h1>

            <p className="text-xl text-slate-300 mb-8">
              Thank you for your purchase. Your order has been successfully
              placed.
            </p>

            <div className="bg-slate-800 rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-white mb-6">
                What's Next?
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-center"
                >
                  <div className="bg-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Package className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-white font-semibold mb-2">Processing</h3>
                  <p className="text-slate-400 text-sm">
                    Your order is being prepared by our verified AYUSH partners
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-center"
                >
                  <div className="bg-slate-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-white font-semibold mb-2">
                    Quality Check
                  </h3>
                  <p className="text-slate-400 text-sm">
                    Each product undergoes rigorous quality testing
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="text-center"
                >
                  <div className="bg-slate-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ArrowRight className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-white font-semibold mb-2">Delivery</h3>
                  <p className="text-slate-400 text-sm">
                    Fast and secure delivery to your doorstep
                  </p>
                </motion.div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => router.push("/user-dashboard")}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-xl font-semibold transition-colors"
              >
                View My Orders
              </button>
              <button
                onClick={() => router.push("/marketplace")}
                className="border border-emerald-500 text-emerald-400 hover:bg-emerald-500 hover:text-white px-8 py-3 rounded-xl font-semibold transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
