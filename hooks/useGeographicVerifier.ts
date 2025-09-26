import { useState, useCallback } from "react";
import {
  useAccount,
  useWriteContract,
  useReadContract,
  useWaitForTransactionReceipt,
  useConfig,
} from "wagmi";
import GeographicVerifierABI from "../contracts/abis/GeographicVerifier.json";

// Contract address from deployment
const GEOGRAPHIC_VERIFIER_ADDRESS =
  (process.env.NEXT_PUBLIC_GEOGRAPHIC_VERIFIER_ADDRESS as `0x${string}`) ||
  ("0x8A791620dd6260079BF849Dc5567aDC3F2FdC318" as `0x${string}`);

export interface GeographicZone {
  name: string;
  minLat: bigint;
  maxLat: bigint;
  minLon: bigint;
  maxLon: bigint;
  active: boolean;
}

export interface VerificationResult {
  success: boolean;
  transactionHash?: string;
  blockNumber?: number;
  error?: string;
}

export const useGeographicVerifier = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { address, isConnected, chain } = useAccount();
  const config = useConfig();

  const {
    writeContract,
    data: txHash,
    isPending: isWritePending,
    error: writeError,
  } = useWriteContract();

  const { isLoading: isTxPending } = useWaitForTransactionReceipt({
    hash: txHash,
  });

  // Read functions
  const { data: zoneCount } = useReadContract({
    address: GEOGRAPHIC_VERIFIER_ADDRESS,
    abi: GeographicVerifierABI.abi,
    functionName: "zoneCount",
  });

  const { data: isLocationVerified, refetch: refetchLocationStatus } =
    useReadContract({
      address: GEOGRAPHIC_VERIFIER_ADDRESS,
      abi: GeographicVerifierABI.abi,
      functionName: "isLocationVerified",
      args: address ? [address] : undefined,
    });

  // Get zone information
  const getZone = useCallback(
    async (zoneId: number): Promise<GeographicZone | null> => {
      try {
        const zone = await readContract(config, {
          address: GEOGRAPHIC_VERIFIER_ADDRESS,
          abi: GeographicVerifierABI.abi,
          functionName: "getZone",
          args: [BigInt(zoneId)],
          authorizationList: undefined,
        });

        if (zone) {
          return {
            name: zone as string,
            minLat: zone as bigint,
            maxLat: zone as bigint,
            minLon: zone as bigint,
            maxLon: zone as bigint,
            active: zone as boolean,
          };
        }
        return null;
      } catch (err) {
        console.error("Error fetching zone:", err);
        return null;
      }
    },
    [config]
  );

  // Add new geographic zone (admin function)
  const addZone = useCallback(
    (
      name: string,
      minLat: number,
      maxLat: number,
      minLon: number,
      maxLon: number
    ): Promise<VerificationResult> => {
      if (!isConnected || !address || !chain) {
        return Promise.resolve({
          success: false,
          error: "Wallet not connected or chain not available",
        });
      }

      return new Promise<VerificationResult>((resolve, reject) => {
        try {
          setIsLoading(true);
          setError(null);

          // Convert coordinates to fixed-point representation (multiply by 1e6 for precision)
          const minLatBig = BigInt(Math.floor(minLat * 1e6));
          const maxLatBig = BigInt(Math.floor(maxLat * 1e6));
          const minLonBig = BigInt(Math.floor(minLon * 1e6));
          const maxLonBig = BigInt(Math.floor(maxLon * 1e6));

          writeContract(
            {
              address: GEOGRAPHIC_VERIFIER_ADDRESS,
              abi: GeographicVerifierABI.abi,
              functionName: "addZone",
              args: [name, minLatBig, maxLatBig, minLonBig, maxLonBig],
              chain: chain,
              account: address,
            },
            {
              onSuccess: (hash) => {
                resolve({ success: true, transactionHash: hash });
              },
              onError: (err) => {
                const errorMessage = err?.message || "Failed to add zone";
                setError(errorMessage);
                reject({ success: false, error: errorMessage });
              },
              onSettled: () => {
                setIsLoading(false);
              },
            }
          );
        } catch (err: any) {
          const errorMessage = err?.message || "Failed to add zone";
          setError(errorMessage);
          reject({ success: false, error: errorMessage });
          setIsLoading(false);
        }
      });
    },
    [isConnected, address, writeContract, chain]
  );

  // Verify location using ZKP
  const verifyLocationZKP = useCallback(
    async (zoneId: number, proof: string[]): Promise<VerificationResult> => {
      if (!isConnected || !address) {
        return { success: false, error: "Wallet not connected" };
      }

      try {
        setIsLoading(true);
        setError(null);

        // Convert proof array to uint256 format expected by the contract
        const formattedProof = proof.slice(0, 8).map((p) => BigInt(p));

        writeContract({
          address: GEOGRAPHIC_VERIFIER_ADDRESS,
          abi: GeographicVerifierABI.abi,
          functionName: "verifyLocationZKP",
          args: [BigInt(zoneId), formattedProof],
          account: address,
          chain: chain,
        });

        // Refetch location verification status
        await refetchLocationStatus();

        return { success: true, transactionHash: txHash };
      } catch (err: any) {
        const errorMessage = err?.message || "Failed to verify location";
        setError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setIsLoading(false);
      }
    },
    [isConnected, address, writeContract, txHash, refetchLocationStatus]
  );

  // Check if coordinates are within a zone
  const isLocationInZone = useCallback(
    async (
      latitude: number,
      longitude: number,
      zoneId: number
    ): Promise<boolean> => {
      try {
        const zone = await getZone(zoneId);
        if (!zone || !zone.active) return false;

        const latBig = BigInt(Math.floor(latitude * 1e6));
        const lonBig = BigInt(Math.floor(longitude * 1e6));

        return (
          latBig >= zone.minLat &&
          latBig <= zone.maxLat &&
          lonBig >= zone.minLon &&
          lonBig <= zone.maxLon
        );
      } catch (err) {
        console.error("Error checking location in zone:", err);
        return false;
      }
    },
    [getZone]
  );

  // Find appropriate zone for coordinates
  const findZoneForLocation = useCallback(
    async (latitude: number, longitude: number): Promise<number | null> => {
      try {
        const totalZones = Number(zoneCount || 0);

        for (let i = 1; i <= totalZones; i++) {
          const isInZone = await isLocationInZone(latitude, longitude, i);
          if (isInZone) {
            return i;
          }
        }

        return null;
      } catch (err) {
        console.error("Error finding zone for location:", err);
        return null;
      }
    },
    [zoneCount, isLocationInZone]
  );

  return {
    // State
    isLoading: isLoading || isWritePending || isTxPending,
    error,
    isConnected,

    // Contract data
    zoneCount: Number(zoneCount || 0),
    isLocationVerified: Boolean(isLocationVerified),

    // Contract functions
    addZone,
    verifyLocationZKP,
    getZone,
    isLocationInZone,
    findZoneForLocation,

    // Transaction data
    transactionHash: txHash,
  };
};

