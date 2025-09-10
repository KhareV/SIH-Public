// NullifierSeed.js
const crypto = require("crypto"); // CommonJS version (no warnings)

const nullifierSeed = BigInt(
  parseInt(crypto.randomBytes(16).toString("hex"), 16)
).toString();

console.log("Generated nullifierSeed:", nullifierSeed);
