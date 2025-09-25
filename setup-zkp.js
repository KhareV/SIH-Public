#!/usr/bin/env node

/**
 * ZKP Setup and Test Script
 * This script helps set up circuit files and test ZKP integration
 *
 * Usage: node setup-zkp.js
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log("🔧 ZKP Setup and Testing Script");
console.log("===============================\n");

// Step 1: Create required directories
console.log("1. Setting up circuit directories...");

const circuitDirs = [
  "public/circuits/RoleProof_js",
  "public/circuits/SpeciesProof_js",
  "public/circuits/GeographicProof_js",
  "public/circuits/DistributorValidation_js",
  "public/circuits/LotSplit_js",
  "public/circuits/LotMerge_js",
  "public/circuits/ProcessingQuality_js",
];

circuitDirs.forEach((dir) => {
  const fullPath = path.join(__dirname, dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
    console.log(`✅ Created directory: ${dir}`);
  } else {
    console.log(`✅ Directory exists: ${dir}`);
  }
});

// Step 2: Check for existing circuit files and suggest organization
console.log("\n2. Checking existing circuit files...");

const publicDir = path.join(__dirname, "public");
const files = fs.readdirSync(publicDir);

const circuitFiles = files.filter(
  (file) =>
    file.endsWith(".wasm") || file.endsWith(".zkey") || file.endsWith(".json")
);

if (circuitFiles.length > 0) {
  console.log("\n📁 Found circuit files in public directory:");
  circuitFiles.forEach((file) => {
    console.log(`   ${file}`);
  });

  console.log("\n💡 Circuit File Organization Guide:");
  console.log("   Move your circuit files to the following structure:");
  console.log("   public/circuits/");
  console.log("   ├── RoleProof_js/RoleProof.wasm");
  console.log("   ├── RoleProof_0000.zkey");
  console.log("   ├── SpeciesProof_js/SpeciesProof.wasm");
  console.log("   ├── SpeciesProof_0000.zkey");
  console.log("   └── ... (repeat for other circuits)");
} else {
  console.log("⚠️  No circuit files found in public directory");
}

// Step 3: Create mock circuit files for testing (if none exist)
console.log("\n3. Creating mock circuit files for testing...");

const createMockCircuit = (circuitName) => {
  const jsDir = path.join(__dirname, "public", "circuits", `${circuitName}_js`);
  const wasmPath = path.join(jsDir, `${circuitName}.wasm`);
  const zkeyPath = path.join(
    __dirname,
    "public",
    "circuits",
    `${circuitName}_0000.zkey`
  );
  const vkeyPath = path.join(
    __dirname,
    "public",
    "circuits",
    `${circuitName}_verification_key.json`
  );

  // Create minimal mock files for testing
  if (!fs.existsSync(wasmPath)) {
    // Create a minimal WASM file (just for file existence check)
    fs.writeFileSync(wasmPath, Buffer.from([0x00, 0x61, 0x73, 0x6d])); // WASM magic number
    console.log(`✅ Created mock ${circuitName}.wasm`);
  }

  if (!fs.existsSync(zkeyPath)) {
    // Create a minimal zkey file
    fs.writeFileSync(zkeyPath, Buffer.from([0x7a, 0x6b, 0x65, 0x79])); // "zkey" magic
    console.log(`✅ Created mock ${circuitName}_0000.zkey`);
  }

  if (!fs.existsSync(vkeyPath)) {
    // Create a minimal verification key JSON
    const mockVKey = {
      protocol: "groth16",
      curve: "bn128",
      nPublic: 1,
      vk_alpha_1: ["0", "0", "0"],
      vk_beta_2: [
        ["0", "0"],
        ["0", "0"],
        ["0", "0"],
      ],
      vk_gamma_2: [
        ["0", "0"],
        ["0", "0"],
        ["0", "0"],
      ],
      vk_delta_2: [
        ["0", "0"],
        ["0", "0"],
        ["0", "0"],
      ],
      vk_alphabeta_12: [
        [
          ["0", "0"],
          ["0", "0"],
        ],
        [
          ["0", "0"],
          ["0", "0"],
        ],
      ],
      IC: [["0", "0", "0"]],
    };

    fs.writeFileSync(vkeyPath, JSON.stringify(mockVKey, null, 2));
    console.log(`✅ Created mock ${circuitName}_verification_key.json`);
  }
};

// Create mock circuits for testing
const circuits = [
  "RoleProof",
  "SpeciesProof",
  "GeographicProof",
  "DistributorValidation",
  "LotSplit",
  "LotMerge",
  "ProcessingQuality",
];
circuits.forEach(createMockCircuit);

// Step 4: Test package dependencies
console.log("\n4. Checking package dependencies...");

const checkPackage = async (packageName) => {
  try {
    await import(packageName);
    console.log(`✅ ${packageName} is available`);
    return true;
  } catch (error) {
    console.log(
      `❌ ${packageName} not found - run: npm install ${packageName}`
    );
    return false;
  }
};

// Main async function
(async () => {
  const requiredPackages = ["snarkjs", "viem"];
  const packageResults = await Promise.all(requiredPackages.map(checkPackage));
  const allPackagesAvailable = packageResults.every((result) => result);

  // Step 5: Create a test configuration file
  console.log("\n5. Creating test configuration...");

  const testConfig = {
    circuits: circuits.reduce((acc, circuit) => {
      acc[circuit] = {
        wasmPath: `/circuits/${circuit}_js/${circuit}.wasm`,
        zkeyPath: `/circuits/${circuit}_0000.zkey`,
        vkeyPath: `/circuits/${circuit}_verification_key.json`,
      };
      return acc;
    }, {}),
    testInputs: {
      RoleProof: { credentialScore: 85, minScore: 70 },
      SpeciesProof: { mlConfidence: 95, humanVerified: 1, minConfidence: 85 },
      GeographicProof: { latitude: 10850, longitude: 76271, allowedZone: 1001 },
      DistributorValidation: {
        batchQuality: 88,
        logisticsScore: 92,
        priceOptimal: 1,
      },
      LotSplit: {
        originalQuality: 85,
        splitRatio: [50, 30, 20],
        qualityPreserved: 1,
      },
      LotMerge: {
        lot1Quality: 85,
        lot2Quality: 88,
        lot1Quantity: 50,
        lot2Quantity: 30,
        compatibilityCheck: 1,
      },
      ProcessingQuality: {
        inputQuality: 85,
        processingType: 1,
        qualityRetention: 95,
        processVerified: 1,
      },
    },
  };

  fs.writeFileSync(
    path.join(__dirname, "zkp-test-config.json"),
    JSON.stringify(testConfig, null, 2)
  );
  console.log("✅ Created zkp-test-config.json");

  // Step 6: Final setup summary
  console.log("\n===============================");
  console.log("🎯 Setup Complete!");
  console.log("===============================");

  console.log("\n📁 Directory Structure Created:");
  circuitDirs.forEach((dir) => console.log(`   ${dir}/`));

  console.log("\n📦 Package Dependencies:");
  requiredPackages.forEach((pkg, i) => {
    const status = packageResults[i] ? "✅" : "❌";
    console.log(`   ${status} ${pkg}`);
  });

  console.log("\n🧪 Testing Options:");
  console.log(
    "   1. Web Dashboard: npm run dev → http://localhost:3000/zkp-testing"
  );
  console.log("   2. Quick Test: node zkp-test.js");
  console.log(
    "   3. Full Workflow: http://localhost:3000/enhanced-traceability"
  );

  if (allPackagesAvailable) {
    console.log("\n🎉 Ready to test ZKP integration!");
    console.log("\nNext Steps:");
    console.log("   1. Replace mock circuit files with your compiled circuits");
    console.log("   2. Run: npm run dev");
    console.log("   3. Visit: http://localhost:3000/zkp-testing");
    console.log('   4. Click "Run All ZKP Tests"');
  } else {
    console.log("\n⚠️  Install missing packages first:");
    requiredPackages.forEach((pkg, i) => {
      if (!packageResults[i]) {
        console.log(`   npm install ${pkg}`);
      }
    });
  }

  console.log("\n📖 For detailed instructions, see: ZKP_TESTING_GUIDE.md");
})();
