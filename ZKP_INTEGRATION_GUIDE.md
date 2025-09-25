# ZKP Integration Guide

This document explains the Zero-Knowledge Proof (ZKP) integration in the Ayurvedic Supply Chain Traceability system.

## Overview

The system implements four main ZKP verifications:

1. **Role Verification** - During onboarding process
2. **Geographic Proof** - Location verification with geotagging
3. **Species Verification** - AI-powered species identification with ZKP
4. **Quality Verification** - Product quality assessment

## Components

### Hooks (`/hooks/`)

- `useRoleProof.ts` - Role verification ZKP
- `useGeographicProof.ts` - Geographic location ZKP
- `useSpeciesProof.ts` - Species identification ZKP
- `useQualityProof.ts` - Quality assessment ZKP
- `snarkSetup.ts` - ZKP circuit management

### Smart Contracts (`/contracts/abis/`)

- `RoleVerifier.json` - Role verification contract
- `GeographicVerifier.json` - Geographic proof contract
- `SpeciesVerifier.json` - Species verification contract
- `QualityVerifier.json` - Quality assessment contract

### Pages

- `/onboarding` - Role verification during user registration
- `/new-trace` - Geographic, species, and quality verification during trace creation
- `/zkp-test` - Comprehensive testing suite

### API Routes (`/app/api/`)

- `/verify-species` - Gemini AI species identification

## Features

### 1. Role Verification (Onboarding)

**Location**: `/onboarding` page, Step 2

**Process**:

1. User fills professional details (role, experience, organization)
2. System generates ZKP based on credentials
3. Verification happens off-chain for privacy
4. Results stored with user profile

**ZKP Inputs**:

- Role type (farmer, processor, distributor, etc.)
- Years of experience
- License status
- Organization verification status

### 2. Geographic Proof (New Trace)

**Location**: `/new-trace` page, Location section

**Process**:

1. User clicks GPS button to get location
2. System determines geographic zone based on coordinates
3. ZKP generated without revealing exact coordinates
4. Proof submitted to blockchain

**Features**:

- Real-time geolocation
- Zone-based verification
- Privacy-preserving location proof
- Reverse geocoding for address display

### 3. Species Verification (New Trace)

**Location**: `/new-trace` page, Image upload section

**Process**:

1. User uploads product images
2. Images sent to Google Gemini AI for analysis
3. AI identifies species with confidence score
4. If confidence ≥85%, ZKP generated
5. Blockchain verification of species authenticity

**AI Features**:

- Powered by Google Gemini 1.5 Flash
- Botanical species identification
- Confidence scoring
- Quality concern detection

### 4. Quality Verification (New Trace)

**Location**: `/new-trace` page, Quality Parameters section

**Process**:

1. User fills quality parameters from template
2. System calculates quality score
3. If score ≥80%, ZKP generated
4. Quality proof submitted to blockchain

## Testing

### ZKP Test Suite

Access `/zkp-test` to run comprehensive tests:

1. **Circuit Initialization** - Verify all ZKP circuits load
2. **Wallet Connection** - Check Web3 connectivity
3. **Role Verification** - Test role proof generation
4. **Geographic ZKP** - Test location verification
5. **Species AI + ZKP** - Test AI species identification
6. **Quality ZKP** - Test quality assessment

## Configuration

### Environment Variables

Copy `.env.template` to `.env.local` and configure:

```bash
# Contract Addresses
NEXT_PUBLIC_ROLE_VERIFIER_ADDRESS=0x...
NEXT_PUBLIC_GEOGRAPHIC_VERIFIER_ADDRESS=0x...
NEXT_PUBLIC_SPECIES_VERIFIER_ADDRESS=0x...
NEXT_PUBLIC_QUALITY_VERIFIER_ADDRESS=0x...

# AI Service
GEMINI_API_KEY=your_gemini_key

# Other required variables...
```

### Circuit Files

Ensure ZKP circuit files are available in `/public/circuits/`:

```
/public/circuits/
  RoleProof_js/RoleProof.wasm
  RoleProof_0000.zkey
  GeographicProof_js/GeographicProof.wasm
  GeographicProof_0000.zkey
  SpeciesProof_js/SpeciesProof.wasm
  SpeciesProof_0000.zkey
  QualityProof_js/QualityProof.wasm
  QualityProof_0000.zkey
```

## Integration Flow

### Complete User Journey

1. **User Registration** (`/onboarding`)

   - Step 1: Personal information
   - Step 2: Professional details + **Role ZKP Verification**
   - Step 3-5: Additional information
   - Completion: User onboarded with verified role

2. **Create New Trace** (`/new-trace`)

   - Basic product information
   - **Geographic ZKP**: Location verification with GPS
   - Image upload for product
   - **Species ZKP**: AI-powered species identification
   - Quality parameters entry
   - **Quality ZKP**: Quality assessment verification
   - Submit trace with all ZKP proofs

3. **Result**: Fully verified trace with:
   - ✅ Verified user role
   - ✅ Verified geographic origin
   - ✅ Verified species authenticity
   - ✅ Verified quality standards

## Technical Details

### ZKP Libraries

- **snarkjs** - ZKP generation and verification
- **circom** - Circuit compilation (for circuit development)

### AI Integration

- **Google Gemini 1.5 Flash** - Species identification
- **Custom prompt engineering** for botanical analysis

### Blockchain Integration

- **Wagmi** - Web3 React hooks
- **Ethereum/Polygon** - Smart contract deployment

### Privacy Features

- Zero-knowledge proofs preserve privacy
- Location zone verification without exact coordinates
- Role verification without revealing personal details
- Quality assessment without exposing sensitive data

## Security Considerations

1. **Circuit Security**: All ZKP circuits should be audited
2. **Key Management**: Proper handling of proof generation keys
3. **AI Security**: Rate limiting and input validation for AI endpoints
4. **Data Privacy**: Minimal data exposure through ZKPs

## Troubleshooting

### Common Issues

1. **Circuits not loading**

   - Check circuit files are in `/public/circuits/`
   - Verify file permissions
   - Check browser console for errors

2. **Wallet connection issues**

   - Ensure MetaMask is installed
   - Check network configuration
   - Verify contract addresses

3. **AI verification failing**

   - Check GEMINI_API_KEY is set
   - Verify image upload functionality
   - Check API rate limits

4. **ZKP generation errors**
   - Ensure circuit files are valid
   - Check input parameter ranges
   - Monitor browser memory usage

## Future Enhancements

1. **Additional ZKPs**

   - Supply chain step verification
   - Timestamp proofs
   - Multi-party computation

2. **Advanced AI**

   - Multiple AI model ensemble
   - Custom trained models
   - Real-time quality detection

3. **Enhanced Privacy**
   - Anonymous credentials
   - Selective disclosure
   - Cross-chain privacy

## Support

For integration support:

1. Check the test suite at `/zkp-test`
2. Review browser console for detailed errors
3. Verify all environment variables are set
4. Test individual components before full integration
