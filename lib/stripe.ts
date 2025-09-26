import Stripe from "stripe";
import { loadStripe } from "@stripe/stripe-js";

// Server-side Stripe instance
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-08-27.basil",
});

// Client-side Stripe promise
export const getStripe = () => {
  return loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);
};

export const STRIPE_CONFIG = {
  currency: "usd",
  payment_method_types: ["card"],
  mode: "payment" as const,
  success_url: `${
    process.env.NEXT_PUBLIC_DOMAIN || "http://localhost:3000"
  }/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
  cancel_url: `${
    process.env.NEXT_PUBLIC_DOMAIN || "http://localhost:3000"
  }/checkout/cancelled`,
};
