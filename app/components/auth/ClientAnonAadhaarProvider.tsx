"use client";

import { ReactNode, useEffect, useState } from "react";
import AnonAadhaarErrorBoundary from "./AnonAadhaarErrorBoundary";

interface ClientAnonAadhaarProviderProps {
  children: ReactNode;
}

export default function ClientAnonAadhaarProvider({
  children,
}: ClientAnonAadhaarProviderProps) {
  const [AnonAadhaarProvider, setAnonAadhaarProvider] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Dynamically import AnonAadhaarProvider only on client side
    const loadProvider = async () => {
      try {
        const { AnonAadhaarProvider: Provider } = await import(
          "@anon-aadhaar/react"
        );
        setAnonAadhaarProvider(() => Provider);
      } catch (error) {
        console.error("Failed to load AnonAadhaarProvider:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadProvider();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg">
            Loading authentication services...
          </p>
        </div>
      </div>
    );
  }

  if (!AnonAadhaarProvider) {
    // Fallback if provider fails to load
    return <>{children}</>;
  }

  return (
    <AnonAadhaarErrorBoundary>
      <AnonAadhaarProvider
        _useTestAadhaar={true}
        // Use server artifacts to avoid dynamic require issues
        // _artifactslinks={{
        //   zkey_url: "/circuit_final.zkey",
        //   vkey_url: "/vkey.json",
        //   wasm_url: "/aadhaar-verifier.wasm",
        // }}
      >
        {children}
      </AnonAadhaarProvider>
    </AnonAadhaarErrorBoundary>
  );
}
