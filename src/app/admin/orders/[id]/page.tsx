import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { formatMoney } from "@/lib/money";
import { updateOrderAction } from "@/app/admin/admin-actions";

export const dynamic = "force-dynamic";

const ORDER_STATUSES = ["PENDING", "PAID", "SHIPPED", "DELIVERED", "CANCELLED"];
const PAYMENT_STATUSES = ["AWAITING", "CONFIRMED"];

export default async function AdminOrderDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await prisma.order.findUnique({
    where: { id },
    include: { items: true, user: true, discountCode: true },
  });
  if (!order) notFound();

  return (
    <div className="max-w-3xl">
      <Link
        href="/admin/orders"
        className="mb-5 inline-block text-xs uppercase tracking-widest text-zinc-500 hover:text-acid"
      >
        ← Orders
      </Link>
      <h1 className="mb-1 font-mono text-2xl font-black uppercase tracking-tight text-zinc-100">
        {order.number}
      </h1>
      <p className="mb-6 text-sm text-zinc-500">
        {order.createdAt.toLocaleString("en-GB")}
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Status form */}
        <form action={updateOrderAction} className="card space-y-4 p-5">
          <input type="hidden" name="id" value={order.id} />
          <h2 className="font-mono text-sm font-black uppercase tracking-widest text-acid">
            Manage
          </h2>
          <div>
            <label className="label">Order status</label>
            <select name="status" defaultValue={order.status} className="input">
              {ORDER_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Payment ({order.paymentMethod})</label>
            <select
              name="paymentStatus"
              defaultValue={order.paymentStatus}
              className="input"
            >
              {PAYMENT_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn btn-acid w-full">
            Update order
          </button>
        </form>

        {/* Customer + shipping */}
        <div className="card space-y-3 p-5 text-sm">
          <h2 className="font-mono text-sm font-black uppercase tracking-widest text-acid">
            Ship to
          </h2>
          <div className="space-y-0.5 text-zinc-300">
            <p className="font-semibold text-zinc-100">{order.shippingName}</p>
            <p>{order.address}</p>
            <p>{order.city}</p>
            <p>{order.postcode}</p>
          </div>
          <div className="border-t border-ink-800 pt-3 text-zinc-400">
            <p>{order.email}</p>
            {order.user && <p className="text-xs text-zinc-600">Account: {order.user.name}</p>}
          </div>
          {order.notes && (
            <div className="border-t border-ink-800 pt-3">
              <p className="label">Notes</p>
              <p className="text-zinc-400">{order.notes}</p>
            </div>
          )}
        </div>
      </div>

      {/* Items */}
      <div className="card mt-6 p-5">
        <h2 className="mb-4 font-mono text-sm font-black uppercase tracking-widest text-acid">
          Items
        </h2>
        <ul className="space-y-2 text-sm">
          {order.items.map((i) => (
            <li key={i.id} className="flex justify-between text-zinc-300">
              <span>
                {i.qty}× {i.nameSnapshot}{" "}
                <span className="text-zinc-600">@ {formatMoney(i.unitPriceCents)}</span>
              </span>
              <span className="text-zinc-100">{formatMoney(i.unitPriceCents * i.qty)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-4 space-y-1.5 border-t border-ink-800 pt-3 text-sm">
          <Row label="Subtotal" value={formatMoney(order.subtotalCents)} />
          {order.discountCents > 0 && (
            <Row
              label={`Discount${order.discountCode ? ` (${order.discountCode.code})` : ""}`}
              value={`− ${formatMoney(order.discountCents)}`}
              accent
            />
          )}
          <Row label="Shipping" value={formatMoney(order.shippingCents)} />
          <div className="flex justify-between border-t border-ink-700 pt-2 font-mono text-lg font-black text-acid">
            <span>Total</span>
            <span>{formatMoney(order.totalCents)}</span>
          </div>
        </dl>
      </div>
    </div>
  );
}

function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex justify-between">
      <dt className="text-zinc-500">{label}</dt>
      <dd className={accent ? "text-acid" : "text-zinc-200"}>{value}</dd>
    </div>
  );
}
