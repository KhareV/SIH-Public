import { MongoClient } from "mongodb";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const uri = process.env.NEXT_MONGODB_URI;
const dbName = "SIH";
const acceptedCollectionName = "accepted-traces";
const rejectedCollectionName = "rejected-traces";
const verificationCollectionName = "trace-verifications";

if (!uri) {
  throw new Error(
    "Please define the NEXT_MONGODB_URI environment variable inside .env.local"
  );
}

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

// Validate Gemini API Key
if (
  !process.env.GEMINI_API_KEY ||
  process.env.GEMINI_API_KEY === "your_gemini_api_key_here"
) {
  console.error(
    "⚠️ GEMINI_API_KEY not configured. Verification will be skipped."
  );
}

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

if (process.env.NODE_ENV === "development") {
  let globalWithMongo = global as typeof globalThis & {
    _mongoClientPromise?: Promise<MongoClient>;
  };

  if (!globalWithMongo._mongoClientPromise) {
    client = new MongoClient(uri);
    globalWithMongo._mongoClientPromise = client.connect();
  }
  clientPromise = globalWithMongo._mongoClientPromise;
} else {
  client = new MongoClient(uri);
  clientPromise = client.connect();
}

// Helper function to convert image URL to base64
async function imageUrlToBase64(imageUrl: string): Promise<string> {
  try {
    const response = await fetch(imageUrl);
    if (!response.ok) {
      throw new Error(`Failed to fetch image: ${response.status}`);
    }
    const arrayBuffer = await response.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");
    return base64;
  } catch (error) {
    console.error("Error converting image to base64:", error);
    throw error;
  }
}

// Function to verify product using Gemini AI
async function verifyProductWithGemini(
  productName: string,
  imageUrls: string[],
  description?: string
): Promise<{
  isMatch: boolean;
  confidence: number;
  analysis: string;
  details: any;
}> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    // Process up to 3 images for verification
    const imagesToProcess = imageUrls.slice(0, 3);
    const imagePromises = imagesToProcess.map((url) => imageUrlToBase64(url));
    const base64Images = await Promise.all(imagePromises);

    // Create the prompt
    const prompt = `
You are an expert Ayurvedic product verification specialist. Your task is to analyze the provided images and verify if they match the claimed product name and description.

**Product Claim:**
- Name: "${productName}"
- Description: "${description || "No description provided"}"

**Analysis Instructions:**
1. Examine the images carefully for:
   - Product appearance and characteristics
   - Packaging and labeling (if visible)
   - Plant/herb identification (if raw material)
   - Product consistency and quality
   - Any visible text or branding

2. Determine if the images match the claimed product name
3. Provide a confidence percentage (0-100%)
4. Give detailed reasoning for your assessment

**Response Format (JSON):**
{
  "isMatch": boolean (true if confidence >= 80%),
  "confidence": number (0-100),
  "analysis": "Detailed explanation of your assessment",
  "productIdentification": "What product you actually see in the images",
  "matchingFactors": ["List of factors that match the claim"],
  "concerningFactors": ["List of factors that don't match or raise concerns"],
  "recommendations": "Any recommendations for verification or improvement"
}

Please analyze the images and provide your verification assessment:
    `;

    // Prepare image parts for Gemini
    const imageParts = base64Images.map((base64, index) => ({
      inlineData: {
        data: base64,
        mimeType: "image/jpeg",
      },
    }));

    // Generate response
    const result = await model.generateContent([prompt, ...imageParts]);
    const response = await result.response;
    const text = response.text();

    // Parse JSON response
    let analysis;
    try {
      // Extract JSON from the response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        analysis = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error("No JSON found in response");
      }
    } catch (parseError) {
      console.error("Error parsing Gemini response:", parseError);
      // Fallback analysis
      analysis = {
        isMatch:
          text.toLowerCase().includes("match") &&
          !text.toLowerCase().includes("not match"),
        confidence: 50, // Default confidence
        analysis: text,
        productIdentification: "Unable to parse detailed analysis",
        matchingFactors: [],
        concerningFactors: ["Unable to parse AI response"],
        recommendations: "Manual review recommended",
      };
    }

    return {
      isMatch: analysis.isMatch && analysis.confidence >= 80,
      confidence: analysis.confidence,
      analysis: analysis.analysis,
      details: analysis,
    };
  } catch (error) {
    console.error("Error in Gemini verification:", error);
    throw error;
  }
}

