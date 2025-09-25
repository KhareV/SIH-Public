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

// Step 2: Check for existing circuit files
console.log("\n2. Checking existing circuit files...");

const publicDir = path.join(__dirname, "public");
if (fs.existsSync(publicDir)) {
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
  } else {
    console.log("⚠️  No circuit files found in public directory");
  }
} else {
  console.log("⚠️  Public directory not found");
}

// Step 3: Create mock circuit files for testing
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

  if (!fs.existsSync(wasmPath)) {
    fs.writeFileSync(wasmPath, Buffer.from([0x00, 0x61, 0x73, 0x6d]));
    console.log(`✅ Created mock ${circuitName}.wasm`);
  }

  if (!fs.existsSync(zkeyPath)) {
    fs.writeFileSync(zkeyPath, Buffer.from([0x7a, 0x6b, 0x65, 0x79]));
    console.log(`✅ Created mock ${circuitName}_0000.zkey`);
  }
};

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

// Main async function
async function setupAndTest() {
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

  const requiredPackages = ["snarkjs", "viem"];
  const packageResults = await Promise.all(requiredPackages.map(checkPackage));
  const allPackagesAvailable = packageResults.every((result) => result);

  // Step 5: Create test configuration
  console.log("\n5. Creating test configuration...");

  const testConfig = {
    circuits: circuits.reduce((acc, circuit) => {
      acc[circuit] = {
        wasmPath: `/circuits/${circuit}_js/${circuit}.wasm`,
        zkeyPath: `/circuits/${circuit}_0000.zkey`,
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
    },
  };

  fs.writeFileSync(
    path.join(__dirname, "zkp-test-config.json"),
    JSON.stringify(testConfig, null, 2)
  );
  console.log("✅ Created zkp-test-config.json");

  // Final summary
  console.log("\n===============================");
  console.log("🎯 Setup Complete!");
  console.log("===============================");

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
    console.log("   1. Run: npm run dev");
    console.log("   2. Visit: http://localhost:3000/zkp-testing");
    console.log('   3. Click "Run All ZKP Tests"');
  } else {
    console.log("\n⚠️  Install missing packages first:");
    requiredPackages.forEach((pkg, i) => {
      if (!packageResults[i]) {
        console.log(`   npm install ${pkg}`);
      }
    });
  }

  console.log("\n📖 For detailed instructions, see: ZKP_TESTING_GUIDE.md");
}

// Run the setup
setupAndTest().catch(console.error);
