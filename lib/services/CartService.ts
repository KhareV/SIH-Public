import clientPromise from "../mongodb";
import {
  Cart,
  CartItem,
  Order,
  CART_COLLECTION,
  ORDER_COLLECTION,
} from "../models/Cart";
import { ObjectId } from "mongodb";

export class CartService {
  static async getCart(userId: string): Promise<Cart | null> {
    try {
      const client = await clientPromise;
      const db = client.db();
      const cart = await db
        .collection<Cart>(CART_COLLECTION)
        .findOne({ userId });
      return cart;
    } catch (error) {
      console.error("Error getting cart:", error);
      throw error;
    }
  }

  static async createCart(userId: string): Promise<Cart> {
    try {
      const client = await clientPromise;
      const db = client.db();

      const newCart: Cart = {
        userId,
        items: [],
        totalAmount: 0,
        totalItems: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const result = await db
        .collection<Cart>(CART_COLLECTION)
        .insertOne(newCart);
      return { ...newCart, _id: result.insertedId };
    } catch (error) {
      console.error("Error creating cart:", error);
      throw error;
    }
  }

  static async addToCart(
    userId: string,
    item: Omit<CartItem, "addedAt">
  ): Promise<Cart> {
    try {
      const client = await clientPromise;
      const db = client.db();

      let cart = await this.getCart(userId);
      if (!cart) {
        cart = await this.createCart(userId);
      }

      // Check if item already exists
      const existingItemIndex = cart.items.findIndex(
        (cartItem) =>
          cartItem.productId === item.productId &&
          cartItem.variant === item.variant
      );

      if (existingItemIndex > -1) {
        // Update quantity
        cart.items[existingItemIndex].quantity += item.quantity;
      } else {
        // Add new item
        cart.items.push({
          ...item,
          addedAt: new Date(),
        });
      }

      // Recalculate totals
      cart.totalAmount = cart.items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      );
      cart.totalItems = cart.items.reduce(
        (total, item) => total + item.quantity,
        0
      );
      cart.updatedAt = new Date();

      await db
        .collection<Cart>(CART_COLLECTION)
        .replaceOne({ userId }, cart, { upsert: true });

      return cart;
    } catch (error) {
      console.error("Error adding to cart:", error);
      throw error;
    }
  }

  static async removeFromCart(
    userId: string,
    productId: string,
    variant?: string
  ): Promise<Cart> {
    try {
      const client = await clientPromise;
      const db = client.db();

      const cart = await this.getCart(userId);
      if (!cart) {
        throw new Error("Cart not found");
      }

      cart.items = cart.items.filter(
        (item) => !(item.productId === productId && item.variant === variant)
      );

      // Recalculate totals
      cart.totalAmount = cart.items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      );
      cart.totalItems = cart.items.reduce(
        (total, item) => total + item.quantity,
        0
      );
      cart.updatedAt = new Date();

      await db.collection<Cart>(CART_COLLECTION).replaceOne({ userId }, cart);
      return cart;
    } catch (error) {
      console.error("Error removing from cart:", error);
      throw error;
    }
  }

  static async updateCartItemQuantity(
    userId: string,
    productId: string,
    quantity: number,
    variant?: string
  ): Promise<Cart> {
    try {
      const client = await clientPromise;
      const db = client.db();

      const cart = await this.getCart(userId);
      if (!cart) {
        throw new Error("Cart not found");
      }

      const itemIndex = cart.items.findIndex(
        (item) => item.productId === productId && item.variant === variant
      );

      if (itemIndex === -1) {
        throw new Error("Item not found in cart");
      }

      if (quantity <= 0) {
        // Remove item if quantity is 0 or negative
        cart.items.splice(itemIndex, 1);
      } else {
        cart.items[itemIndex].quantity = quantity;
      }

      // Recalculate totals
      cart.totalAmount = cart.items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      );
      cart.totalItems = cart.items.reduce(
        (total, item) => total + item.quantity,
        0
      );
      cart.updatedAt = new Date();

      await db.collection<Cart>(CART_COLLECTION).replaceOne({ userId }, cart);
      return cart;
    } catch (error) {
      console.error("Error updating cart item quantity:", error);
      throw error;
    }
  }

  static async clearCart(userId: string): Promise<void> {
    try {
      const client = await clientPromise;
      const db = client.db();

      await db.collection<Cart>(CART_COLLECTION).deleteOne({ userId });
    } catch (error) {
      console.error("Error clearing cart:", error);
      throw error;
    }
  }

  static async createOrder(
    orderData: Omit<Order, "_id" | "createdAt" | "updatedAt">
  ): Promise<Order> {
    try {
      const client = await clientPromise;
      const db = client.db();

      const order: Order = {
        ...orderData,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const result = await db
        .collection<Order>(ORDER_COLLECTION)
        .insertOne(order);
      return { ...order, _id: result.insertedId };
    } catch (error) {
      console.error("Error creating order:", error);
      throw error;
    }
  }

  static async updateOrder(
    orderId: string,
    updates: Partial<Order>
  ): Promise<Order | null> {
    try {
      const client = await clientPromise;
      const db = client.db();

      const result = await db
        .collection<Order>(ORDER_COLLECTION)
        .findOneAndUpdate(
          { orderId },
          {
            $set: {
              ...updates,
              updatedAt: new Date(),
            },
          },
          { returnDocument: "after" }
        );

      return result;
    } catch (error) {
      console.error("Error updating order:", error);
      throw error;
    }
  }

  static async getOrder(orderId: string): Promise<Order | null> {
    try {
      const client = await clientPromise;
      const db = client.db();

      const order = await db
        .collection<Order>(ORDER_COLLECTION)
        .findOne({ orderId });
      return order;
    } catch (error) {
      console.error("Error getting order:", error);
      throw error;
    }
  }

  static async getUserOrders(userId: string): Promise<Order[]> {
    try {
      const client = await clientPromise;
      const db = client.db();

      const orders = await db
        .collection<Order>(ORDER_COLLECTION)
        .find({ userId })
        .sort({ createdAt: -1 })
        .toArray();

      return orders;
    } catch (error) {
      console.error("Error getting user orders:", error);
      throw error;
    }
  }
}
