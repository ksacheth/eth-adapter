"use client";
import { useEffect, useState } from "react";
import { http, createConfig, useConnect } from "wagmi";
import { mainnet } from "wagmi/chains";
import { injected } from "wagmi/connectors";

export const config = createConfig({
  chains: [mainnet],
  connectors: [injected()],
  transports: {
    [mainnet.id]: http(),
  },
});

function WalletConnetor() {
  const { connectors, connect } = useConnect();
  const [isMounted, setIsMounted] = useState(false);

  // Render only after mount to avoid SSR/CSR connector name mismatches.
  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  return connectors.map((connector) => (
    <button className="cursor-pointer" key={connector.uid} onClick={() => connect({ connector })}>
      {connector.name}
    </button>
  ));
}

export function Connectors() {
  return (
    <div>
      <WalletConnetor />
    </div>
  );
}
