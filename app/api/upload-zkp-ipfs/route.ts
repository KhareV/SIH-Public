import { NextRequest, NextResponse } from "next/server";
import {
  uploadZKPResultsToIPFS,
  ZKPResults,
} from "../../../lib/pinata-service";
import { generateComprehensiveQRCode } from "../../../lib/qr-code-utils";

export async function POST(request: NextRequest) {
  try {
    console.log("🌐 IPFS upload API called for ZKP results");

    const zkpData = await request.json();
    console.log("📊 ZKP data received:", {
      traceId: zkpData.traceId,
      hasGeoVerification: !!zkpData.geoVerification,
      hasSpeciesVerification: !!zkpData.speciesVerification,
      hasQualityVerification: !!zkpData.qualityVerification,
    });

    // Validate required fields
    if (!zkpData.traceId || !zkpData.metadata) {
      console.log("❌ Missing required fields");
      return NextResponse.json(
        {
          error: "Missing required fields: traceId or metadata",
        },
        { status: 400 }
      );
    }

    // Prepare ZKP results for IPFS upload
    const zkpResults: ZKPResults = {
      traceId: zkpData.traceId,
      timestamp: new Date().toISOString(),
      geoVerification: zkpData.geoVerification,
      speciesVerification: zkpData.speciesVerification,
      qualityVerification: zkpData.qualityVerification,
      metadata: {
        productName: zkpData.metadata.productName || "Unknown Product",
        batchSize: zkpData.metadata.batchSize || "Unknown Batch",
        location: zkpData.metadata.location || "Unknown Location",
        supplier: zkpData.metadata.supplier,
        userName: zkpData.metadata.userName || "Unknown User",
        userEmail: zkpData.metadata.userEmail || "",
      },
    };

    console.log("🌐 Uploading ZKP results to IPFS...");

    // Upload to IPFS
    const ipfsResult = await uploadZKPResultsToIPFS(zkpResults);

    if (!ipfsResult.success) {
      console.error("❌ IPFS upload failed:", ipfsResult.error);
      return NextResponse.json(
        {
          error: "Failed to upload ZKP results to IPFS",
          details: ipfsResult.error,
        },
        { status: 500 }
      );
    }

    console.log("✅ ZKP results uploaded to IPFS successfully:", {
      hash: ipfsResult.hash,
      gatewayUrl: ipfsResult.gatewayUrl,
    });

    // Generate QR code for the IPFS gateway URL
    console.log("🔲 Generating QR code for IPFS URL...");
    const qrResult = await generateComprehensiveQRCode(ipfsResult.gatewayUrl!, {
      size: 256,
      errorCorrectionLevel: "M",
      color: {
        dark: "#059669", // Emerald green for branding
        light: "#F0FDF4", // Light green background
      },
    });

    if (!qrResult.success) {
      console.warn("⚠️ QR code generation failed:", qrResult.error);
      // Still return success since IPFS upload worked
      return NextResponse.json({
        success: true,
        data: {
          ipfsHash: ipfsResult.hash,
          ipfsUrl: ipfsResult.ipfsUrl,
          gatewayUrl: ipfsResult.gatewayUrl,
          qrCode: null,
          qrCodeError: qrResult.error,
        },
      });
    }

    console.log("✅ QR code generated successfully");

    // Return comprehensive result
    return NextResponse.json({
      success: true,
      data: {
        ipfsHash: ipfsResult.hash,
        ipfsUrl: ipfsResult.ipfsUrl,
        gatewayUrl: ipfsResult.gatewayUrl,
        qrCode: {
          dataUrl: qrResult.dataUrl,
          base64: qrResult.base64,
          svg: qrResult.svg,
        },
        zkpSummary: {
          geoVerified: zkpResults.geoVerification?.verified || false,
          speciesVerified: zkpResults.speciesVerification?.verified || false,
          qualityVerified: zkpResults.qualityVerification?.verified || false,
          totalVerifications: [
            zkpResults.geoVerification?.verified,
            zkpResults.speciesVerification?.verified,
            zkpResults.qualityVerification?.verified,
          ].filter(Boolean).length,
        },
      },
    });
  } catch (error) {
    console.error("💥 IPFS upload API error:", error);
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

// GET endpoint to retrieve ZKP results from IPFS
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const hash = searchParams.get("hash");

    if (!hash) {
      return NextResponse.json(
        { error: "IPFS hash is required" },
        { status: 400 }
      );
    }

    console.log("🌐 Retrieving ZKP results from IPFS hash:", hash);

    // Import the retrieve function dynamically to avoid issues
    const { retrieveFromIPFS } = await import("../../../lib/pinata-service");
    const data = await retrieveFromIPFS(hash);

    console.log("✅ Successfully retrieved ZKP results from IPFS");

    return NextResponse.json({
      success: true,
      data,
      retrievedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("❌ Failed to retrieve ZKP results from IPFS:", error);
    return NextResponse.json(
      {
        error: "Failed to retrieve data from IPFS",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
