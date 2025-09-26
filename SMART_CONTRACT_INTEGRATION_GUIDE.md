# Smart Contract Integration Guide for New-Trace

This guide explains how the ABI functions from the GeographicVerifier smart contract have been integrated with the new-trace component to enable smart contract execution.

## 🔗 Integration Overview

The smart contract integration allows users to:

- Execute geographic verification using Zero-Knowledge Proofs (ZKP)
- Verify product quality on-chain
- Verify species authenticity using ML + blockchain
- Register comprehensive trace data on the blockchain
- Track all verification results and transaction hashes

## 📁 Files Added/Modified

### 1. New Hook Files

- **`hooks/useGeographicVerifier.ts`** - Direct interface to GeographicVerifier contract
- **`hooks/useTraceSmartContract.ts`** - Comprehensive trace execution system

### 2. New Component Files

- **`app/components/SmartContractPanel.tsx`** - Interactive UI for smart contract operations

### 3. Modified Files

- **`app/new-trace/page.tsx`** - Integrated SmartContractPanel component

## 🏗️ Architecture

### Smart Contract Functions Used

From `contracts/abis/GeographicVerifier.json`:

```solidity
// Key functions integrated:
- addZone(string name, int256 minLat, int256 maxLat, int256 minLon, int256 maxLon)
- verifyLocationZKP(uint256 zoneId, uint256[8] proof)
- getZone(uint256 zoneId) returns (GeographicZone)
- isLocationVerified(address user) returns (bool)
- zoneCount() returns (uint256)
```

### Integration Flow

```mermaid
graph TD
    A[User Opens New-Trace] --> B[Fill Form Data]
    B --> C[SmartContractPanel Loads]
    C --> D{Wallet Connected?}
    D -->|No| E[Show Connection Warning]
    D -->|Yes| F[Display Contract Info]
    F --> G[User Selects Verification Type]
    G --> H{Verification Type}
    H -->|Geographic| I[Execute Geographic ZKP]
    H -->|Quality| J[Execute Quality Verification]
    H -->|Species| K[Execute Species Verification]
    H -->|Complete| L[Execute All Verifications]
    I --> M[Generate ZKP Proof]
    M --> N[Call verifyLocationZKP()]
    N --> O[Update Form State]
    O --> P[Show Transaction Hash]
```

## 🔧 How It Works

### 1. Geographic Verification

```typescript
// Location coordinates are converted to fixed-point representation
const latBig = BigInt(Math.floor(latitude * 1e6));
const lonBig = BigInt(Math.floor(longitude * 1e6));

// Zone is determined based on coordinates
const zoneId = await findZoneForLocation(latitude, longitude);

// ZKP proof is generated
const proofData = await generateProof("GeographicProof", {
  latitude: Math.floor(latitude * 1e6),
  longitude: Math.floor(longitude * 1e6),
  zoneId,
  timestamp: Math.floor(Date.now() / 1000),
});

// Smart contract function is called
writeContract({
  address: GEOGRAPHIC_VERIFIER_ADDRESS,
  abi: GeographicVerifierABI.abi,
  functionName: "verifyLocationZKP",
  args: [BigInt(zoneId), proofData.proof.slice(0, 8)],
  account: userAddress,
  chain: currentChain,
});
```

### 2. Quality Verification

```typescript
// Quality parameters are processed
const qualityScore = Math.floor(score * 100); // Convert to integer
const zkpInputs = {
  qualityScore,
  threshold: 8000, // 80.00%
  parameters: Object.values(parameters).join(""),
  timestamp: Math.floor(Date.now() / 1000),
};

// ZKP proof is generated for quality verification
const proofData = await generateProof("QualityProof", zkpInputs);
```

### 3. Species Verification

```typescript
// Species data is processed for ZKP
const zkpInputs = {
  speciesCode: hashString(speciesName), // Convert to numeric
  confidence: Math.floor(confidence * 100),
  threshold: 8500, // 85.00%
  imageCount: imageHashes.length,
  timestamp: Math.floor(Date.now() / 1000),
};

// Generate proof for species verification
const proofData = await generateProof("SpeciesProof", zkpInputs);
```

