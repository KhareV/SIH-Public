import { useState } from "react";
import { useContractWrite, useWaitForTransaction } from "wagmi";
import { generateProof } from "./snarkSetup";
import GeographicVerifierABI from "../contracts/abis/GeographicVerifier.json";

const GEOGRAPHIC_VERIFIER_ADDRESS = process.env.NEXT_PUBLIC_GEOGRAPHIC_VERIFIER_ADDRESS!;

export const useGeographicProof = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const { write: verifyLocation, data: txData } = useContractWrite({
    address: GEOGRAPHIC_VERIFIER_ADDRESS,
    abi: GeographicVerifierABI,
    functionName: "verifyLocationZKP",
  });

  const { isLoading: isTxPending } = useWaitForTransaction({
    hash: txData?.hash,
  });

  const generateAndVerify = async (
    latitude: number,
    longitude: number,
    zoneId: number
  ) => {
    try {
      setIsLoading(true);
      setError(null);

      const inputs = {
        latitude: Math.floor(latitude * 1000000),
        longitude: Math.floor(longitude * 1000000),
        zoneId,
      };

      const { proof } = await generateProof("GeographicProof", inputs);

      await verifyLocation({
        args: [zoneId, proof],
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