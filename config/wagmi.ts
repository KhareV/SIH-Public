import { createConfig } from "wagmi";
import { hardhat, sepolia } from "viem/chains";
import { createPublicClient, http } from "viem";

export const config = createConfig({
  chains: [hardhat, sepolia],
  client: createPublicClient({
    chain: sepolia,
    transport: http(),
  }),
});
