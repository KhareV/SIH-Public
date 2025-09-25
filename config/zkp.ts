// ZKP Configuration and Contract Addresses
export const ZKP_CONFIG = {
  // Contract Addresses (these should be set in environment variables)
  contracts: {
    roleVerifier: process.env.NEXT_PUBLIC_ROLE_VERIFIER_ADDRESS,
    geographicVerifier: process.env.NEXT_PUBLIC_GEOGRAPHIC_VERIFIER_ADDRESS,
    speciesVerifier: process.env.NEXT_PUBLIC_SPECIES_VERIFIER_ADDRESS,
    qualityVerifier: process.env.NEXT_PUBLIC_QUALITY_VERIFIER_ADDRESS,
  },

  // Circuit Configuration
  circuits: {
    paths: {
      roleProof: {
        wasm: "/circuits/RoleProof_js/RoleProof.wasm",
        zkey: "/circuits/RoleProof_0000.zkey",
      },
      geographicProof: {
        wasm: "/circuits/GeographicProof_js/GeographicProof.wasm",
        zkey: "/circuits/GeographicProof_0000.zkey",
      },
      speciesProof: {
        wasm: "/circuits/SpeciesProof_js/SpeciesProof.wasm",
        zkey: "/circuits/SpeciesProof_0000.zkey",
      },
      qualityProof: {
        wasm: "/circuits/QualityProof_js/QualityProof.wasm",
        zkey: "/circuits/QualityProof_0000.zkey",
      },
    },

    // Verification thresholds
    thresholds: {
      role: {
        minExperience: 2,
        adminMinExperience: 5,
        confidenceThreshold: 75,
      },
      geographic: {
        maxLocationRadius: 1000, // meters
        allowedZones: [1, 2, 3, 4], // India zones
      },
      species: {
        minConfidence: 85,
        aiVerificationRequired: true,
      },
      quality: {
        minScore: 80,
        parametersRequired: true,
      },
    },
  },

  // AI Configuration
  ai: {
    gemini: {
      model: "gemini-2.0-flash",
      maxImages: 3,
      timeoutMs: 30000,
    },
  },

  // Geolocation Configuration
  geolocation: {
    options: {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 300000,
    },
    zones: {
      1: { name: "Western India", bounds: { lat: [15, 28], lng: [68, 77] } },
      2: { name: "Northern India", bounds: { lat: [23, 37], lng: [70, 88] } },
      3: { name: "Central India", bounds: { lat: [15, 28], lng: [77, 87] } },
      4: { name: "Southern India", bounds: { lat: [8, 20], lng: [77, 87] } },
    },
  },
};

// Validation functions
export const validateConfig = () => {
  const missingEnvVars = [];

  if (!process.env.NEXT_PUBLIC_ROLE_VERIFIER_ADDRESS) {
    missingEnvVars.push("NEXT_PUBLIC_ROLE_VERIFIER_ADDRESS");
  }
  if (!process.env.NEXT_PUBLIC_GEOGRAPHIC_VERIFIER_ADDRESS) {
    missingEnvVars.push("NEXT_PUBLIC_GEOGRAPHIC_VERIFIER_ADDRESS");
  }
  if (!process.env.NEXT_PUBLIC_SPECIES_VERIFIER_ADDRESS) {
    missingEnvVars.push("NEXT_PUBLIC_SPECIES_VERIFIER_ADDRESS");
  }
  if (!process.env.NEXT_PUBLIC_QUALITY_VERIFIER_ADDRESS) {
    missingEnvVars.push("NEXT_PUBLIC_QUALITY_VERIFIER_ADDRESS");
  }
  if (!process.env.GEMINI_API_KEY) {
    missingEnvVars.push("GEMINI_API_KEY");
  }

  if (missingEnvVars.length > 0) {
    console.warn("Missing ZKP environment variables:", missingEnvVars);
    return false;
  }

  return true;
};

export default ZKP_CONFIG;
