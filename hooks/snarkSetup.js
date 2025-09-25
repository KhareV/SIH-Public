import snarkjs from "snarkjs";
import { utils } from "ethers";

export type ZKProof = {
  proof: any,
  publicSignals: string[],
};

export const loadCircuit = async (circuitName: string) => {
  const wasmUrl = `/circuits/${circuitName}_js/${circuitName}.wasm`;
  const zkeyUrl = `/circuits/${circuitName}_0000.zkey`;

  try {
    const wasm = await fetch(wasmUrl).then((res) => {
      if (!res.ok)
        throw new Error(`Failed to load WASM file for ${circuitName}`);
      return res.arrayBuffer();
    });

    const zkey = await fetch(zkeyUrl).then((res) => {
      if (!res.ok)
        throw new Error(`Failed to load ZKEY file for ${circuitName}`);
      return res.arrayBuffer();
    });

    return { wasm, zkey };
  } catch (error) {
    console.error(`Error loading circuit files for ${circuitName}:`, error);
    throw error;
  }
};

export const generateProof = async (
  circuitName: string,
  inputs: any
): Promise<ZKProof> => {
  try {
    const { wasm, zkey } = await loadCircuit(circuitName);

    const { proof, publicSignals } = await snarkjs.groth16.fullProve(
      inputs,
      wasm,
      zkey
    );

    const solProof = [
      proof.pi_a[0],
      proof.pi_a[1],
      [proof.pi_b[0][1], proof.pi_b[0][0]],
      [proof.pi_b[1][1], proof.pi_b[1][0]],
      proof.pi_c[0],
      proof.pi_c[1],
    ].map((x) => utils.hexlify(utils.toUtf8Bytes(x)));

    return {
      proof: solProof,
      publicSignals: publicSignals.map((x) => x.toString()),
    };
  } catch (error) {
    console.error("Error generating proof:", error);
    throw error;
  }
};
