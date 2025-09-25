import { useState } from "react";
import {
  useAccount,
  useContractWrite,
  useWaitForTransactionReceipt,
} from "wagmi";
import { generateProof } from "./snarkSetup";
import QualityVerifierABI from "../contracts/abis/QualityVerifier.json";

const QUALITY_VERIFIER_ADDRESS =
  process.env.NEXT_PUBLIC_QUALITY_VERIFIER_ADDRESS!;

export const useQualityProof = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const { address: account, chain } = useAccount();
  const { writeContract: verifyQuality, data: txData } = useContractWrite();

  const { isLoading: isTxPending } = useWaitForTransactionReceipt({
    hash: txData,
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
        address: QUALITY_VERIFIER_ADDRESS as `0x${string}`,
        abi: (QualityVerifierABI as any).abi,
        functionName: "verifyQualityZKP",
        args: [tokenId, proof, threshold],
        account,
        chain,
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