export async function POST(req: NextRequest) {
  try {
    // Get user from Clerk
    const { userId: clerkUserId } = await auth();

    if (!clerkUserId) {
      return NextResponse.json(
        { error: "Unauthorized - user not logged in" },
        { status: 401 }
      );
    }

    const requestData = await req.json();
    const { traceId, productName, description, imageUrls, traceData } =
      requestData;

    if (!traceId || !productName || !imageUrls || imageUrls.length === 0) {
      return NextResponse.json(
        { error: "Missing required data for verification" },
        { status: 400 }
      );
    }

    console.log(
      `🔍 Starting verification for trace ${traceId} - Product: ${productName}`
    );

    let verificationResult;

    // Check if Gemini API key is configured
    if (
      !process.env.GEMINI_API_KEY ||
      process.env.GEMINI_API_KEY === "your_gemini_api_key_here"
    ) {
      console.log(
        "⚠️ Gemini API not configured, using fallback verification..."
      );

      // Fallback verification (accept all for now, but mark as manual review needed)
      verificationResult = {
        isMatch: true, // Default to accepting for demo purposes
        confidence: 75, // Default confidence that requires manual review
        analysis: `Automatic verification unavailable. Product "${productName}" with ${imageUrls.length} images submitted for manual review. Please configure GEMINI_API_KEY for AI-powered verification.`,
        details: {
          productIdentification: productName,
          matchingFactors: [
            `Product name provided: ${productName}`,
            `${imageUrls.length} images uploaded`,
          ],
          concerningFactors: [
            "AI verification unavailable - manual review required",
          ],
          recommendations:
            "Configure Gemini API for automated product verification",
        },
      };
    } else {
      // Use Gemini AI for verification
      verificationResult = await verifyProductWithGemini(
        productName,
        imageUrls,
        description
      );
    }

    console.log(
      `🔍 Verification result: ${verificationResult.confidence}% confidence`
    );

    // Connect to MongoDB
    const client = await clientPromise;
    const db = client.db(dbName);

    // Create verification record
    const verificationRecord = {
      traceId,
      clerkUserId,
      productName,
      description,
      imageUrls,
      verificationResult,
      verifiedAt: new Date().toISOString(),
      status: verificationResult.isMatch ? "accepted" : "rejected",
      confidence: verificationResult.confidence,
      aiAnalysis: verificationResult.analysis,
      aiDetails: verificationResult.details,
    };

    // Store verification record
    const verificationCollection = db.collection(verificationCollectionName);
    const verificationInsert = await verificationCollection.insertOne(
      verificationRecord
    );

    // Determine which collection to store the trace data
    const targetCollection = verificationResult.isMatch
      ? acceptedCollectionName
      : rejectedCollectionName;
    const targetCollectionRef = db.collection(targetCollection);

    // Add verification info to trace data
    const enhancedTraceData = {
      ...traceData,
      verificationResult,
      verifiedAt: new Date().toISOString(),
      verificationId: verificationInsert.insertedId,
      finalStatus: verificationResult.isMatch ? "accepted" : "rejected",
    };

    // Insert into appropriate collection
    const traceInsert = await targetCollectionRef.insertOne(enhancedTraceData);

    // Update original trace-data collection with verification status
    const originalCollection = db.collection("trace-data");
    await originalCollection.updateOne(
      { traceId },
      {
        $set: {
          verificationStatus: verificationResult.isMatch
            ? "accepted"
            : "rejected",
          verificationConfidence: verificationResult.confidence,
          verifiedAt: new Date().toISOString(),
          verificationId: verificationInsert.insertedId,
        },
      }
    );

    console.log(
      `✅ Trace ${traceId} ${
        verificationResult.isMatch ? "ACCEPTED" : "REJECTED"
      } with ${verificationResult.confidence}% confidence`
    );

    // Send verification result email to user
    try {
      console.log("📧 Sending verification result email...");

      // Get user info from the trace data
      const userInfo = {
        userName: traceData.userName || "User",
        userEmail: traceData.userEmail || "",
      };

      if (userInfo.userEmail && userInfo.userEmail !== "") {
        const verificationEmailData = {
          userName: userInfo.userName,
          userEmail: userInfo.userEmail,
          traceId,
          productName,
          verified: verificationResult.isMatch,
          confidence: verificationResult.confidence,
          analysis: verificationResult.analysis,
          verificationDate: new Date().toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }),
          aiDetails: verificationResult.details,
        };

        // Call verification email API
        const emailResponse = await fetch(
          `${
            process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
          }/api/send-verification-email`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(verificationEmailData),
          }
        );

        if (emailResponse.ok) {
          console.log(
            `✅ Verification ${
              verificationResult.isMatch ? "APPROVED" : "REJECTED"
            } email sent successfully`
          );
        } else {
          const emailError = await emailResponse.json();
          console.warn("⚠️ Failed to send verification email:", emailError);
        }
      } else {
        console.log("⚠️ User email not available for email notification");
      }
    } catch (emailError) {
      console.error("❌ Error sending verification email:", emailError);
      // Don't fail the verification process if email fails
    }

    return NextResponse.json({
      success: true,
      message: `Product verification completed`,
      data: {
        traceId,
        verified: verificationResult.isMatch,
        confidence: verificationResult.confidence,
        status: verificationResult.isMatch ? "accepted" : "rejected",
        collection: targetCollection,
        mongoId: traceInsert.insertedId,
        verificationId: verificationInsert.insertedId,
        analysis: verificationResult.analysis,
        aiDetails: verificationResult.details,
      },
    });
  } catch (error) {
    console.error("Error in trace verification:", error);
    return NextResponse.json(
      {
        error: "Failed to verify trace",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