// Helper function for external use (fallback when wagmi hooks aren't available)
import { readContract } from "wagmi/actions";
import { config as wagmiConfig } from "@/config/wagmi";

export const readGeographicContract = {
  getZone: async (zoneId: number): Promise<GeographicZone | null> => {
    try {
      const zone = await readContract(wagmiConfig, {
        address: GEOGRAPHIC_VERIFIER_ADDRESS,
        abi: GeographicVerifierABI.abi,
        functionName: "getZone",
        args: [BigInt(zoneId)],
        authorizationList: undefined,
      });

      if (zone) {
        return {
          name: zone as string,
          minLat: zone as bigint,
          maxLat: zone as bigint,
          minLon: zone as bigint,
          maxLon: zone as bigint,
          active: zone as boolean,
        };
      }
      return null;
    } catch (err) {
      console.error("Error reading zone from contract:", err);
      return null;
    }
  },

  getZoneCount: async (): Promise<number> => {
    try {
      const count = await readContract(wagmiConfig, {
        address: GEOGRAPHIC_VERIFIER_ADDRESS,
        abi: GeographicVerifierABI.abi,
        functionName: "zoneCount",
        authorizationList: undefined,
      });
      return Number(count || 0);
    } catch (err) {
      console.error("Error reading zone count:", err);
      return 0;
    }
  },

  isLocationVerified: async (userAddress: string): Promise<boolean> => {
    try {
      const verified = await readContract(wagmiConfig, {
        address: GEOGRAPHIC_VERIFIER_ADDRESS,
        abi: GeographicVerifierABI.abi,
        functionName: "isLocationVerified",
        args: [userAddress as `0x${string}`],
        authorizationList: undefined,
      });
      return Boolean(verified);
    } catch (err) {
      console.error("Error checking location verification:", err);
      return false;
    }
  },
};
