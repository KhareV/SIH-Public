import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      latitude,
      longitude,
      address,
      productType,
      claimedOrigin,
      images = [],
    } = body;

    if (!latitude || !longitude) {
      return NextResponse.json(
        { error: "GPS coordinates are required for geographic verification" },
        { status: 400 }
      );
    }

    // Create Gemini model with standard version
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    // Create geographic analysis prompt
    const prompt = `
    You are a geographic and agricultural expert specializing in Indian medicinal plant cultivation regions.
    
    Analyze the provided location data and determine:
    
    Location Information:
    - Latitude: ${latitude}
    - Longitude: ${longitude}  
    - Address: ${address || "Not provided"}
    - Product Type: ${productType || "Not specified"}
    - Claimed Origin: ${claimedOrigin || "Not specified"}
    
    Please provide analysis in JSON format:
    {
      "geoVerification": {
        "coordinates": {"lat": ${latitude}, "lng": ${longitude}},
        "region": "Specific region/state name",
        "district": "District name if identifiable", 
        "climateZone": "Tropical/Subtropical/Temperate/etc",
        "elevationRange": "Estimated elevation range",
        "soilType": "Likely soil characteristics"
      },
      "suitabilityAnalysis": {
        "isOptimalRegion": true,
        "suitabilityScore": 85,
        "reasons": ["reason 1", "reason 2"],
        "seasonality": "Best cultivation seasons",
        "traditionalCultivation": "Historical cultivation in this region"
      },
      "authenticity": {
        "matchesClaimedOrigin": true,
        "confidenceLevel": 90,
        "riskFactors": ["risk 1", "risk 2"] or [],
        "recommendations": ["verification recommendation 1"]
      },
      "zkpParameters": {
        "zoneId": 1,
        "verified": true,
        "confidence": 90,
        "riskScore": 10
      },
      "additionalInfo": {
        "nearbyLandmarks": ["landmark 1", "landmark 2"],
        "agriculturalHub": "Is this area known for medicinal plant cultivation",
        "certificationRecommended": "Organic/GI/Ayush certification suitable"
      }
    }
    
    Zone ID mapping for India:
    - Zone 1: Northern India (Himachal Pradesh, Uttarakhand, J&K)
    - Zone 2: Central India (MP, Rajasthan, Gujarat) 
    - Zone 3: Western India (Maharashtra, Goa)
    - Zone 4: Southern India (Karnataka, Kerala, Tamil Nadu, Andhra Pradesh)
    - Zone 5: Eastern India (West Bengal, Odisha, Jharkhand)
    - Zone 6: Northeastern India (Assam, Meghalaya, etc.)
    
    Assign appropriate zone ID based on coordinates and set verified=true only if confidence >= 80.
    `;

    // Generate content with Gemini
    const result = await model.generateContent([prompt]);
    const response = await result.response;
    const text = response.text();

    // Parse JSON response
    try {
      const jsonStart = text.indexOf("{");
      const jsonEnd = text.lastIndexOf("}") + 1;
      const jsonText = text.substring(jsonStart, jsonEnd);
      const geoResult = JSON.parse(jsonText);

      // Validate and sanitize the response
      const zkpParams = geoResult.zkpParameters || {};
      zkpParams.zoneId = Math.min(Math.max(zkpParams.zoneId || 1, 1), 6);
      zkpParams.confidence = Math.min(
        Math.max(zkpParams.confidence || 0, 0),
        100
      );
      zkpParams.verified = zkpParams.confidence >= 80;
      zkpParams.riskScore = Math.min(
        Math.max(zkpParams.riskScore || 0, 0),
        100
      );

      return NextResponse.json({
        success: true,
        data: {
          ...geoResult,
          zkpParameters: zkpParams,
          processedAt: new Date().toISOString(),
          coordinates: { latitude, longitude },
        },
      });
    } catch (parseError) {
      console.error("Failed to parse Gemini geographic analysis:", parseError);
      console.log("Raw response:", text);

      // Fallback geographic assessment based on basic coordinate analysis
      let fallbackZone = 4; // Default to South India
      let fallbackRegion = "Unknown Region";

      // Basic zone assignment based on latitude
      if (latitude > 30) {
        fallbackZone = 1; // Northern
        fallbackRegion = "Northern India";
      } else if (latitude > 26) {
        fallbackZone = 2; // Central
        fallbackRegion = "Central India";
      } else if (latitude > 20 && longitude < 77) {
        fallbackZone = 3; // Western
        fallbackRegion = "Western India";
      } else if (latitude > 15) {
        fallbackZone = 4; // Southern
        fallbackRegion = "Southern India";
      } else if (longitude > 85) {
        fallbackZone = 6; // Northeast
        fallbackRegion = "Northeastern India";
      } else {
        fallbackZone = 5; // Eastern
        fallbackRegion = "Eastern India";
      }

      return NextResponse.json({
        success: true,
        data: {
          geoVerification: {
            coordinates: { lat: latitude, lng: longitude },
            region: fallbackRegion,
            district: "Cannot determine",
            climateZone: "Cannot determine",
            elevationRange: "Cannot determine",
            soilType: "Cannot determine",
          },
          suitabilityAnalysis: {
            isOptimalRegion: false,
            suitabilityScore: 50,
            reasons: ["AI analysis incomplete"],
            seasonality: "Manual verification required",
            traditionalCultivation: "Unknown",
          },
          authenticity: {
            matchesClaimedOrigin: false,
            confidenceLevel: 40,
            riskFactors: ["AI verification failed"],
            recommendations: ["Manual geographic verification recommended"],
          },
          zkpParameters: {
            zoneId: fallbackZone,
            verified: false,
            confidence: 40,
            riskScore: 60,
          },
          additionalInfo: {
            nearbyLandmarks: ["Unknown"],
            agriculturalHub: "Cannot determine",
            certificationRecommended: "Manual assessment required",
          },
        },
        note: "AI analysis failed, basic zone assignment applied",
      });
    }
  } catch (error) {
    console.error("Geographic verification error:", error);
    return NextResponse.json(
      {
        error: "Geographic verification failed",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
