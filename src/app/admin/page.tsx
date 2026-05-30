import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatMoney } from "@/lib/money";
import { StatusBadge } from "@/components/StatusBadge";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [orders, paidAgg, productCount, userCount, lowStock, recent] =
    await Promise.all([
      prisma.order.count(),
      prisma.order.aggregate({
        _sum: { totalCents: true },
        where: { paymentStatus: "CONFIRMED" },
      }),
      prisma.product.count(),
      prisma.user.count(),
      prisma.product.findMany({
        where: { active: true, stock: { lte: 5 } },
        orderBy: { stock: "asc" },
        take: 5,
      }),
      prisma.order.findMany({
        orderBy: { createdAt: "desc" },
        take: 6,
        include: { items: true },
      }),
    ]);

  const revenue = paidAgg._sum.totalCents ?? 0;

  return (
    <div>
      <h1 className="mb-6 font-mono text-2xl font-black uppercase tracking-tight text-zinc-100">
        Overview
      </h1>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Confirmed revenue" value={formatMoney(revenue)} accent />
        <Stat label="Orders" value={String(orders)} />
        <Stat label="Products" value={String(productCount)} />
        <Stat label="Customers" value={String(userCount)} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <section className="card">
          <header className="flex items-center justify-between border-b border-ink-700 px-5 py-3">
            <h2 className="font-mono text-sm font-black uppercase tracking-widest text-zinc-100">
              Recent orders
            </h2>
            <Link href="/admin/orders" className="text-xs uppercase tracking-widest text-acid">
              All →
            </Link>
          </header>
          {recent.length === 0 ? (
            <p className="p-5 text-sm text-zinc-500">No orders yet.</p>
          ) : (
            <ul className="divide-y divide-ink-800">
              {recent.map((o) => (
                <li key={o.id}>
                  <Link
                    href={`/admin/orders/${o.id}`}
                    className="flex items-center justify-between px-5 py-3 hover:bg-ink-850"
                  >
                    <div>
                      <p className="font-mono text-sm font-bold text-zinc-100">
                        {o.number}
                      </p>
                      <p className="text-xs text-zinc-500">{o.email}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <StatusBadge status={o.status} />
                      <span className="font-mono font-bold text-acid">
                        {formatMoney(o.totalCents)}
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card">
          <header className="border-b border-ink-700 px-5 py-3">
            <h2 className="font-mono text-sm font-black uppercase tracking-widest text-zinc-100">
              Low stock
            </h2>
          </header>
          {lowStock.length === 0 ? (
            <p className="p-5 text-sm text-zinc-500">Everything well stocked.</p>
          ) : (
            <ul className="divide-y divide-ink-800">
              {lowStock.map((p) => (
                <li key={p.id} className="flex items-center justify-between px-5 py-3">
                  <Link
                    href={`/admin/products/${p.id}`}
                    className="truncate text-sm text-zinc-300 hover:text-acid"
                  >
                    {p.name}
                  </Link>
                  <span
                    className={`chip ${
                      p.stock === 0 ? "border-flux/50 text-flux" : "border-acid/50 text-acid"
                    }`}
                  >
                    {p.stock} left
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="card p-5">
      <p className="label">{label}</p>
      <p
        className={`font-mono text-2xl font-black ${
          accent ? "text-acid" : "text-zinc-100"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
