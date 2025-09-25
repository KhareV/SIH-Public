import { useState } from "react";
import { useContractWrite, useWaitForTransaction } from "wagmi";
import { generateProof } from "./snarkSetup";
import SpeciesVerifierABI from "../contracts/abis/SpeciesVerifier.json";

const SPECIES_VERIFIER_ADDRESS = process.env.NEXT_PUBLIC_SPECIES_VERIFIER_ADDRESS!;

export const useSpeciesProof = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const { write: verifySpecies, data: txData } = useContractWrite({
    address: SPECIES_VERIFIER_ADDRESS,
    abi: SpeciesVerifierABI,
    functionName: "verifySpeciesZKP",
  });

  const { isLoading: isTxPending } = useWaitForTransaction({
    hash: txData?.hash,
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
        args: [tokenId, species, proof, minConfidence, humanVerified],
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