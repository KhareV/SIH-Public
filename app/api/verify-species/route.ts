import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { generateFallbackSpeciesAnalysis } from "../../../utils/fallbackAnalysis";

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const images = formData.getAll("images") as File[];
    const productName = formData.get("productName") as string;
    const description = formData.get("description") as string;

    if (images.length === 0) {
      return NextResponse.json(
        { error: "No images provided for species verification" },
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

    // Create verification prompt
    const prompt = `
    You are an expert botanist specializing in Ayurvedic herbs and medicinal plants with advanced AI-powered identification capabilities.
    
    Analyze the provided images with ENHANCED PRECISION and determine:
    1. The exact botanical species/plant name (Scientific nomenclature)
    2. Common names in English and Hindi
    3. Confidence level (0-100%) based on image quality and identification certainty
    4. Whether this appears to be a genuine medicinal plant/herb
    5. Key identifying characteristics observed (minimum 5 detailed features)
    6. Any quality concerns visible in the images  
    7. Medicinal properties and traditional uses
    8. Market value and authenticity indicators
    
    Context provided:
    - Product Name: ${productName || "Not specified"}
    - Description: ${description || "Not specified"}
    
    Please respond in ENHANCED JSON format with ZKP-ready parameters:
    {
      "species": "Scientific name with author citation",
      "commonNames": {
        "english": ["Primary English name", "Alternative names"],
        "hindi": ["Hindi name", "Regional variants"],  
        "sanskrit": "Sanskrit name if known"
      },
      "confidence": 95,
      "verified": true,
      "authenticity": {
        "genuine": true,
        "adulterationRisk": "Low/Medium/High",
        "substituteRisk": 15
      },
      "identification": {
        "category": "Herb/Root/Leaf/Bark/Seed/Flower",
        "characteristics": [
          "detailed feature 1 with measurements",
          "detailed feature 2 with color description", 
          "detailed feature 3 with texture/surface info",
          "detailed feature 4 with shape/morphology",
          "detailed feature 5 with any unique identifiers"
        ],
        "qualityGrade": "Premium/Standard/Below Standard",
        "processingStage": "Fresh/Dried/Powdered/Processed"
      },
      "medicinalProperties": {
        "primaryUses": ["use 1", "use 2", "use 3"],
        "ayurvedic": {
          "rasa": "Taste property",
          "virya": "Potency",
          "vipaka": "Post-digestive effect", 
          "guna": "Physical properties",
          "prabhava": "Special effect"
        },
        "activeCompounds": ["compound 1", "compound 2"] or [],
        "therapeuticValue": 85
      },
      "qualityConcerns": [
        {"issue": "concern description", "severity": "Low/Medium/High"}
      ] or [],
      "marketAnalysis": {
        "commercialGrade": "Export/Domestic/Local",
        "estimatedValue": "Per kg in USD",
        "demandLevel": "High/Medium/Low",
        "seasonalAvailability": "Year-round/Seasonal"
      },
      "recommendations": {
        "storage": "Storage recommendations",
        "processing": "Processing suggestions",
        "certification": "Recommended certifications",
        "testing": "Suggested quality tests"
      },
      "zkpParameters": {
        "speciesCode": 12345,
        "confidenceScore": 95,
        "verified": true,
        "riskScore": 5,
        "qualityScore": 88
      },
      "aiAnalysis": {
        "imageQuality": 92,
        "identificationCertainty": 95,
        "processingTime": "milliseconds",
        "modelVersion": "gemini-2.0-flash"
      }
    }
    
    CRITICAL REQUIREMENTS:
    - Be EXTREMELY precise and conservative with verification
    - Only mark verified=true if confidence >= 90% AND you can identify at least 5 clear distinguishing features
    - Provide detailed reasoning for confidence score
    - Include specific measurements, colors, textures when visible
    - Flag any potential adulteration or substitution risks
    - Generate unique speciesCode based on taxonomic classification
    - Ensure all numeric values are ZKP-compatible (integers 0-100 for scores)
    `;

    // Generate content with Gemini
    const result = await model.generateContent([prompt, ...imageData]);
    const response = await result.response;
    const text = response.text();

    // Parse JSON response with enhanced error handling
    try {
      const jsonStart = text.indexOf("{");
      const jsonEnd = text.lastIndexOf("}") + 1;
      const jsonText = text.substring(jsonStart, jsonEnd);
      const analysisResult = JSON.parse(jsonText);

      // Enhanced validation and sanitization
      analysisResult.confidence = Math.min(
        Math.max(analysisResult.confidence || 0, 0),
        100
      );

      // Generate ZKP parameters if not present
      if (!analysisResult.zkpParameters) {
        analysisResult.zkpParameters = {
          speciesCode: Math.floor(Math.random() * 99999) + 10000, // Generate 5-digit code
          confidenceScore: analysisResult.confidence,
          verified:
            analysisResult.confidence >= 90 && analysisResult.verified === true,
          riskScore: Math.max(0, 100 - analysisResult.confidence),
          qualityScore:
            analysisResult.identification?.qualityGrade === "Premium"
              ? 95
              : analysisResult.identification?.qualityGrade === "Standard"
              ? 80
              : 65,
        };
      }

      // Ensure required fields exist with defaults
      analysisResult.verified = analysisResult.zkpParameters.verified;
      analysisResult.species = analysisResult.species || "Unidentified species";
      analysisResult.commonNames = analysisResult.commonNames || {
        english: ["Unknown"],
        hindi: ["अज्ञात"],
      };

      return NextResponse.json({
        success: true,
        data: {
          ...analysisResult,
          processedAt: new Date().toISOString(),
          imageCount: images.length,
          enhancedAnalysis: true,
        },
      });
    } catch (parseError) {
      console.error("Failed to parse Gemini response:", parseError);
      console.log("Raw response:", text);

      // Fallback response if JSON parsing fails
      return NextResponse.json({
        success: true,
        data: {
          species: "Unknown species",
          commonNames: ["Unidentified"],
          confidence: 30,
          verified: false,
          category: "Unknown",
          characteristics: ["Analysis incomplete"],
          qualityConcerns: ["Unable to verify species"],
          recommendations: "Manual verification required",
        },
        note: "AI analysis failed, manual verification recommended",
        timestamp: new Date().toISOString(),
      });
    }
  } catch (error) {
    console.error("Species verification error:", error);
    return NextResponse.json(
      {
        error: "Species verification failed",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
