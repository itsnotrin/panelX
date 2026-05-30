"use client";

import { useState, useTransition, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { formatMoney } from "@/lib/money";
import { quoteAction, placeOrderAction } from "@/app/(store)/checkout/checkout-actions";

type Quote = Awaited<ReturnType<typeof quoteAction>>;
type PayMethod = "CRYPTO" | "BANK";

export function CheckoutForm({ defaultEmail }: { defaultEmail: string }) {
  const { items, clear } = useCart();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const [form, setForm] = useState({
    email: defaultEmail,
    shippingName: "",
    address: "",
    city: "",
    postcode: "",
    notes: "",
  });
  const [payment, setPayment] = useState<PayMethod>("CRYPTO");
  const [code, setCode] = useState("");
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const [quote, setQuote] = useState<Quote | null>(null);
  const [error, setError] = useState<string | null>(null);

  const lines = items.map((i) => ({ productId: i.productId, qty: i.qty }));
  const linesKey = JSON.stringify(lines);

  const refreshQuote = useCallback(
    (discountCode: string | null) => {
      if (lines.length === 0) return;
      startTransition(async () => {
        const q = await quoteAction({ items: lines, discountCode, paymentMethod: payment });
        setQuote(q);
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [linesKey, payment]
  );

  useEffect(() => {
    refreshQuote(appliedCode);
  }, [refreshQuote, appliedCode]);

  function applyCode() {
    const trimmed = code.trim();
    setAppliedCode(trimmed || null);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const res = await placeOrderAction({
        items: lines,
        ...form,
        paymentMethod: payment,
        discountCode: appliedCode,
      });
      if (res.ok) {
        clear();
        router.push(`/order/${res.number}`);
      } else {
        setError(res.error);
      }
    });
  }

  if (items.length === 0) {
    return (
      <div className="card p-10 text-center">
        <p className="text-zinc-400">Your cart is empty.</p>
        <Link href="/shop" className="btn btn-acid mt-5">
          Go to shop
        </Link>
      </div>
    );
  }

  const field = (k: keyof typeof form) => ({
    value: form[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value })),
  });

  return (
    <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      {/* Details */}
      <div className="space-y-6">
        <section className="card p-6">
          <h2 className="mb-4 font-mono text-sm font-black uppercase tracking-widest text-acid">
            Delivery details
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="label">Email</label>
              <input type="email" required className="input" {...field("email")} />
            </div>
            <div className="sm:col-span-2">
              <label className="label">Name</label>
              <input required className="input" {...field("shippingName")} />
            </div>
            <div className="sm:col-span-2">
              <label className="label">Address</label>
              <input required className="input" {...field("address")} />
            </div>
            <div>
              <label className="label">City</label>
              <input required className="input" {...field("city")} />
            </div>
            <div>
              <label className="label">Postcode</label>
              <input required className="input" {...field("postcode")} />
            </div>
            <div className="sm:col-span-2">
              <label className="label">Order notes (optional)</label>
              <textarea rows={2} className="input" {...field("notes")} />
            </div>
          </div>
        </section>

        <section className="card p-6">
          <h2 className="mb-4 font-mono text-sm font-black uppercase tracking-widest text-acid">
            Payment method
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <PayOption
              label="Crypto"
              hint={
                quote && quote.cryptoDiscountPercent > 0
                  ? `${quote.cryptoDiscountPercent}% discount`
                  : "BTC / ETH"
              }
              active={payment === "CRYPTO"}
              onClick={() => setPayment("CRYPTO")}
            />
            <PayOption
              label="Bank transfer"
              hint="UK bank"
              active={payment === "BANK"}
              onClick={() => setPayment("BANK")}
            />
          </div>
          <p className="mt-3 text-xs text-zinc-600">
            Payments are stubbed in this demo — you&apos;ll get instructions on the
            confirmation screen. No funds are taken.
          </p>
        </section>
      </div>

      {/* Summary */}
      <div className="space-y-4">
        <section className="card p-6">
          <h2 className="mb-4 font-mono text-sm font-black uppercase tracking-widest text-acid">
            Summary
          </h2>
          <ul className="mb-4 space-y-2 text-sm">
            {items.map((i) => (
              <li key={i.productId} className="flex justify-between gap-2 text-zinc-400">
                <span className="truncate">
                  {i.qty}× {i.name}
                </span>
                <span className="shrink-0 text-zinc-200">
                  {formatMoney(i.priceCents * i.qty)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mb-4 flex gap-2">
            <input
              className="input"
              placeholder="Discount code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            <button type="button" className="btn btn-ghost shrink-0" onClick={applyCode}>
              Apply
            </button>
          </div>
          {quote?.discountMessage && (
            <p
              className={`mb-3 text-xs ${
                quote.discountValid ? "text-acid" : "text-flux"
              }`}
            >
              {quote.discountMessage}
            </p>
          )}

          <dl className="space-y-1.5 border-t border-ink-800 pt-3 text-sm">
            <Row label="Subtotal" value={quote ? formatMoney(quote.subtotalCents) : "…"} />
            {quote && quote.discountCents > 0 && (
              <Row
                label="Code discount"
                value={`− ${formatMoney(quote.discountCents)}`}
                accent
              />
            )}
            {quote && quote.cryptoDiscountCents > 0 && (
              <Row
                label={`Crypto ${quote.cryptoDiscountPercent}%`}
                value={`− ${formatMoney(quote.cryptoDiscountCents)}`}
                accent
              />
            )}
            <Row label="Shipping" value={quote ? formatMoney(quote.shippingCents) : "…"} />
          </dl>

          <div className="mt-3 flex items-center justify-between border-t border-ink-700 pt-3">
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
              Total
            </span>
            <span className="font-mono text-2xl font-black text-acid">
              {quote ? formatMoney(quote.totalCents) : "…"}
            </span>
          </div>
        </section>

        {error && (
          <p className="border border-flux/50 bg-flux/10 px-3 py-2 text-sm text-flux">
            {error}
          </p>
        )}

        <button type="submit" disabled={pending} className="btn btn-acid w-full">
          {pending ? "Placing order…" : "Place order"}
        </button>
      </div>
    </form>
  );
}

function PayOption({
  label,
  hint,
  active,
  onClick,
}: {
  label: string;
  hint: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`border p-4 text-left transition-colors ${
        active
          ? "border-acid bg-acid/10 shadow-glow"
          : "border-ink-600 hover:border-ink-500"
      }`}
    >
      <span className="block text-sm font-bold uppercase tracking-widest text-zinc-100">
        {label}
      </span>
      <span className="text-xs text-zinc-500">{hint}</span>
    </button>
  );
}

function Row({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="flex justify-between">
      <dt className="text-zinc-500">{label}</dt>
      <dd className={accent ? "text-acid" : "text-zinc-200"}>{value}</dd>
    </div>
  );
}
