"use client";

import { useCart } from "@/lib/cart-context";

export function CartButton() {
  const { count, setOpen } = useCart();
  return (
    <button
      onClick={() => setOpen(true)}
      className="relative flex items-center gap-2 border border-ink-600 px-3 py-1.5 text-xs font-bold uppercase tracking-widest hover:border-acid hover:text-acid"
    >
      Cart
      {count > 0 && (
        <span className="grid h-5 min-w-5 place-items-center bg-acid px-1 font-mono text-[11px] font-black text-ink-950">
          {count}
        </span>
      )}
    </button>
  );
}
