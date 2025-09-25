import { useState } from "react";
import { useContractWrite, useWaitForTransaction } from "wagmi";
import { generateProof } from "./snarkSetup";
import RoleVerifierABI from "../contracts/abis/RoleVerifier.json";

const ROLE_VERIFIER_ADDRESS = process.env.NEXT_PUBLIC_ROLE_VERIFIER_ADDRESS!;

export const useRoleProof = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const { write: verifyRole, data: txData } = useContractWrite({
    address: ROLE_VERIFIER_ADDRESS,
    abi: RoleVerifierABI,
    functionName: "verifyRoleZKP",
  });

  const { isLoading: isTxPending } = useWaitForTransaction({
    hash: txData?.hash,
  });

  const generateAndVerify = async (
    address: string,
    role: string,
    credentialScore: number,
    minScore: number = 70
  ) => {
    try {
      setIsLoading(true);
      setError(null);

      const inputs = {
        credentialScore,
        minScore,
        role: ethers.utils.id(role), // hash the role string
      };

      const { proof } = await generateProof("RoleProof", inputs);

      await verifyRole({
        args: [address, role, proof, minScore],
      });

      return true;
    } catch (err) {
      setError(err as Error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    generateAndVerify,
    isLoading: isLoading || isTxPending,
    error,
  };
};