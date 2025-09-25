"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WagmiProvider } from "wagmi";
import { config } from "@/config/wagmi";
import { ZKPProvider } from "@/providers/ZKPProvider";

const queryClient = new QueryClient();

export default function ClientProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <QueryClientProvider client={queryClient}>
      <WagmiProvider config={config}>
        <ZKPProvider>{children}</ZKPProvider>
      </WagmiProvider>
    </QueryClientProvider>
  );
}
