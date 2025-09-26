import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { CartService } from "@/lib/services/CartService";
import { headers } from "next/headers";

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = (await headers()).get("stripe-signature");

    if (!signature) {
      return NextResponse.json(
        { error: "Missing stripe-signature header" },
        { status: 400 }
      );
    }

    let event;

    try {
      event = stripe.webhooks.constructEvent(
        body,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET!
      );
    } catch (err) {
      console.error("Webhook signature verification failed:", err);
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    console.log("Webhook event type:", event.type);

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        const orderId = session.metadata?.orderId;
        const userId = session.metadata?.userId;

        if (orderId && userId) {
          // Update order status
          await CartService.updateOrder(orderId, {
            paymentStatus: "completed",
            orderStatus: "confirmed",
            stripePaymentIntentId: session.payment_intent as string,
            shippingAddress: session.shipping_details?.address
              ? {
                  name: session.shipping_details.name || "Customer",
                  line1: session.shipping_details.address.line1 || "",
                  line2: session.shipping_details.address.line2 || undefined,
                  city: session.shipping_details.address.city || "",
                  state: session.shipping_details.address.state || "",
                  postal_code:
                    session.shipping_details.address.postal_code || "",
                  country: session.shipping_details.address.country || "",
                }
              : undefined,
          });

          // Clear user's cart after successful payment
          await CartService.clearCart(userId);

          console.log(
            `Order ${orderId} completed and cart cleared for user ${userId}`
          );
        }
        break;
      }

      case "checkout.session.expired": {
        const session = event.data.object;
        const orderId = session.metadata?.orderId;

        if (orderId) {
          await CartService.updateOrder(orderId, {
            paymentStatus: "cancelled",
            orderStatus: "cancelled",
          });

          console.log(`Order ${orderId} cancelled due to expired session`);
        }
        break;
      }

      case "payment_intent.payment_failed": {
        const paymentIntent = event.data.object;
        // You might want to look up the order by payment_intent_id and update it
        console.log("Payment failed for payment intent:", paymentIntent.id);
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Error processing webhook:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
