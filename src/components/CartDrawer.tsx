"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { formatMoney } from "@/lib/money";
import { ProductImage } from "./ProductImage";

export function CartDrawer() {
  const { items, subtotalCents, setQty, remove, open, setOpen, count } = useCart();

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/70 backdrop-blur-sm transition-opacity ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-ink-700 bg-ink-900 transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between border-b border-ink-700 px-5 py-4">
          <h2 className="font-mono text-sm font-black uppercase tracking-[0.2em] text-acid">
            Cart [{count}]
          </h2>
          <button
            onClick={() => setOpen(false)}
            className="text-zinc-500 hover:text-zinc-100"
            aria-label="Close cart"
          >
            ✕
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <p className="mt-10 text-center text-sm text-zinc-500">
              Nothing in here yet.
            </p>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li key={item.productId} className="flex gap-3 border-b border-ink-800 pb-4">
                  <ProductImage
                    src={item.imageUrl}
                    name={item.name}
                    className="h-16 w-16 shrink-0 border border-ink-700"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-zinc-100">
                      {item.name}
                    </p>
                    <p className="text-xs text-zinc-500">
                      {formatMoney(item.priceCents)}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex items-center border border-ink-600">
                        <button
                          className="px-2 text-zinc-400 hover:text-acid"
                          onClick={() => setQty(item.productId, item.qty - 1)}
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-sm">{item.qty}</span>
                        <button
                          className="px-2 text-zinc-400 hover:text-acid"
                          onClick={() => setQty(item.productId, item.qty + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button
                        className="text-[10px] uppercase tracking-widest text-zinc-600 hover:text-flux"
                        onClick={() => remove(item.productId)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="text-right text-sm font-bold text-zinc-200">
                    {formatMoney(item.priceCents * item.qty)}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <footer className="border-t border-ink-700 px-5 py-4">
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="uppercase tracking-widest text-zinc-500">Subtotal</span>
              <span className="font-mono text-lg font-black text-acid">
                {formatMoney(subtotalCents)}
              </span>
            </div>
            <Link
              href="/checkout"
              onClick={() => setOpen(false)}
              className="btn btn-acid w-full"
            >
              Checkout
            </Link>
          </footer>
        )}
      </aside>
    </>
  );
}
