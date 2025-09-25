"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useAccount } from "wagmi";

interface ZKPContextType {
  isInitialized: boolean;
  hasRequiredCircuits: boolean;
  circuitLoadError: Error | null;
}

const ZKPContext = createContext<ZKPContextType>({
  isInitialized: false,
  hasRequiredCircuits: false,
  circuitLoadError: null,
});

export const useZKP = () => useContext(ZKPContext);

export const ZKPProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [hasRequiredCircuits, setHasRequiredCircuits] = useState(false);
  const [circuitLoadError, setCircuitLoadError] = useState<Error | null>(null);
  const { address } = useAccount();

  useEffect(() => {
    const initializeZKP = async () => {
      try {
        // Check if required circuit files exist - using correct /build/circuits/ path
        const requiredCircuits = [
          "GeographicProof",
          "QualityProof", // Using QualityProof (available in build/circuits)
          "RoleProof",
          "SpeciesVerification", // Using SpeciesVerification (available in build/circuits)
        ];

        for (const circuit of requiredCircuits) {
          const wasmResponse = await fetch(
            `/build/circuits/${circuit}/${circuit}_js/${circuit}.wasm`
          );
          const zkeyResponse = await fetch(
            `/build/circuits/${circuit}/${circuit}_0000.zkey`
          );

          if (!wasmResponse.ok || !zkeyResponse.ok) {
            throw new Error(`Failed to load ${circuit} circuit files`);
          }
        }

        setHasRequiredCircuits(true);
        setIsInitialized(true);
      } catch (error) {
        console.error("ZKP initialization failed:", error);
        setCircuitLoadError(error as Error);
      }
    };

    if (address && !isInitialized) {
      initializeZKP();
    }
  }, [address, isInitialized]);

  return (
    <ZKPContext.Provider
      value={{ isInitialized, hasRequiredCircuits, circuitLoadError }}
    >
      {children}
    </ZKPContext.Provider>
  );
};
