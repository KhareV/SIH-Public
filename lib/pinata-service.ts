import axios from "axios";

// Pinata configuration using provided credentials
const PINATA_API_KEY =
  process.env.NEXT_PUBLIC_PINATA_API_KEY;
const PINATA_SECRET_API_KEY =
  process.env.PINATA_SECRET_API_KEY;
const PINATA_JWT =
  process.env.NEXT_PUBLIC_PINATA_JWT;
const PINATA_GATEWAY_URL =
  process.env.NEXT_PUBLIC_PINATA_GATEWAY_URL ||
  "https://gateway.pinata.cloud/ipfs/";

// Types for ZKP results
export interface ZKPResults {
  traceId: string;
  timestamp: string;
  geoVerification?: {
    verified: boolean;
    zoneId?: number;
    coordinates?: {
      latitude: number;
      longitude: number;
      accuracy: number;
    };
    aiEnhanced?: boolean;
    aiConfidence?: number;
  };
  speciesVerification?: {
    verified: boolean;
    species?: string;
    confidence?: number;
    enhancedData?: {
      authenticity: boolean;
      medicinalValue: number;
      aiAnalysis: any;
      qualityGrade: string;
    };
  };
  qualityVerification?: {
    verified: boolean;
    score?: number;
    aiEnhanced?: boolean;
    aiScore?: number;
  };
  metadata: {
    productName: string;
    batchSize: string;
    location: string;
    supplier?: string;
    userName: string;
    userEmail: string;
  };
}

export interface PinataResponse {
  IpfsHash: string;
  PinSize: number;
  Timestamp: string;
  isDuplicate?: boolean;
}

export interface IPFSUploadResult {
  success: boolean;
  hash?: string;
  ipfsUrl?: string;
  gatewayUrl?: string;
  error?: string;
}

/**
 * Upload ZKP results to IPFS using Pinata
 */
export async function uploadZKPResultsToIPFS(
  zkpResults: ZKPResults
): Promise<IPFSUploadResult> {
  try {
    console.log("🌐 Uploading ZKP results to IPFS via Pinata...");

    // Prepare metadata for Pinata
    const metadata = {
      name: `ZKP-Trace-${zkpResults.traceId}`,
      description: `Zero-Knowledge Proof verification results for trace ${zkpResults.traceId}`,
      keyvalues: {
        traceId: zkpResults.traceId,
        productName: zkpResults.metadata.productName,
        timestamp: zkpResults.timestamp,
        geoVerified: zkpResults.geoVerification?.verified.toString() || "false",
        speciesVerified:
          zkpResults.speciesVerification?.verified.toString() || "false",
        qualityVerified:
          zkpResults.qualityVerification?.verified.toString() || "false",
      },
    };

    // Create form data for upload
    const formData = new FormData();

    // Convert ZKP results to JSON blob
    const zkpBlob = new Blob([JSON.stringify(zkpResults, null, 2)], {
      type: "application/json",
    });

    formData.append("file", zkpBlob, `zkp-results-${zkpResults.traceId}.json`);
    formData.append("pinataMetadata", JSON.stringify(metadata));

    // Pinata options for better organization
    const pinataOptions = {
      cidVersion: 1,
      customPinPolicy: {
        regions: [
          {
            id: "FRA1",
            desiredReplicationCount: 1,
          },
          {
            id: "NYC1",
            desiredReplicationCount: 1,
          },
        ],
      },
    };

    formData.append("pinataOptions", JSON.stringify(pinataOptions));

    // Upload to Pinata using JWT authentication
    const response = await axios.post(
      "https://api.pinata.cloud/pinning/pinFileToIPFS",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${PINATA_JWT}`,
        },
        timeout: 30000, // 30 second timeout
      }
    );

    if (response.status === 200 && response.data.IpfsHash) {
      const hash = response.data.IpfsHash;
      const ipfsUrl = `ipfs://${hash}`;
      const gatewayUrl = `${PINATA_GATEWAY_URL}${hash}`;

      console.log("✅ ZKP results uploaded to IPFS successfully:", {
        hash,
        ipfsUrl,
        gatewayUrl,
        pinSize: response.data.PinSize,
      });

      return {
        success: true,
        hash,
        ipfsUrl,
        gatewayUrl,
      };
    } else {
      throw new Error("Invalid response from Pinata API");
    }
  } catch (error) {
    console.error("❌ Failed to upload ZKP results to IPFS:", error);

    if (axios.isAxiosError(error)) {
      const errorMessage = error.response?.data?.error || error.message;
      console.error("Pinata API Error:", {
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data,
      });

      return {
        success: false,
        error: `Pinata API Error: ${errorMessage}`,
      };
    }

    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    };
  }
}

