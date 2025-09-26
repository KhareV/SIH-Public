import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { CartService } from "@/lib/services/CartService";

export async function GET(request: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const cart = await CartService.getCart(userId);

    if (!cart) {
      // Return empty cart if none exists
      return NextResponse.json({
        items: [],
        totalAmount: 0,
        totalItems: 0,
      });
    }

    return NextResponse.json(cart);
  } catch (error) {
    console.error("Error fetching cart:", error);
    return NextResponse.json(
      { error: "Failed to fetch cart" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { productId, name, price, quantity, image, variant } = body;

    // Validate required fields
    if (!productId || !name || !price || !quantity) {
      return NextResponse.json(
        { error: "Missing required fields: productId, name, price, quantity" },
        { status: 400 }
      );
    }

    if (quantity <= 0) {
      return NextResponse.json(
        { error: "Quantity must be greater than 0" },
        { status: 400 }
      );
    }

    const cart = await CartService.addToCart(userId, {
      productId,
      name,
      price: parseFloat(price),
      quantity: parseInt(quantity),
      image,
      variant,
    });

    return NextResponse.json({
      success: true,
      message: "Item added to cart successfully",
      cart,
    });
  } catch (error) {
    console.error("Error adding to cart:", error);
    return NextResponse.json(
      { error: "Failed to add item to cart" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { productId, quantity, variant } = body;

    if (!productId || quantity === undefined) {
      return NextResponse.json(
        { error: "Missing required fields: productId, quantity" },
        { status: 400 }
      );
    }

    const cart = await CartService.updateCartItemQuantity(
      userId,
      productId,
      parseInt(quantity),
      variant
    );

    return NextResponse.json({
      success: true,
      message: "Cart updated successfully",
      cart,
    });
  } catch (error) {
    console.error("Error updating cart:", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Failed to update cart",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const productId = searchParams.get("productId");
    const variant = searchParams.get("variant") || undefined;

    if (!productId) {
      return NextResponse.json(
        { error: "Missing productId parameter" },
        { status: 400 }
      );
    }

    const cart = await CartService.removeFromCart(userId, productId, variant);

    return NextResponse.json({
      success: true,
      message: "Item removed from cart successfully",
      cart,
    });
  } catch (error) {
    console.error("Error removing from cart:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to remove item from cart",
      },
      { status: 500 }
    );
  }
}
