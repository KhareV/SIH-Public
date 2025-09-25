import { useState } from "react";
import {
  useWriteContract,
  useWaitForTransactionReceipt,
  useAccount,
} from "wagmi";
import { generateProof } from "./snarkSetup";
import GeographicVerifierABI from "../contracts/abis/GeographicVerifier.json";

const GEOGRAPHIC_VERIFIER_ADDRESS = process.env
  .NEXT_PUBLIC_GEOGRAPHIC_VERIFIER_ADDRESS! as `0x${string}`;

export const useGeographicProof = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const { address, chain } = useAccount();

  const {
    writeContract: verifyLocation,
    data: hash,
    error: contractError,
  } = useWriteContract();

  const { isLoading: isTxPending } = useWaitForTransactionReceipt({
    hash,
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

      if (!address) {
        throw new Error("Wallet not connected");
      }

      verifyLocation({
        address: GEOGRAPHIC_VERIFIER_ADDRESS,
        abi: GeographicVerifierABI.abi,
        functionName: "verifyLocationZKP",
        args: [zoneId, proof],
        account: address,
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
    error: error || contractError,
  };
};
