import { ObjectId } from "mongodb";

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  variant?: string;
  addedAt: Date;
}

export interface Cart {
  _id?: ObjectId;
  userId: string;
  items: CartItem[];
  totalAmount: number;
  totalItems: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Order {
  _id?: ObjectId;
  orderId: string;
  userId: string;
  userEmail: string;
  userName: string;
  items: CartItem[];
  totalAmount: number;
  totalItems: number;
  stripeSessionId?: string;
  stripePaymentIntentId?: string;
  paymentStatus: "pending" | "completed" | "failed" | "cancelled";
  orderStatus:
    | "processing"
    | "confirmed"
    | "shipped"
    | "delivered"
    | "cancelled";
  shippingAddress?: {
    name: string;
    line1: string;
    line2?: string;
    city: string;
    state: string;
    postal_code: string;
    country: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

export const CART_COLLECTION = "carts";
export const ORDER_COLLECTION = "orders";
