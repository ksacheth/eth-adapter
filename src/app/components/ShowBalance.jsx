"use client";
import { useAccount, useBalance } from "wagmi";

export function ShowBalance() {
    const { address } = useAccount();
    const { data: balance } = useBalance({ address });

    return <div>{balance?.formatted ?? "0"}</div>;
}