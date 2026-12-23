"use client";

import Link from "next/link";
import { useCart } from "./cart-provider";

export function CartButton() {
  const { count, ready } = useCart();
  const n = ready ? count : 0;
  return (
    <Link href="/carrito" aria-label={`Carrito, ${n} productos`} className="flex min-h-11 items-center gap-2 px-2 font-semibold">
      <svg aria-hidden viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={2}>
        <path d="M6 6h15l-1.5 9h-12L6 6Zm0 0L5 3H2m6 18a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm10 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />
      </svg>
      {n > 0 && <span className="grid h-6 min-w-6 place-items-center rounded-full bg-signal px-1.5 text-sm text-ink">{n}</span>}
    </Link>
  );
}
