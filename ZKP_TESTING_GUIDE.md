# 🧪 ZKP Testing Guide - Enhanced Herb Traceability System

This guide provides comprehensive instructions for testing all Zero-Knowledge Proof (ZKP) integrations in your Enhanced Herb Traceability System.

## 🚀 Quick Start

### 1. Prerequisites Check

```bash
# Ensure you have the required dependencies
npm list snarkjs
npm list viem
npm list wagmi

# Install if missing
npm install snarkjs viem @wagmi/core
```

### 2. Environment Setup

```bash
# Copy environment template if not exists
cp .env.example .env.local

# Required environment variables for ZKP testing
NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID=your_project_id
NEXT_PUBLIC_ALCHEMY_KEY=your_alchemy_key

# Optional for full testing
PINATA_API_KEY=your_pinata_key
GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_key
```

### 3. Development Server

```bash
# Start the development server
npm run dev

# Navigate to ZKP Testing Dashboard
# http://localhost:3000/zkp-testing
```

## 🧪 Testing Methods

### Method 1: Interactive Dashboard (Recommended)

1. **Open ZKP Testing Dashboard**

   ```
   http://localhost:3000/zkp-testing
   ```

2. **Run All Tests**

   - Click "Run All ZKP Tests" button
   - Monitor real-time progress
   - View comprehensive results

3. **Run Individual Test Suites**
   - Navigate to "Individual Tests" tab
   - Test specific ZKP types individually:
     - Role Proof ZKPs
     - Species Proof ZKPs
     - Geographic Proof ZKPs
     - Distributor Validation ZKPs
     - Lot Operations ZKPs

### Method 2: Browser Console Testing

Open browser console and run individual tests:

```javascript
// Test Role Proof ZKP
const testRoleProof = async () => {
  const { generateProof } = await import("./hooks/snarkSetup");

  try {
    const result = await generateProof("RoleProof", {
      credentialScore: 85,
      minScore: 70,
    });
    console.log("✅ Role Proof test passed:", result);
  } catch (error) {
    console.error("❌ Role Proof test failed:", error);
  }
};

// Test Species Proof ZKP
const testSpeciesProof = async () => {
  const { generateProof } = await import("./hooks/snarkSetup");

  try {
    const result = await generateProof("SpeciesProof", {
      mlConfidence: 95,
      humanVerified: 1,
      minConfidence: 85,
    });
    console.log("✅ Species Proof test passed:", result);
  } catch (error) {
    console.error("❌ Species Proof test failed:", error);
  }
};

// Run tests
testRoleProof();
testSpeciesProof();
```

### Method 3: Workflow Integration Testing

Test ZKPs within the complete workflow:

1. **Navigate to Enhanced Traceability Demo**

   ```
   http://localhost:3000/enhanced-traceability
   ```

2. **Test Each Workflow Step**

   - Step 1: Authenticate Role with ZKP ✅
   - Step 3: Verify Batch Quality with ZKP ✅
   - Step 5: Split/Merge Lots with ZKP ✅
   - Step 6: Validate & Optimize with ZKP ✅

3. **Monitor ZKP Execution**
   - Open browser DevTools
   - Watch console for ZKP generation logs
   - Verify proof generation and verification

## 🔍 What Each Test Verifies

### 1. Role Proof ZKPs

```javascript
// Tests stakeholder authentication without revealing credentials
Inputs: { credentialScore: 85, minScore: 70 }
Proves: User has sufficient credentials for role
Privacy: Credential score remains private
```

**Test Cases:**

- ✅ Farmer authentication (score: 85, min: 70)
- ✅ Processor authentication (score: 90, min: 80)
- ✅ Verifier authentication (score: 95, min: 85)
- ✅ Distributor authentication (score: 88, min: 75)

### 2. Species Proof ZKPs

```javascript
// Tests ML confidence verification without exposing raw data
Inputs: { mlConfidence: 95, humanVerified: 1, minConfidence: 85 }
Proves: Species identification meets confidence threshold
Privacy: Actual ML confidence score remains private
```

**Test Cases:**

- ✅ High confidence verification (95% confidence)
- ✅ Medium confidence verification (88% confidence)
- ✅ Human-verified species check (92% + human verified)

### 3. Geographic Proof ZKPs

```javascript
// Tests location verification without revealing exact coordinates
Inputs: { latitude: 10850, longitude: 76271, allowedZone: 1001 }
Proves: Farm location is within authorized geographic zone
Privacy: Exact GPS coordinates remain private
```

**Test Cases:**

- ✅ Kerala zone verification (10.85°N, 76.271°E)
- ✅ Karnataka zone verification (13.087°N, 77.575°E)

