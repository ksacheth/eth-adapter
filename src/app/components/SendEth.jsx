"use client";

import { useRef } from "react";
import { parseEther } from "viem";
import { useSendTransaction } from "wagmi";

export function SendEth() {
  const to = useRef();
  const amount = useRef();
  const { data: hash, sendTransaction } = useSendTransaction();

  async function sendTx() {
    const to = to.current.value;
    const value = amount.current.value;
    sendTransaction({ to, value: parseEther(value) });
  }

  return (
    <div>
      <input ref={to} id="to" placeholder="Address..." required />
      <input ref={amount} id="value" placeholder="amount..." required />
      <button onClick={sendTx}>Send</button>
      {hash && <div>Transaction Hash: {hash}</div>}
    </div>
  );
}
