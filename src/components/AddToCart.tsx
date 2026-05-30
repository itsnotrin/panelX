"use client";

import { useState } from "react";
import { useCart, type CartItem } from "@/lib/cart-context";

type Props = {
  product: Omit<CartItem, "qty">;
  stock: number;
  withQty?: boolean;
  className?: string;
};

export function AddToCart({ product, stock, withQty = false, className = "" }: Props) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const soldOut = stock <= 0;

  if (soldOut) {
    return (
      <button disabled className="btn btn-ghost w-full">
        Sold out
      </button>
    );
  }

  return (
    <div className={`flex gap-2 ${className}`}>
      {withQty && (
        <div className="flex items-center border border-ink-600">
          <button
            type="button"
            className="px-3 py-2 text-zinc-400 hover:text-acid"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
          >
            −
          </button>
          <span className="w-10 text-center text-sm">{qty}</span>
          <button
            type="button"
            className="px-3 py-2 text-zinc-400 hover:text-acid"
            onClick={() => setQty((q) => Math.min(stock, q + 1))}
          >
            +
          </button>
        </div>
      )}
      <button
        type="button"
        className="btn btn-acid flex-1"
        onClick={() => add(product, qty)}
      >
        Add to cart
      </button>
    </div>
  );
}
