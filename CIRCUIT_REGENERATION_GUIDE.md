# ZKP Circuit Regeneration Guide

## Problem Identified

The WASM files in `public/circuits/` are corrupted (all files are only 4 bytes). This causes the WebAssembly compilation error:

```
CompileError: WebAssembly.compile(): expected 4 bytes, fell off end @+4
```

## Temporary Solution (Already Implemented)

The system now includes:

- **Development Mode**: Automatically detects corrupted WASM files and uses mock proofs
- **Error Handling**: Graceful fallback to mock proofs when circuits fail
- **Console Warnings**: Clear feedback when using mock proofs

## Complete Solution: Regenerate Circuit Files

### Prerequisites

1. **Install Circom**:

   ```bash
   npm install -g circom
   # or
   curl --proto '=https' --tlsv1.2 https://sh.rustup.rs -sSf | sh
   git clone https://github.com/iden3/circom.git
   cd circom
   cargo build --release
   cargo install --path circom
   ```

2. **Install SnarkJS**:
   ```bash
   npm install -g snarkjs
   ```

### Step 1: Create Circuit Files (.circom)

Create these circuit files in a `circuits/` directory:

#### RoleProof.circom

```circom
pragma circom 2.0.0;

template RoleProof() {
    signal input role;
    signal input experience;
    signal input confidence;
    signal input minConfidence;

    signal output verified;
    signal output outputRole;
    signal output outputConfidence;

    // Verify role is valid (1-5)
    component roleCheck = LessEqThan(3);
    roleCheck.in[0] <== role;
    roleCheck.in[1] <== 5;

    // Verify confidence meets minimum
    component confCheck = GreaterEqThan(8);
    confCheck.in[0] <== confidence;
    confCheck.in[1] <== minConfidence;

    // Both checks must pass
    verified <== roleCheck.out * confCheck.out;
    outputRole <== role;
    outputConfidence <== confidence;
}

component main = RoleProof();
```

#### GeographicProof.circom

```circom
pragma circom 2.0.0;

template GeographicProof() {
    signal input latitude;
    signal input longitude;
    signal input zoneId;
    signal input timestamp;

    signal output verified;
    signal output outputZoneId;

    // Simple zone verification (customize for your needs)
    component zoneCheck = LessEqThan(4);
    zoneCheck.in[0] <== zoneId;
    zoneCheck.in[1] <== 10; // Max 10 zones

    // Timestamp should be recent (within last hour = 3600 seconds)
    // This is a simplified check - in practice you'd want more sophisticated time verification

    verified <== zoneCheck.out;
    outputZoneId <== zoneId;
}

component main = GeographicProof();
```

#### SpeciesProof.circom

```circom
pragma circom 2.0.0;

template SpeciesProof() {
    signal input speciesId;
    signal input confidence;
    signal input humanVerified;
    signal input minConfidence;

    signal output verified;
    signal output outputSpecies;
    signal output outputConfidence;

    // Confidence must meet threshold
    component confCheck = GreaterEqThan(8);
    confCheck.in[0] <== confidence;
    confCheck.in[1] <== minConfidence;

    // Either high confidence OR human verified
    signal highConf <== confCheck.out;
    verified <== highConf + humanVerified - (highConf * humanVerified);

    outputSpecies <== speciesId;
    outputConfidence <== confidence;
}

component main = SpeciesProof();
```

#### ProcessingQuality.circom

```circom
pragma circom 2.0.0;

template ProcessingQuality() {
    signal input qualityScore;
    signal input threshold;
    signal input processingStep;

    signal output verified;
    signal output outputScore;

    // Quality score must meet threshold
    component qualityCheck = GreaterEqThan(8);
    qualityCheck.in[0] <== qualityScore;
    qualityCheck.in[1] <== threshold;

    verified <== qualityCheck.out;
    outputScore <== qualityScore;
}

component main = ProcessingQuality();
```

### Step 2: Compile Circuits

For each circuit, run:

