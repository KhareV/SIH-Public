import { useState } from "react";
import {
  useAccount,
  useContractWrite,
  useWaitForTransactionReceipt,
} from "wagmi";
import { generateProof } from "./snarkSetup";
import SpeciesVerifierABI from "../contracts/abis/SpeciesVerifier.json";

const SPECIES_VERIFIER_ADDRESS =
  process.env.NEXT_PUBLIC_SPECIES_VERIFIER_ADDRESS!;

export const useSpeciesProof = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const { address: account, chain } = useAccount();
  const { writeContract: verifySpecies, data: txData } = useContractWrite();

  const { isLoading: isTxPending } = useWaitForTransactionReceipt({
    hash: txData,
  });

  const generateAndVerify = async (
    tokenId: number,
    species: string,
    mlConfidence: number,
    humanVerified: boolean = false,
    minConfidence: number = 85
  ) => {
    try {
      setIsLoading(true);
      setError(null);

      const inputs = {
        mlConfidence,
        humanVerified: humanVerified ? 1 : 0,
        minConfidence,
      };

      const { proof } = await generateProof("SpeciesProof", inputs);

      await verifySpecies({
        address: SPECIES_VERIFIER_ADDRESS as `0x${string}`,
        abi: (SpeciesVerifierABI as { abi: any }).abi,
        functionName: "verifySpeciesZKP",
        args: [tokenId, species, proof, minConfidence, humanVerified],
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