/**
 * Upload any JSON data to IPFS via Pinata
 */
export async function uploadJSONToIPFS(
  data: any,
  filename: string,
  metadata?: any
): Promise<IPFSUploadResult> {
  try {
    console.log(`🌐 Uploading ${filename} to IPFS via Pinata...`);

    const pinataMetadata = {
      name: filename,
      description: metadata?.description || `JSON data uploaded via Pinata`,
      keyvalues: metadata?.keyvalues || {},
    };

    const formData = new FormData();

    const jsonBlob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });

    formData.append("file", jsonBlob, filename);
    formData.append("pinataMetadata", JSON.stringify(pinataMetadata));

    const response = await axios.post(
      "https://api.pinata.cloud/pinning/pinFileToIPFS",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${PINATA_JWT}`,
        },
        timeout: 30000,
      }
    );

    if (response.status === 200 && response.data.IpfsHash) {
      const hash = response.data.IpfsHash;
      const ipfsUrl = `ipfs://${hash}`;
      const gatewayUrl = `${PINATA_GATEWAY_URL}${hash}`;

      console.log(`✅ ${filename} uploaded to IPFS successfully:`, {
        hash,
        gatewayUrl,
      });

      return {
        success: true,
        hash,
        ipfsUrl,
        gatewayUrl,
      };
    } else {
      throw new Error("Invalid response from Pinata API");
    }
  } catch (error) {
    console.error(`❌ Failed to upload ${filename} to IPFS:`, error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    };
  }
}

/**
 * Retrieve data from IPFS using Pinata gateway
 */
export async function retrieveFromIPFS(hash: string): Promise<any> {
  try {
    console.log(`🌐 Retrieving data from IPFS hash: ${hash}`);

    const response = await axios.get(`${PINATA_GATEWAY_URL}${hash}`, {
      timeout: 15000,
    });

    if (response.status === 200) {
      console.log("✅ Successfully retrieved data from IPFS");
      return response.data;
    } else {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
  } catch (error) {
    console.error("❌ Failed to retrieve data from IPFS:", error);
    throw error;
  }
}

/**
 * Test Pinata connection and authentication
 */
export async function testPinataConnection(): Promise<boolean> {
  try {
    console.log("🧪 Testing Pinata connection...");

    const response = await axios.get(
      "https://api.pinata.cloud/data/testAuthentication",
      {
        headers: {
          Authorization: `Bearer ${PINATA_JWT}`,
        },
        timeout: 10000,
      }
    );

    if (
      response.status === 200 &&
      response.data.message ===
        "Congratulations! You are communicating with the Pinata API!"
    ) {
      console.log("✅ Pinata connection test successful");
      return true;
    } else {
      console.warn("⚠️ Unexpected response from Pinata:", response.data);
      return false;
    }
  } catch (error) {
    console.error("❌ Pinata connection test failed:", error);
    return false;
  }
}

/**
 * Generate a QR code-compatible URL for IPFS hash
 */
export function generateIPFSQRUrl(hash: string): string {
  return `${PINATA_GATEWAY_URL}${hash}`;
}

export { PINATA_GATEWAY_URL };
