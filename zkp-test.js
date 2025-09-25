#!/usr/bin/env node

/**
 * ZKP Quick Test Script
 * Run: node zkp-test.js
 *
 * This script performs basic ZKP integration tests without requiring the full React app
 */

const fs = require("fs");
const path = require("path");

console.log("🧪 ZKP Integration Quick Test");
console.log("================================\n");

// Test 1: Check if snarkjs is available
console.log("1. Testing snarkjs availability...");
try {
  const snarkjs = require("snarkjs");
  console.log("✅ snarkjs is available");
} catch (error) {
  console.log("❌ snarkjs not found. Run: npm install snarkjs");
  process.exit(1);
}

// Test 2: Check circuit files
console.log("\n2. Checking circuit files...");
const circuitsDir = path.join(
  __dirname,
  "ayurvedic-chain-prototype",
  "build",
  "circuits"
);
const requiredCircuits = [
  "RoleProof",
  "GeographicProof",
  "SpeciesVerification",
];

let circuitFilesOk = true;
requiredCircuits.forEach((circuit) => {
  const wasmPath = path.join(
    circuitsDir,
    circuit,
    `${circuit}_js`,
    `${circuit}.wasm`
  );
  const zkeyPath = path.join(circuitsDir, circuit, `${circuit}_0000.zkey`);

  if (fs.existsSync(wasmPath) && fs.existsSync(zkeyPath)) {
    console.log(`✅ ${circuit} circuit files found`);
  } else {
    console.log(`❌ ${circuit} circuit files missing`);
    console.log(`   Expected: ${wasmPath}`);
    console.log(`   Expected: ${zkeyPath}`);
    circuitFilesOk = false;
  }
});

if (!circuitFilesOk) {
  console.log("\n⚠️  Some circuit files are missing. ZKP generation may fail.");
  console.log(
    "   Ensure circuits are compiled and placed in the correct directories."
  );
}

// Test 3: Check environment setup
console.log("\n3. Checking environment setup...");
const envPath = path.join(__dirname, ".env.local");
if (fs.existsSync(envPath)) {
  console.log("✅ .env.local file found");
} else {
  console.log("⚠️  .env.local file not found. Some features may not work.");
  console.log(
    "   Copy .env.example to .env.local and configure required variables."
  );
}

// Test 4: Test basic proof generation (if circuits available)
console.log("\n4. Testing basic proof generation...");

const testBasicProof = async () => {
  try {
    const snarkjs = require("snarkjs");

    // Try to load a circuit for testing
    const roleProofWasmPath = path.join(
      circuitsDir,
      "RoleProof",
      "RoleProof_js",
      "RoleProof.wasm"
    );
    const roleProofZkeyPath = path.join(
      circuitsDir,
      "RoleProof",
      "RoleProof_0000.zkey"
    );

    if (fs.existsSync(roleProofWasmPath) && fs.existsSync(roleProofZkeyPath)) {
      console.log("   Loading RoleProof circuit...");

      const wasm = fs.readFileSync(roleProofWasmPath);
      const zkey = fs.readFileSync(roleProofZkeyPath);

      console.log("   Generating test proof...");
      const startTime = Date.now();

      const inputs = {
        credentialScore: 85,
        minScore: 70,
      };

      const { proof, publicSignals } = await snarkjs.groth16.fullProve(
        inputs,
        new Uint8Array(wasm),
        new Uint8Array(zkey)
      );

      const duration = Date.now() - startTime;

      console.log(`✅ Proof generated successfully in ${duration}ms`);
      console.log(
        `   Proof elements: ${
          proof.pi_a.length + proof.pi_b.length + proof.pi_c.length
        }`
      );
      console.log(`   Public signals: ${publicSignals.length}`);

      return true;
    } else {
      console.log("⚠️  RoleProof circuit files not available for testing");
      console.log("   Skipping proof generation test");
      return false;
    }
  } catch (error) {
    console.log(`❌ Proof generation failed: ${error.message}`);
    return false;
  }
};

// Test 5: Check hook files
console.log("\n5. Checking hook files...");
const requiredHooks = [
  "useRoleProof.ts",
  "useSpeciesProof.ts",
  "useDistributorValidation.ts",
  "useLotOperations.ts",
  "useTraceabilityAI.ts",
  "snarkSetup.ts",
];

let hooksOk = true;
requiredHooks.forEach((hook) => {
  const hookPath = path.join(__dirname, "hooks", hook);
  if (fs.existsSync(hookPath)) {
    console.log(`✅ ${hook} found`);
  } else {
    console.log(`❌ ${hook} missing`);
    hooksOk = false;
  }
});

// Run async tests
(async () => {
  const proofTestResult = await testBasicProof();

  // Final summary
  console.log("\n================================");
  console.log("🎯 ZKP Integration Test Summary");
  console.log("================================");

  const results = {
    "snarkjs availability": true,
    "Circuit files": circuitFilesOk,
    "Environment setup": fs.existsSync(path.join(__dirname, ".env.local")),
    "Proof generation": proofTestResult,
    "Hook files": hooksOk,
  };

  let passedTests = 0;
  let totalTests = Object.keys(results).length;

  Object.entries(results).forEach(([test, passed]) => {
    const status = passed ? "✅ PASS" : "❌ FAIL";
    console.log(`${status} ${test}`);
    if (passed) passedTests++;
  });

  const successRate = Math.round((passedTests / totalTests) * 100);

  console.log(
    `\nOverall Status: ${passedTests}/${totalTests} tests passed (${successRate}%)`
  );

  if (successRate === 100) {
    console.log(
      "🎉 All systems ready! Your ZKP integration should work perfectly."
    );
    console.log("\nNext steps:");
    console.log("1. Run: npm run dev");
    console.log("2. Visit: http://localhost:3000/zkp-testing");
    console.log('3. Click "Run All ZKP Tests" for comprehensive testing');
  } else if (successRate >= 80) {
    console.log("⚠️  Most systems ready, but some issues detected.");
    console.log("   Review the failed tests above and fix any issues.");
  } else {
    console.log(
      "❌ Multiple issues detected. Please fix the failed tests before proceeding."
    );
  }

  console.log(
    "\n📖 For detailed testing instructions, see: ZKP_TESTING_GUIDE.md"
  );
})();
