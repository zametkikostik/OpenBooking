'use client';

import { QueryClient } from '@tanstack/react-query';
import { http, createConfig } from 'wagmi';
import { arbitrum, polygon } from 'wagmi/chains';
import { injected, metaMask } from 'wagmi/connectors';

export const queryClient = new QueryClient();

export const wagmiConfig = createConfig({
  chains: [polygon, arbitrum],
  connectors: [metaMask(), injected()],
  transports: {
    [polygon.id]: http(process.env.NEXT_PUBLIC_POLYGON_RPC_URL),
    [arbitrum.id]: http(process.env.NEXT_PUBLIC_ARBITRUM_RPC_URL)
  }
});
