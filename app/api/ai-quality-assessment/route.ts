import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const images = formData.getAll("images") as File[];
    const productName = formData.get("productName") as string;
    const description = formData.get("description") as string;
    const productType = formData.get("productType") as string;
    const location = formData.get("location") as string;
    const qualityParameters = formData.get("qualityParameters") as string;

    if (images.length === 0) {
      return NextResponse.json(
        { error: "No images provided for quality assessment" },
        { status: 400 }
      );
    }

    // Convert images to base64
    const imagePromises = images.slice(0, 3).map(async (image) => {
      const bytes = await image.arrayBuffer();
      const base64 = Buffer.from(bytes).toString("base64");
      return {
        inlineData: {
          data: base64,
          mimeType: image.type,
        },
      };
    });

    const imageData = await Promise.all(imagePromises);

    // Create Gemini model with standard version
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    // Parse existing quality parameters
    let parsedParams = {};
    try {
      parsedParams = qualityParameters ? JSON.parse(qualityParameters) : {};
    } catch (e) {
      console.warn("Failed to parse quality parameters:", e);
    }

    // Create AI quality assessment prompt
    const prompt = `
    You are an expert quality assessor specializing in Ayurvedic herbs and medicinal plants.
    
    Analyze the provided images for quality assessment and provide comprehensive scoring:
    
    Product Information:
    - Product Name: ${productName || "Not specified"}
    - Description: ${description || "Not specified"} 
    - Product Type: ${productType || "Not specified"}
    - Location: ${location || "Not specified"}
    - Current Quality Parameters: ${JSON.stringify(parsedParams, null, 2)}
    
    Assess the following quality aspects based on visual inspection:
    1. **Physical Appearance** (0-100): Color, shape, size consistency, surface quality
    2. **Freshness/Condition** (0-100): Signs of decay, mold, pest damage, aging
    3. **Purity** (0-100): Foreign matter, adulterants, cleanliness
    4. **Processing Quality** (0-100): Proper drying, cutting, storage indicators
    5. **Overall Marketability** (0-100): Commercial viability and grade
    
    Provide detailed analysis in JSON format:
    {
      "overallScore": 85,
      "qualityGrade": "Premium/Standard/Below Standard", 
      "assessments": {
        "appearance": {"score": 88, "notes": "Good color and consistency"},
        "freshness": {"score": 92, "notes": "Well preserved, no visible decay"},
        "purity": {"score": 85, "notes": "Minimal foreign matter present"},
        "processing": {"score": 80, "notes": "Adequate processing visible"},
        "marketability": {"score": 87, "notes": "Good commercial appeal"}
      },
      "strengths": ["strength 1", "strength 2"],
      "concerns": ["concern 1", "concern 2"] or [],
      "recommendations": ["recommendation 1", "recommendation 2"],
      "aiConfidence": 92,
      "zkpReady": true,
      "suggestedPrice": "Per kg estimate in USD",
      "shelfLife": "Estimated shelf life",
      "certification": "Organic/Premium/Standard/Below Standard"
    }
    
    Base your assessment on industry standards for Ayurvedic herbs and medicinal plants.
    Only set zkpReady to true if overall score >= 75 and ai confidence >= 80.
    `;

    // Generate content with Gemini
    const result = await model.generateContent([prompt, ...imageData]);
    const response = await result.response;
    const text = response.text();

    // Parse JSON response
    try {
      const jsonStart = text.indexOf("{");
      const jsonEnd = text.lastIndexOf("}") + 1;
      const jsonText = text.substring(jsonStart, jsonEnd);
      const qualityResult = JSON.parse(jsonText);

      // Validate and sanitize the response
      qualityResult.overallScore = Math.min(
        Math.max(qualityResult.overallScore || 0, 0),
        100
      );
      qualityResult.aiConfidence = Math.min(
        Math.max(qualityResult.aiConfidence || 0, 0),
        100
      );
      qualityResult.zkpReady =
        qualityResult.overallScore >= 75 && qualityResult.aiConfidence >= 80;

      // Generate ZKP-compatible quality parameters
      const zkpParams = {
        qualityScore: Math.floor(qualityResult.overallScore),
        threshold: 75,
        confidence: Math.floor(qualityResult.aiConfidence),
        verified: qualityResult.zkpReady,
      };

      return NextResponse.json({
        success: true,
        data: {
          ...qualityResult,
          zkpParameters: zkpParams,
          processedAt: new Date().toISOString(),
          imageCount: images.length,
        },
      });
    } catch (parseError) {
      console.error("Failed to parse Gemini quality assessment:", parseError);
      console.log("Raw response:", text);

      // Fallback quality assessment
      const fallbackScore = 60;
      return NextResponse.json({
        success: true,
        data: {
          overallScore: fallbackScore,
          qualityGrade: "Standard",
          assessments: {
            appearance: {
              score: fallbackScore,
              notes: "AI analysis incomplete",
            },
            freshness: { score: fallbackScore, notes: "Unable to assess" },
            purity: {
              score: fallbackScore,
              notes: "Manual verification needed",
            },
            processing: { score: fallbackScore, notes: "Cannot determine" },
            marketability: {
              score: fallbackScore,
              notes: "Requires human assessment",
            },
          },
          strengths: ["Manual assessment required"],
          concerns: ["AI analysis failed"],
          recommendations: ["Conduct manual quality inspection"],
          aiConfidence: 30,
          zkpReady: false,
          zkpParameters: {
            qualityScore: fallbackScore,
            threshold: 75,
            confidence: 30,
            verified: false,
          },
        },
        note: "AI analysis failed, manual assessment recommended",
      });
    }
  } catch (error) {
    console.error("Quality assessment error:", error);
    return NextResponse.json(
      {
        error: "Quality assessment failed",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
