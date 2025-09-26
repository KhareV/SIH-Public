import { NextRequest, NextResponse } from "next/server";
import { testPinataConnection } from "../../../lib/pinata-service";

export async function GET(request: NextRequest) {
  try {
    console.log("🧪 Testing Pinata IPFS connection...");

    const isConnected = await testPinataConnection();

    if (isConnected) {
      return NextResponse.json({
        success: true,
        message: "✅ Pinata IPFS connection test successful!",
        timestamp: new Date().toISOString(),
        config: {
          gateway:
            process.env.NEXT_PUBLIC_PINATA_GATEWAY_URL ||
            "https://gateway.pinata.cloud/ipfs/",
          hasApiKey: !!process.env.NEXT_PUBLIC_PINATA_API_KEY,
          hasJWT: !!process.env.NEXT_PUBLIC_PINATA_JWT,
        },
      });
    } else {
      return NextResponse.json(
        {
          success: false,
          message: "❌ Pinata IPFS connection test failed",
          timestamp: new Date().toISOString(),
        },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("💥 Pinata test error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "❌ Pinata IPFS connection test error",
        error: error instanceof Error ? error.message : "Unknown error",
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
