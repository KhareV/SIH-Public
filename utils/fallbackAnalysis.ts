// Fallback analysis functions for when AI services fail

export const generateFallbackSpeciesAnalysis = (
  productName?: string,
  description?: string,
  imageCount = 0
) => {
  return {
    species: `Unknown medicinal plant (${productName || "Unidentified"})`,
    commonNames: {
      english: [productName || "Unknown plant"],
      hindi: ["अज्ञात पौधा"],
    },
    confidence: 35, // Low confidence for fallback
    verified: false,
    authenticity: {
      genuine: false,
      adulterationRisk: "High",
      substituteRisk: 85,
    },
    identification: {
      category: "Unknown",
      characteristics: ["Manual identification required", "AI analysis failed"],
      qualityGrade: "Requires Assessment",
      processingStage: "Cannot determine",
    },
    medicinalProperties: {
      primaryUses: ["Manual verification required"],
      ayurvedic: {
        rasa: "Unknown",
        virya: "Unknown",
        vipaka: "Unknown",
        guna: "Unknown",
        prabhava: "Unknown",
      },
      activeCompounds: [],
      therapeuticValue: 25,
    },
    qualityConcerns: [
      { issue: "AI analysis failed", severity: "High" },
      { issue: "Manual verification required", severity: "High" },
      { issue: "Species identification uncertain", severity: "High" },
    ],
    marketAnalysis: {
      commercialGrade: "Unknown",
      estimatedValue: "Requires expert assessment",
      demandLevel: "Unknown",
      seasonalAvailability: "Unknown",
    },
    recommendations: {
      storage: "Consult botanical expert",
      processing: "Do not process without identification",
      certification: "Expert verification mandatory",
      testing: "Lab analysis and botanical identification required",
    },
    zkpParameters: {
      speciesCode: 99999, // Special code for unknown species
      confidenceScore: 35,
      verified: false,
      riskScore: 65,
      qualityScore: 25,
    },
    aiAnalysis: {
      imageQuality: Math.max(30, Math.min(70, imageCount * 15)), // Basic estimate
      identificationCertainty: 35,
      processingTime: "N/A",
      modelVersion: "fallback-rule-based",
    },
  };
};

export const generateFallbackQualityAnalysis = (
  qualityParameters: any,
  productName?: string,
  imageCount = 0
) => {
  // Calculate basic quality score from parameters
  let baseScore = 50;

  if (qualityParameters && typeof qualityParameters === "object") {
    const paramCount = Object.keys(qualityParameters).length;
    const filledParams = Object.values(qualityParameters).filter(
      (v) => v && v.toString().trim()
    ).length;

    baseScore += (filledParams / Math.max(paramCount, 1)) * 30; // Up to 30 points for completion

    // Basic parameter analysis
    Object.entries(qualityParameters).forEach(([key, value]) => {
      const numValue = parseFloat(value?.toString() || "0");
      if (!isNaN(numValue)) {
        if (key.toLowerCase().includes("purity") && numValue >= 90)
          baseScore += 5;
        if (key.toLowerCase().includes("moisture") && numValue <= 12)
          baseScore += 3;
        if (key.toLowerCase().includes("contamination") && numValue <= 2)
          baseScore += 5;
      }
    });
  }

  baseScore = Math.min(baseScore, 85); // Cap fallback scores

  return {
    overallScore: Math.floor(baseScore),
    qualityGrade: baseScore >= 70 ? "Standard" : "Below Standard",
    assessments: {
      appearance: {
        score: baseScore - 5,
        notes: "Cannot assess without AI - manual verification required",
      },
      freshness: { score: baseScore - 10, notes: "Visual assessment needed" },
      purity: { score: baseScore, notes: "Based on provided parameters only" },
      processing: { score: baseScore - 8, notes: "Manual inspection required" },
      marketability: {
        score: baseScore - 15,
        notes: "Market assessment requires expert evaluation",
      },
    },
    strengths: ["Parameter data provided"],
    concerns: [
      "AI visual assessment failed",
      "Manual quality inspection required",
      "Cannot verify appearance and freshness",
    ],
    recommendations: [
      "Conduct manual visual inspection",
      "Verify with quality expert",
      "Consider laboratory testing",
    ],
    aiConfidence: 25,
    zkpReady: false, // Never ZKP ready without proper analysis
    zkpParameters: {
      qualityScore: Math.floor(baseScore),
      threshold: 75,
      confidence: 25,
      verified: false,
    },
  };
};

export const generateFallbackGeoAnalysis = (
  latitude: number,
  longitude: number,
  productType?: string
) => {
  // Basic zone assignment based on coordinates
  let zoneId = 4; // Default to South India
  let regionName = "Unknown Region";

  // Simple zone mapping for Indian coordinates
  if (latitude >= 8 && latitude <= 37 && longitude >= 68 && longitude <= 97) {
    if (latitude >= 28) {
      zoneId = 1; // Northern India
      regionName = "Northern India";
    } else if (latitude >= 23) {
      zoneId = 2; // Central India
      regionName = "Central India";
    } else if (latitude >= 15 && longitude < 77) {
      zoneId = 3; // Western India
      regionName = "Western India";
    } else if (latitude >= 8) {
      zoneId = 4; // Southern India
      regionName = "Southern India";
    }
  }

  return {
    geoVerification: {
      coordinates: { lat: latitude, lng: longitude },
      region: regionName,
      district: "Cannot determine without AI",
      climateZone: "Requires analysis",
      elevationRange: "Unknown",
      soilType: "Manual assessment needed",
    },
    suitabilityAnalysis: {
      isOptimalRegion: false, // Conservative for fallback
      suitabilityScore: 45,
      reasons: ["AI analysis unavailable", "Basic coordinate mapping only"],
      seasonality: "Consult local agricultural experts",
      traditionalCultivation: "Research required",
    },
    authenticity: {
      matchesClaimedOrigin: false, // Conservative
      confidenceLevel: 30,
      riskFactors: ["AI verification failed", "Limited geographic data"],
      recommendations: [
        "Manual geographic verification",
        "Local expert consultation",
      ],
    },
    zkpParameters: {
      zoneId,
      verified: false, // Never verified without proper analysis
      confidence: 30,
      riskScore: 70,
    },
    additionalInfo: {
      nearbyLandmarks: ["Geographic analysis unavailable"],
      agriculturalHub: "Requires local knowledge",
      certificationRecommended: "Geographic expert verification needed",
    },
  };
};