## 🎮 User Interface

The SmartContractPanel provides:

### Tabs:

1. **Overview** - Contract info, connection status, execution results
2. **Geographic** - Execute location verification with ZKP
3. **Quality** - Execute quality verification
4. **Species** - Execute species verification
5. **Execute All** - Comprehensive trace registration

### Features:

- ✅ Real-time wallet connection status
- ✅ Contract address display with links
- ✅ Zone count and verification status
- ✅ Transaction hash tracking
- ✅ Execution progress indicators
- ✅ Success/failure status with detailed messages
- ✅ Clear execution history

## 🔐 Smart Contract Addresses

Default addresses (from deployment):

```typescript
const CONTRACT_ADDRESSES = {
  GEOGRAPHIC_VERIFIER: "0x8A791620dd6260079BF849Dc5567aDC3F2FdC318",
  HERB_REGISTRY: "0x9E545E3C0baAB3E08CdfD552C960A1050f373042",
  ML_ORACLE: "0xa82fF9aFd8f496c3d6ac40E2a0F282E47488CFc9",
};
```

These can be overridden with environment variables:

- `NEXT_PUBLIC_GEOGRAPHIC_VERIFIER_ADDRESS`
- `NEXT_PUBLIC_HERB_REGISTRY_ADDRESS`
- `NEXT_PUBLIC_ML_ORACLE_ADDRESS`

## ⚡ State Management

The integration updates the main form state:

```typescript
// Geographic verification success updates:
setFormData((prev) => ({
  ...prev,
  geoVerified: true,
  zoneId: result.data?.zoneId,
  coordinates: { latitude, longitude, accuracy },
}));

// Quality verification success updates:
setFormData((prev) => ({
  ...prev,
  qualityVerified: true,
  qualityScore: result.data?.qualityScore,
}));

// Species verification success updates:
setFormData((prev) => ({
  ...prev,
  speciesVerified: true,
  verifiedSpecies: result.data?.speciesName,
  speciesConfidence: result.data?.confidence,
}));
```

## 🚀 Usage

1. **Fill out the trace form** with product details
2. **Connect your Web3 wallet** (MetaMask, etc.)
3. **Navigate to the Smart Contract panel** at the bottom of the form
4. **Choose verification type**:
   - Individual verifications (Geographic, Quality, Species)
   - Complete trace registration (all verifications)
5. **Execute verification** - transactions are sent to the blockchain
6. **Monitor results** - success/failure status and transaction hashes are displayed
7. **View on blockchain** - click transaction links to view on Etherscan

## 🔧 Development

To test the integration:

1. **Start local blockchain**: `npx hardhat node`
2. **Deploy contracts**: `npm run deploy:local`
3. **Connect MetaMask** to localhost:8545
4. **Fund test accounts** with ETH
5. **Test verification flows** in the new-trace page

## 📚 Dependencies

The integration uses:

- **Wagmi** - React hooks for Ethereum
- **Viem** - TypeScript interface for Ethereum
- **Web3Modal** - Wallet connection
- **Framer Motion** - UI animations
- **Custom ZKP hooks** - Zero-knowledge proof generation

## 🎯 Benefits

✅ **Seamless Integration** - Smart contracts work directly within the trace creation flow
✅ **Zero-Knowledge Privacy** - Location verification without revealing exact coordinates  
✅ **Blockchain Verification** - All verifications are permanently recorded on-chain
✅ **Real-time Feedback** - Users see transaction status and results immediately
✅ **Multi-step Verification** - Geographic, quality, and species verification in one flow
✅ **Error Handling** - Comprehensive error messages and retry capabilities
✅ **Transaction Tracking** - Full transaction hash and block explorer integration

The smart contract integration transforms the new-trace component into a comprehensive blockchain-powered traceability system while maintaining an intuitive user experience.
