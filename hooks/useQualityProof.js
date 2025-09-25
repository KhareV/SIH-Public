import { useState } from "react";
import { useContractWrite, useWaitForTransaction } from "wagmi";
import { generateProof } from "./snarkSetup";
import QualityVerifierABI from "../contracts/abis/QualityVerifier.json";

const QUALITY_VERIFIER_ADDRESS = process.env.NEXT_PUBLIC_QUALITY_VERIFIER_ADDRESS!;

export const useQualityProof = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const { write: verifyQuality, data: txData } = useContractWrite({
    address: QUALITY_VERIFIER_ADDRESS,
    abi: QualityVerifierABI,
    functionName: "verifyQualityZKP",
  });

  const { isLoading: isTxPending } = useWaitForTransaction({
    hash: txData?.hash,
  });

  const generateAndVerify = async (
    tokenId: number,
    qualityScore: number,
    threshold: number = 80
  ) => {
    try {
      setIsLoading(true);
      setError(null);

      const inputs = {
        qualityScore,
        threshold,
      };

      const { proof } = await generateProof("QualityProof", inputs);

      await verifyQuality({
        args: [tokenId, proof, threshold],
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