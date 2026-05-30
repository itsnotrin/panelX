import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { getSettings } from "@/lib/settings";
import { formatMoney } from "@/lib/money";

export const dynamic = "force-dynamic";

export default async function OrderPage({
  params,
}: {
  params: Promise<{ number: string }>;
}) {
  const { number } = await params;
  const [order, settings] = await Promise.all([
    prisma.order.findUnique({ where: { number }, include: { items: true } }),
    getSettings(),
  ]);
  if (!order) notFound();

  return (
    <div className="container-x max-w-2xl py-12">
      <div className="card p-8">
        <div className="mb-6 flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center border border-acid text-acid shadow-glow">
            ✓
          </span>
          <div>
            <h1 className="font-mono text-xl font-black uppercase tracking-tight text-zinc-100">
              Order placed
            </h1>
            <p className="text-xs uppercase tracking-widest text-zinc-500">
              Ref {order.number}
            </p>
          </div>
        </div>

        <p className="mb-6 text-sm text-zinc-400">
          Thanks, {order.shippingName.split(" ")[0]}. Your order is{" "}
          <span className="text-acid">awaiting payment</span>. Follow the
          instructions below, then send a screenshot of your payment to confirm.
        </p>

        {/* Payment instructions */}
        <div className="mb-6 border border-acid/40 bg-acid/5 p-5">
          <p className="label mb-3 text-acid">
            Pay by {order.paymentMethod === "CRYPTO" ? "crypto" : "bank transfer"}
          </p>
          {order.paymentMethod === "CRYPTO" ? (
            <dl className="space-y-2 text-sm">
              <PayRow label="BTC" value={settings.cryptoWalletBtc} mono />
              <PayRow label="ETH" value={settings.cryptoWalletEth} mono />
              <PayRow label="Amount" value={formatMoney(order.totalCents)} />
            </dl>
          ) : (
            <dl className="space-y-2 text-sm">
              <PayRow label="Account name" value={settings.bankAccountName} />
              <PayRow label="Sort code" value={settings.bankSortCode} mono />
              <PayRow label="Account no." value={settings.bankAccountNumber} mono />
              <PayRow label="Reference" value={order.number} mono />
              <PayRow label="Amount" value={formatMoney(order.totalCents)} />
            </dl>
          )}
          <p className="mt-4 text-xs text-zinc-500">
            ⚠ Demo only — these are placeholder details and no real payment is taken.
          </p>
        </div>

        {/* Items */}
        <div className="border-t border-ink-800 pt-4">
          <p className="label mb-3">Items</p>
          <ul className="space-y-2 text-sm">
            {order.items.map((i) => (
              <li key={i.id} className="flex justify-between text-zinc-400">
                <span>
                  {i.qty}× {i.nameSnapshot}
                </span>
                <span className="text-zinc-200">
                  {formatMoney(i.unitPriceCents * i.qty)}
                </span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-1.5 border-t border-ink-800 pt-3 text-sm">
            <SumRow label="Subtotal" value={formatMoney(order.subtotalCents)} />
            {order.discountCents > 0 && (
              <SumRow
                label="Discount"
                value={`− ${formatMoney(order.discountCents)}`}
                accent
              />
            )}
            <SumRow label="Shipping" value={formatMoney(order.shippingCents)} />
            <div className="flex justify-between border-t border-ink-700 pt-2 font-mono text-lg font-black text-acid">
              <span>Total</span>
              <span>{formatMoney(order.totalCents)}</span>
            </div>
          </dl>
        </div>

        <div className="mt-8 flex gap-3">
          <Link href="/shop" className="btn btn-ghost">
            Keep shopping
          </Link>
          <Link href="/account" className="btn btn-acid">
            View my orders
          </Link>
        </div>
      </div>
    </div>
  );
}

function PayRow({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <dt className="text-zinc-500">{label}</dt>
      <dd className={`text-right ${mono ? "break-all font-mono text-zinc-200" : "text-zinc-200"}`}>
        {value}
      </dd>
    </div>
  );
}

function SumRow({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex justify-between">
      <dt className="text-zinc-500">{label}</dt>
      <dd className={accent ? "text-acid" : "text-zinc-200"}>{value}</dd>
    </div>
  );
}
