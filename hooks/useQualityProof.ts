import { useState } from "react";
import {
  useAccount,
  useWriteContract,
  useWaitForTransactionReceipt,
} from "wagmi";
import { generateProof } from "./snarkSetup";
import QualityVerifierABI from "../contracts/abis/QualityVerifier.json";

const QUALITY_VERIFIER_ADDRESS =
  process.env.NEXT_PUBLIC_QUALITY_VERIFIER_ADDRESS!;

export const useQualityProof = () => {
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
    tokenId: number,
    qualityScore: number,
    threshold: number = 80
  ) => {
    const inputs = {
      qualityScore,
      threshold,
    };

    const { proof } = await generateProof("QualityProof", inputs);

    if (address && chain) {
      writeContract(
        {
          address: QUALITY_VERIFIER_ADDRESS as `0x${string}`,
          abi: (QualityVerifierABI as { abi: any }).abi,
          functionName: "verifyQualityZKP",
          args: [tokenId, proof, threshold],
          account: address,
          chain: chain,
        },
        {
          onSuccess: (hash) => setTxHash(hash),
        }
      );
      return true;
    }
    return false;
  };

  return {
    generateAndVerify,
    isLoading: isWritePending || isTxPending,
    error: writeError || txError,
  };
};
