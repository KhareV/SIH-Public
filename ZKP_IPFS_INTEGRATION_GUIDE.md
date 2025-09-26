# ZKP IPFS Integration Guide

This document explains the new Zero-Knowledge Proof (ZKP) results storage on IPFS with QR code generation for the Ayurvedic traceability system.

## Overview

When ZKP verifications are completed in the `new-trace` workflow, the results are automatically uploaded to IPFS (InterPlanetary File System) using Pinata, and a QR code is generated for easy access and sharing.

## Features

### ✅ What's Been Implemented

1. **IPFS Storage**: ZKP verification results are uploaded to IPFS via Pinata
2. **QR Code Generation**: Branded QR codes are generated for IPFS gateway URLs
3. **Email Integration**: QR codes are embedded in verification emails
4. **Automatic Workflow**: IPFS upload happens automatically after ZKP verification
5. **Immutable Storage**: Results are permanently stored and cannot be modified

### 🔧 Technical Components

#### 1. Pinata IPFS Service (`lib/pinata-service.ts`)

- Handles IPFS uploads using Pinata API
- Stores ZKP results as JSON files
- Generates IPFS gateway URLs
- Includes metadata for better organization

#### 2. QR Code Utilities (`lib/qr-code-utils.ts`)

- Generates QR codes in multiple formats (PNG, SVG, Base64)
- Creates branded QR codes with Ayurvedic theme colors
- Optimized for email embedding and sharing

#### 3. API Routes

- `/api/upload-zkp-ipfs`: Uploads ZKP results to IPFS and generates QR codes
- `/api/test-pinata`: Tests Pinata connection
- `/api/test-zkp-workflow`: Demonstrates the complete workflow

#### 4. Email Template Updates (`lib/email-templates.ts`)

- Embeds QR codes directly in verification emails
- Shows IPFS gateway URLs for direct access
- Displays verification summary with icons

## Configuration

### Environment Variables

```env
NEXT_PUBLIC_PINATA_API_KEY=
PINATA_SECRET_API_KEY=
NEXT_PUBLIC_PINATA_JWT=
NEXT_PUBLIC_PINATA_GATEWAY_URL=https://gateway.pinata.cloud/ipfs/
```

## How It Works

### 1. ZKP Verification Process

When users complete ZKP verifications in `new-trace`:

- Geographic verification (location-based zero-knowledge proof)
- Species verification (AI-enhanced with Gemini)
- Quality verification (score-based assessment)

### 2. IPFS Upload Workflow

```
ZKP Results → JSON Format → Pinata Upload → IPFS Hash → Gateway URL
```

### 3. QR Code Generation

```
Gateway URL → QR Code Generator → Base64/PNG/SVG → Email Embedding
```

### 4. Email Integration

```
ZKP Complete → IPFS Upload → QR Generate → Email with QR → User Notification
```

## Data Structure

### ZKP Results JSON Format

```json
{
  "traceId": "TR-1735233213123-abc123def",
  "timestamp": "2025-09-26T10:33:33.123Z",
  "geoVerification": {
    "verified": true,
    "zoneId": 2,
    "coordinates": {
      "latitude": 12.9716,
      "longitude": 77.5946,
      "accuracy": 10
    },
    "aiEnhanced": true,
    "aiConfidence": 95
  },
  "speciesVerification": {
    "verified": true,
    "species": "Withania somnifera",
    "confidence": 98,
    "enhancedData": {
      "authenticity": true,
      "medicinalValue": 92,
      "qualityGrade": "Premium"
    }
  },
  "qualityVerification": {
    "verified": true,
    "score": 96,
    "aiEnhanced": true,
    "aiScore": 94
  },
  "metadata": {
    "productName": "Ashwagandha Root Extract",
    "batchSize": "500 kg",
    "location": "Bangalore, Karnataka, India",
    "supplier": "Himalaya Wellness",
    "userName": "vkhare2909",
    "userEmail": "kharvedant05@gmail.com"
  }
}
```

## Usage Examples

### 1. Test Pinata Connection

```bash
curl http://localhost:3000/api/test-pinata
```

### 2. Test Complete Workflow

```bash
curl -X POST http://localhost:3000/api/test-zkp-workflow
```

### 3. Upload Custom ZKP Results

```bash
curl -X POST http://localhost:3000/api/upload-zkp-ipfs \
  -H "Content-Type: application/json" \
  -d '{
    "traceId": "YOUR_TRACE_ID",
    "geoVerification": {...},
    "speciesVerification": {...},
    "qualityVerification": {...},
    "metadata": {...}
  }'
```

## Email Template Features

### QR Code Section

- **Visual QR Code**: Embedded as base64 image
- **Direct Link**: Clickable IPFS gateway URL
- **Verification Icons**: Shows which ZKPs are included
- **Usage Instructions**: How to scan and share

### Sample Email Content

```html
🌐 IPFS Verification Portal Scan the QR code below to access your ZKP
verification results: [QR CODE IMAGE] Direct Link:
https://gateway.pinata.cloud/ipfs/QmHashExample... 🔒 ZKP Verifications
Included: 🌍 Geographic ✅ 🌿 Species ✅ ⭐ Quality ✅
```

## Benefits

### 🔒 **Immutable Storage**

- ZKP results cannot be altered once stored on IPFS
- Provides cryptographic proof of verification integrity

### 📱 **Easy Access**

- QR codes enable instant access via smartphone cameras
- No need for complex URLs or manual data entry

### 🤝 **Transparent Sharing**

- Stakeholders can verify authenticity independently
- Public gateway URLs work without special software

### 🌐 **Decentralized**

- Data exists across multiple IPFS nodes
- Not dependent on single server infrastructure

### ✉️ **Email Integration**

- QR codes embedded directly in notification emails
- Recipients can immediately access verification data

## Security Considerations

### ✅ **What's Protected**

- ZKP proofs maintain privacy (no exact coordinates revealed)
- IPFS provides content-addressing (tamper-evident)
- Gateway URLs are publicly accessible but data is immutable

### ⚠️ **Privacy Notes**

- IPFS data is public once uploaded
- QR codes and gateway URLs can be shared freely
- Zero-knowledge proofs protect sensitive location details

## Future Enhancements

### 🚀 **Potential Improvements**

1. **Private IPFS Networks**: For sensitive enterprise data
2. **Multi-Gateway Support**: Redundant access points
3. **Custom QR Styling**: Company-specific branding
4. **Batch Uploads**: Multiple traces in single IPFS file
5. **Verification Dashboard**: Web interface for IPFS data
6. **Mobile App Integration**: Native QR scanning features

## Troubleshooting

### Common Issues

#### IPFS Upload Failures

- Check Pinata API credentials
- Verify network connectivity
- Ensure JSON data is valid

#### QR Code Generation Errors

- Check if URL is properly formatted
- Verify QR code library dependencies
- Test with shorter URLs if needed

#### Email Embedding Issues

- Confirm base64 QR code format
- Check email template HTML validity
- Test with different email clients

### Debug Endpoints

- `/api/test-pinata` - Tests Pinata connection
- `/api/test-zkp-workflow` - Full workflow test
- `/api/upload-zkp-ipfs?hash=HASH` - Retrieve stored data

## Support

For issues or questions:

- **Email**: kharvedant05@gmail.com
- **User**: vkhare2909
- **System**: Ayurvedic Supply Chain Traceability

---

_Generated on: September 26, 2025_
_Version: 1.0.0_
_Integration: Complete ✅_
