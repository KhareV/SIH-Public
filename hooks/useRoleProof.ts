import { useState } from "react";
import {
  useAccount,
  useWriteContract,
  useWaitForTransactionReceipt,
} from "wagmi";
import { generateProof } from "./snarkSetup";
import RoleVerifierABI from "../contracts/abis/RoleVerifier.json";

const ROLE_VERIFIER_ADDRESS = process.env.NEXT_PUBLIC_ROLE_VERIFIER_ADDRESS!;

// Role mapping for ZKP verification
export const ROLE_MAPPING = {
  farmer: 1,
  processor: 2,
  distributor: 3,
  retailer: 4,
  consumer: 5,
  verifier: 6,
  admin: 7,
  inspector: 8,
} as const;

export const useRoleProof = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [txHash, setTxHash] = useState<`0x${string}` | undefined>();

  const { address, chain } = useAccount();

  const {
    writeContract,
    isPending: isWritePending,
    error: writeError,
  } = useWriteContract();

  const { isLoading: isTxPending, error: txError } =
    useWaitForTransactionReceipt({
      hash: txHash,
    });

  const generateAndVerify = async (
    userRole: keyof typeof ROLE_MAPPING,
    experience: number,
    hasLicense: boolean = false,
    organizationVerified: boolean = false
  ) => {
    try {
      setIsLoading(true);
      setError(null);

      // Prepare inputs for ZK proof
      const inputs = {
        role: ROLE_MAPPING[userRole],
        experience: Math.min(experience, 50), // Cap at 50 years
        hasLicense: hasLicense ? 1 : 0,
        organizationVerified: organizationVerified ? 1 : 0,
        minExperience: userRole === "admin" || userRole === "inspector" ? 5 : 2, // Minimum experience requirements
      };

      // Generate ZK proof
      const { proof, publicSignals } = await generateProof("RoleProof", inputs);

      if (!address) {
        throw new Error("Wallet not connected");
      }

      // Submit proof to blockchain
      writeContract(
        {
          address: ROLE_VERIFIER_ADDRESS as `0x${string}`,
          abi: RoleVerifierABI.abi,
          functionName: "verifyRoleZKP",
          args: [address, ROLE_MAPPING[userRole], proof, publicSignals],
          account: address,
          chain,
        },
        {
          onSuccess: (hash) => setTxHash(hash),
          onError: (error) => setError(error),
        }
      );

      return { success: true, proof, publicSignals };
    } catch (err) {
      const error = err as Error;
      setError(error);
      console.error("Role verification failed:", error);
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  const verifyRoleOffchain = async (
    userRole: keyof typeof ROLE_MAPPING,
    experience: number,
    hasLicense: boolean = false,
    organizationVerified: boolean = false
  ): Promise<{ verified: boolean; confidence: number; proof?: any }> => {
    try {
      setIsLoading(true);
      setError(null);

      const inputs = {
        role: ROLE_MAPPING[userRole],
        experience: Math.min(experience, 50),
        hasLicense: hasLicense ? 1 : 0,
        organizationVerified: organizationVerified ? 1 : 0,
        minExperience: userRole === "admin" || userRole === "inspector" ? 5 : 2,
      };

      const { proof } = await generateProof("RoleProof", inputs);

      // Calculate confidence based on inputs
      let confidence = 60; // Base confidence

      if (experience >= 5) confidence += 20;
      if (hasLicense) confidence += 15;
      if (organizationVerified) confidence += 15;
      if (experience >= 10) confidence += 10;

      confidence = Math.min(confidence, 99);

      const verified = confidence >= 75; // Threshold for role verification

      return { verified, confidence, proof };
    } catch (err) {
      const error = err as Error;
      setError(error);
      return { verified: false, confidence: 0 };
    } finally {
      setIsLoading(false);
    }
  };

  return {
    generateAndVerify,
    verifyRoleOffchain,
    isLoading: isLoading || isWritePending || isTxPending,
    error: error || writeError || txError,
    txHash,
  };
};
