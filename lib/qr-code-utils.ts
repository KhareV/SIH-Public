import QRCode from "qrcode";
import QRCodeSVG from "qrcode-svg";

export interface QRCodeOptions {
  size?: number;
  margin?: number;
  color?: {
    dark?: string;
    light?: string;
  };
  errorCorrectionLevel?: "L" | "M" | "Q" | "H";
  type?: "image/png" | "image/jpeg" | "svg";
}

export interface QRCodeResult {
  success: boolean;
  dataUrl?: string;
  svg?: string;
  error?: string;
}

/**
 * Generate QR code for IPFS gateway URL
 */
export async function generateQRCodeForIPFS(
  ipfsGatewayUrl: string,
  options: QRCodeOptions = {}
): Promise<QRCodeResult> {
  try {
    console.log("🔲 Generating QR code for IPFS URL:", ipfsGatewayUrl);

    const defaultOptions = {
      size: 256,
      margin: 2,
      color: {
        dark: "#000000",
        light: "#FFFFFF",
      },
      errorCorrectionLevel: "M" as const,
      type: "image/png" as const,
      ...options,
    };

    if (defaultOptions.type === "svg") {
      // Generate SVG QR code
      const qrSvg = new QRCodeSVG({
        content: ipfsGatewayUrl,
        padding: defaultOptions.margin,
        width: defaultOptions.size,
        height: defaultOptions.size,
        color: defaultOptions.color.dark,
        background: defaultOptions.color.light,
        ecl: defaultOptions.errorCorrectionLevel,
      });

      const svgString = qrSvg.svg();

      console.log("✅ SVG QR code generated successfully");
      return {
        success: true,
        svg: svgString,
      };
    } else {
      // Generate PNG/JPEG QR code
      const qrCodeDataUrl = await QRCode.toDataURL(ipfsGatewayUrl, {
        width: defaultOptions.size,
        margin: defaultOptions.margin,
        color: defaultOptions.color,
        errorCorrectionLevel: defaultOptions.errorCorrectionLevel,
        type: defaultOptions.type,
      });

      console.log("✅ QR code generated successfully");
      return {
        success: true,
        dataUrl: qrCodeDataUrl,
      };
    }
  } catch (error) {
    console.error("❌ Failed to generate QR code:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    };
  }
}

/**
 * Generate QR code as base64 image for email embedding
 */
export async function generateQRCodeBase64(
  url: string,
  size: number = 256
): Promise<string | null> {
  try {
    const dataUrl = await QRCode.toDataURL(url, {
      width: size,
      margin: 2,
      color: {
        dark: "#000000",
        light: "#FFFFFF",
      },
      errorCorrectionLevel: "M",
    });

    // Extract base64 part from data URL
    const base64 = dataUrl.split(",")[1];
    return base64;
  } catch (error) {
    console.error("❌ Failed to generate base64 QR code:", error);
    return null;
  }
}

/**
 * Generate QR code as buffer for file operations
 */
export async function generateQRCodeBuffer(
  url: string,
  options: QRCodeOptions = {}
): Promise<Buffer | null> {
  try {
    const defaultOptions = {
      width: 256,
      margin: 2,
      color: {
        dark: "#000000",
        light: "#FFFFFF",
      },
      errorCorrectionLevel: "M" as const,
      type: "png" as const,
    };

    // Remove incompatible options for buffer generation
    const bufferOptions = {
      width: defaultOptions.width,
      margin: defaultOptions.margin,
      color: defaultOptions.color,
      errorCorrectionLevel: defaultOptions.errorCorrectionLevel,
      type: defaultOptions.type,
    };

    const buffer = await QRCode.toBuffer(url, bufferOptions);
    return buffer;
  } catch (error) {
    console.error("❌ Failed to generate QR code buffer:", error);
    return null;
  }
}

/**
 * Generate multiple QR code formats for comprehensive usage
 */
export async function generateComprehensiveQRCode(
  url: string,
  options: QRCodeOptions = {}
): Promise<{
  success: boolean;
  dataUrl?: string;
  base64?: string;
  svg?: string;
  buffer?: Buffer;
  error?: string;
}> {
  try {
    console.log("🔲 Generating comprehensive QR code formats for:", url);

    const defaultOptions = {
      size: 256,
      margin: 2,
      color: {
        dark: "#000000",
        light: "#FFFFFF",
      },
      errorCorrectionLevel: "M" as const,
      ...options,
    };

    // Generate PNG data URL
    const dataUrl = await QRCode.toDataURL(url, {
      width: defaultOptions.size,
      margin: defaultOptions.margin,
      color: defaultOptions.color,
      errorCorrectionLevel: defaultOptions.errorCorrectionLevel,
    });

    // Extract base64
    const base64 = dataUrl.split(",")[1];

    // Generate buffer
    const buffer = await QRCode.toBuffer(url, {
      width: defaultOptions.size,
      margin: defaultOptions.margin,
      color: defaultOptions.color,
      errorCorrectionLevel: defaultOptions.errorCorrectionLevel,
      type: "png",
    });

    // Generate SVG
    const qrSvg = new QRCodeSVG({
      content: url,
      padding: defaultOptions.margin,
      width: defaultOptions.size,
      height: defaultOptions.size,
      color: defaultOptions.color.dark,
      background: defaultOptions.color.light,
      ecl: defaultOptions.errorCorrectionLevel,
    });
    const svg = qrSvg.svg();

    console.log("✅ Comprehensive QR code generated successfully");
    return {
      success: true,
      dataUrl,
      base64,
      svg,
      buffer,
    };
  } catch (error) {
    console.error("❌ Failed to generate comprehensive QR code:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    };
  }
}

/**
 * Create a branded QR code with custom styling for Ayurvedic traces
 */
export async function generateBrandedTraceQRCode(
  ipfsUrl: string,
  traceId: string
): Promise<QRCodeResult> {
  try {
    console.log("🎨 Generating branded QR code for trace:", traceId);

    // Custom branding colors for Ayurvedic theme
    const brandColors = {
      dark: "#059669", // Emerald green
      light: "#F0FDF4", // Very light green
    };

    const qrCodeDataUrl = await QRCode.toDataURL(ipfsUrl, {
      width: 300,
      margin: 3,
      color: brandColors,
      errorCorrectionLevel: "H", // Higher error correction for branded codes
    });

    console.log("✅ Branded QR code generated successfully");
    return {
      success: true,
      dataUrl: qrCodeDataUrl,
    };
  } catch (error) {
    console.error("❌ Failed to generate branded QR code:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    };
  }
}

/**
 * Validate if a string is a valid IPFS hash
 */
export function isValidIPFSHash(hash: string): boolean {
  // Basic IPFS hash validation (simplified)
  const ipfsHashRegex = /^Qm[1-9A-HJ-NP-Za-km-z]{44}$/; // CIDv0
  const ipfsHashV1Regex = /^b[a-z2-7]{58}$/; // CIDv1 base32

  return ipfsHashRegex.test(hash) || ipfsHashV1Regex.test(hash);
}

/**
 * Format IPFS URL for QR code display
 */
export function formatIPFSUrlForQR(gatewayUrl: string): string {
  // Ensure the URL is properly formatted and accessible
  if (!gatewayUrl.startsWith("http")) {
    return `https://gateway.pinata.cloud/ipfs/${gatewayUrl}`;
  }
  return gatewayUrl;
}
