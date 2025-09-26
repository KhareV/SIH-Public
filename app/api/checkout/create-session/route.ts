import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { stripe, STRIPE_CONFIG } from "@/lib/stripe";
import { CartService } from "@/lib/services/CartService";

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { userEmail, userName } = body;

    if (!userEmail) {
      return NextResponse.json(
        { error: "User email is required" },
        { status: 400 }
      );
    }

    // Get user's cart
    const cart = await CartService.getCart(userId);

    if (!cart || cart.items.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    // Create order ID
    const orderId = `ORDER-${Date.now()}-${userId.slice(-6)}`;

    // Create line items for Stripe
    const lineItems = cart.items.map((item) => ({
      price_data: {
        currency: STRIPE_CONFIG.currency,
        product_data: {
          name: item.name,
          description: item.variant ? `Variant: ${item.variant}` : undefined,
          images: item.image ? [item.image] : undefined,
        },
        unit_amount: Math.round(item.price * 100), // Convert to cents
      },
      quantity: item.quantity,
    }));

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: `${
        process.env.NEXT_PUBLIC_DOMAIN || "http://localhost:3000"
      }/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${
        process.env.NEXT_PUBLIC_DOMAIN || "http://localhost:3000"
      }/checkout/cancel`,
      customer_email: userEmail,
      metadata: {
        orderId,
        userId,
      },
      shipping_address_collection: {
        allowed_countries: ["US", "CA", "GB", "AU", "IN"], // Add more countries as needed
      },
      billing_address_collection: "required",
    });

    // Create order record
    await CartService.createOrder({
      orderId,
      userId,
      userEmail,
      userName: userName || "User",
      items: cart.items,
      totalAmount: cart.totalAmount,
      totalItems: cart.totalItems,
      stripeSessionId: session.id,
      paymentStatus: "pending",
      orderStatus: "processing",
    });

    return NextResponse.json({
      success: true,
      sessionId: session.id,
      sessionUrl: session.url,
      orderId,
    });
  } catch (error) {
    console.error("Error creating checkout session:", error);
    return NextResponse.json(
      {
        error: "Failed to create checkout session",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
