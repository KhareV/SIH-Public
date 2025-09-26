import { NextRequest, NextResponse } from "next/server";
import { uploadJSONToIPFS } from "../../../lib/pinata-service";
import { generateBrandedTraceQRCode } from "../../../lib/qr-code-utils";

export async function POST(request: NextRequest) {
  try {
    console.log("🧪 Testing ZKP to IPFS workflow...");

    // Sample ZKP data for testing
    const testZKPData = {
      traceId: `TEST-${Date.now()}`,
      timestamp: new Date().toISOString(),
      geoVerification: {
        verified: true,
        zoneId: 2,
        coordinates: {
          latitude: 12.9716,
          longitude: 77.5946,
          accuracy: 10,
        },
        aiEnhanced: true,
        aiConfidence: 95,
      },
      speciesVerification: {
        verified: true,
        species: "Withania somnifera",
        confidence: 98,
        enhancedData: {
          authenticity: true,
          medicinalValue: 92,
          aiAnalysis: {
            visualMatch: true,
            colorProfile: "correct",
            textureAnalysis: "authentic",
          },
          qualityGrade: "Premium",
        },
      },
      qualityVerification: {
        verified: true,
        score: 96,
        aiEnhanced: true,
        aiScore: 94,
      },
      metadata: {
        productName: "Ashwagandha Root Extract",
        batchSize: "500 kg",
        location: "Bangalore, Karnataka, India",
        supplier: "Himalaya Wellness",
        userName: "Test User",
        userEmail: "test@example.com",
      },
    };

    // Upload to IPFS
    console.log("🌐 Uploading test ZKP data to IPFS...");
    const ipfsResult = await uploadJSONToIPFS(
      testZKPData,
      `test-zkp-${testZKPData.traceId}.json`,
      {
        description: "Test ZKP verification results for demonstration",
        keyvalues: {
          traceId: testZKPData.traceId,
          productName: testZKPData.metadata.productName,
          allVerified: "true",
          testMode: "true",
        },
      }
    );

    if (!ipfsResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: "IPFS upload failed",
          details: ipfsResult.error,
        },
        { status: 500 }
      );
    }

    // Generate QR code
    console.log("🔲 Generating QR code for IPFS URL...");
    const qrResult = await generateBrandedTraceQRCode(
      ipfsResult.gatewayUrl!,
      testZKPData.traceId
    );

    if (!qrResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: "QR code generation failed",
          details: qrResult.error,
        },
        { status: 500 }
      );
    }

    console.log("✅ Test workflow completed successfully!");

    return NextResponse.json({
      success: true,
      message: "🎉 ZKP to IPFS workflow test completed successfully!",
      data: {
        testTraceId: testZKPData.traceId,
        ipfs: {
          hash: ipfsResult.hash,
          gatewayUrl: ipfsResult.gatewayUrl,
          ipfsUrl: ipfsResult.ipfsUrl,
        },
        qrCode: {
          dataUrl: qrResult.dataUrl,
        },
        zkpSummary: {
          geoVerified: testZKPData.geoVerification.verified,
          speciesVerified: testZKPData.speciesVerification.verified,
          qualityVerified: testZKPData.qualityVerification.verified,
          totalVerifications: 3,
        },
        instructions: {
          howToAccess:
            "Click the gateway URL or scan the QR code to view the ZKP results",
          sharing:
            "Share the gateway URL with stakeholders for transparent verification",
          permanence:
            "Data is permanently stored on IPFS and cannot be modified",
        },
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("💥 Test workflow error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Test workflow failed",
        details: error instanceof Error ? error.message : "Unknown error",
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