```bash
# Create output directory
mkdir -p public/circuits

# Compile each circuit
circom circuits/RoleProof.circom --r1cs --wasm --sym -o public/circuits/
circom circuits/GeographicProof.circom --r1cs --wasm --sym -o public/circuits/
circom circuits/SpeciesProof.circom --r1cs --wasm --sym -o public/circuits/
circom circuits/ProcessingQuality.circom --r1cs --wasm --sym -o public/circuits/
```

### Step 3: Generate Trusted Setup

```bash
# For each circuit, generate the trusted setup
cd public/circuits

# RoleProof
snarkjs powersoftau new bn128 12 pot12_0000.ptau -v
snarkjs powersoftau contribute pot12_0000.ptau pot12_0001.ptau --name="First contribution" -v
snarkjs powersoftau prepare phase2 pot12_0001.ptau pot12_final.ptau -v

snarkjs groth16 setup RoleProof.r1cs pot12_final.ptau RoleProof_0000.zkey
snarkjs zkey contribute RoleProof_0000.zkey RoleProof_0001.zkey --name="1st Contributor Name" -v
snarkjs zkey export verificationkey RoleProof_0001.zkey verification_key.json

# Repeat for other circuits (GeographicProof, SpeciesProof, ProcessingQuality)
# Or create a batch script:
```

### Step 4: Batch Generation Script

Create `generate_circuits.sh`:

```bash
#!/bin/bash

CIRCUITS=("RoleProof" "GeographicProof" "SpeciesProof" "ProcessingQuality")

# Generate powers of tau once
echo "Generating powers of tau..."
snarkjs powersoftau new bn128 14 pot14_0000.ptau -v
snarkjs powersoftau contribute pot14_0000.ptau pot14_0001.ptau --name="First contribution" -v
snarkjs powersoftau prepare phase2 pot14_0001.ptau pot14_final.ptau -v

for circuit in "${CIRCUITS[@]}"; do
    echo "Processing $circuit..."

    # Setup
    snarkjs groth16 setup ${circuit}.r1cs pot14_final.ptau ${circuit}_0000.zkey

    # Contribute (skip for development)
    # snarkjs zkey contribute ${circuit}_0000.zkey ${circuit}_0001.zkey --name="Contributor" -v

    echo "✅ $circuit setup complete"
done

echo "🎉 All circuits generated successfully!"
```

### Step 5: Verify Installation

After regeneration, verify the files:

```bash
# Check file sizes (should be much larger than 4 bytes)
ls -la public/circuits/*/*.wasm
ls -la public/circuits/*.zkey

# Test a circuit
node -e "
const fs = require('fs');
const wasmFile = 'public/circuits/RoleProof_js/RoleProof.wasm';
const stats = fs.statSync(wasmFile);
console.log(\`RoleProof WASM size: \${stats.size} bytes\`);
if (stats.size < 100) {
    console.error('❌ WASM file still corrupted!');
} else {
    console.log('✅ WASM file looks good');
}
"
```

## Alternative: Use Pre-built Circuits

If you have difficulty generating circuits, you can:

1. **Use mock mode**: The system already defaults to development mode with mock proofs
2. **Download example circuits**: From circom examples repository
3. **Use simplified circuits**: Create minimal circuits just for testing

## Current Status

- ✅ System uses mock proofs when WASM files are corrupted
- ✅ Development mode automatically detects and handles the issue
- ✅ Clear console warnings indicate when mock proofs are used
- ⚠️ For production: Need to regenerate proper circuit files

## Quick Test

To test the current system:

1. Visit `http://localhost:3000/new-trace`
2. Try the ZKP verification features
3. Check browser console - you should see warnings about mock proofs
4. The system will work normally but with simulated verification

## Production Considerations

For production deployment:

1. Set `DEVELOPMENT_MODE = false` in `snarkSetup.ts`
2. Ensure all circuit files are properly generated
3. Test proof generation thoroughly
4. Consider security implications of your circuit designs