### 4. Distributor Validation ZKPs

```javascript
// Tests distribution approval without exposing business metrics
Inputs: { batchQuality: 88, logisticsScore: 92, priceOptimal: 1 }
Proves: Batch meets distribution criteria
Privacy: Quality scores and logistics data remain private
```

**Test Cases:**

- ✅ High-quality batch distribution
- ✅ Standard quality batch distribution

### 5. Lot Operations ZKPs

```javascript
// Tests lot split/merge operations with quality preservation
Split: { originalQuality: 85, splitRatio: [50,30,20], qualityPreserved: 1 }
Merge: { lot1Quality: 85, lot2Quality: 88, compatibilityCheck: 1 }
Proves: Operations maintain quality integrity
Privacy: Exact quality scores remain private
```

**Test Cases:**

- ✅ Lot split operation (1→3 split)
- ✅ Lot merge operation (2→1 merge)
- ✅ Processing quality verification

## 🎯 Expected Test Results

### ✅ Successful Test Output

```
🎉 All ZKP tests completed!
Total Suites: 5
Successful Suites: 5
Total Tests: 15
Success Rate: 100%
Overall Status: SUCCESS
```

### 📊 Individual Test Results

Each test should show:

- ✅ **Circuit Loading**: .wasm and .zkey files loaded successfully
- ✅ **Proof Generation**: ZK-SNARK proof generated with snarkjs
- ✅ **Public Signals**: Correct number of public signals produced
- ✅ **Execution Time**: Reasonable proof generation time (<5 seconds)

## 🐛 Troubleshooting Common Issues

### Issue 1: Circuit Files Not Found

```
Error: Failed to load WASM file for RoleProof
```

**Solution:**

- Check circuit files in `/public/circuits/` directory
- Ensure .wasm and .zkey files exist for all circuits
- Verify file paths match circuit names

### Issue 2: snarkjs Import Error

```
Error: Cannot resolve module 'snarkjs'
```

**Solution:**

```bash
npm install snarkjs
# or
yarn add snarkjs
```

### Issue 3: Memory Issues During Proof Generation

```
Error: Memory allocation failed
```

**Solution:**

- Close other browser tabs
- Increase Node.js memory limit if testing in Node:

```bash
node --max-old-space-size=4096 your-script.js
```

### Issue 4: Circuit Compilation Issues

```
Error: Invalid constraint in circuit
```

**Solution:**

- Verify circuit files are properly compiled
- Regenerate .zkey files if needed
- Check Circom circuit syntax

## 🔧 Manual Testing Commands

### Test Individual Circuits

```bash
# Test from Node.js environment
node -e "
const { generateProof } = require('./hooks/snarkSetup');
generateProof('RoleProof', { credentialScore: 85, minScore: 70 })
  .then(result => console.log('Success:', result))
  .catch(error => console.error('Error:', error));
"
```

### Test All Hooks

```javascript
// In browser console or Node.js
import { useRoleProof } from "./hooks/useRoleProof";
import { useSpeciesProof } from "./hooks/useSpeciesProof";
import { useDistributorValidation } from "./hooks/useDistributorValidation";
import { useLotOperations } from "./hooks/useLotOperations";

// Test each hook's ZKP generation functions
// (Requires React context for wagmi hooks)
```

## 📈 Performance Benchmarks

### Expected Performance Metrics

- **Circuit Loading**: <1 second per circuit
- **Proof Generation**: 1-5 seconds per proof
- **Verification**: <100ms per proof
- **Memory Usage**: <512MB during proof generation

### Optimization Tips

1. **Preload Circuits**: Load frequently used circuits on app startup
2. **Web Workers**: Generate proofs in background workers
3. **Caching**: Cache generated proofs for repeated operations
4. **Batching**: Batch multiple proof generations when possible

## 🎉 Success Criteria

Your ZKP integration is working correctly if:

✅ **All 5 ZKP Circuit Types** generate proofs successfully  
✅ **15+ Individual Tests** pass with 100% success rate  
✅ **Proof Generation Time** averages <5 seconds per proof  
✅ **No Memory Leaks** during extended testing  
✅ **Integration with Hooks** works without errors  
✅ **Privacy Preservation** verified - no sensitive data leaked  
✅ **Blockchain Compatibility** - proofs formatted for Solidity verifiers

## 📞 Support

If you encounter issues:

1. **Check Browser Console** for detailed error messages
2. **Review Circuit Files** in `/public/circuits/` directory
3. **Verify Dependencies** are properly installed
4. **Test Individual Components** before full workflow testing
5. **Monitor Memory Usage** during proof generation

---

**🛡️ Your ZKP integration provides enterprise-grade privacy protection while maintaining complete traceability!**
