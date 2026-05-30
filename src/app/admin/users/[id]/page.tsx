import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { formatMoney } from "@/lib/money";
import { StatusBadge } from "@/components/StatusBadge";

export const dynamic = "force-dynamic";

export default async function AdminUserDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await prisma.user.findUnique({
    where: { id },
    include: { orders: { orderBy: { createdAt: "desc" }, include: { items: true } } },
  });
  if (!user) notFound();

  const spent = user.orders
    .filter((o) => o.paymentStatus === "CONFIRMED")
    .reduce((n, o) => n + o.totalCents, 0);

  return (
    <div className="max-w-3xl">
      <Link
        href="/admin/users"
        className="mb-5 inline-block text-xs uppercase tracking-widest text-zinc-500 hover:text-acid"
      >
        ← Customers
      </Link>

      <div className="card mb-6 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-mono text-2xl font-black uppercase tracking-tight text-zinc-100">
              {user.name}
            </h1>
            <p className="text-sm text-zinc-500">{user.email}</p>
          </div>
          <span
            className={`chip ${
              user.role === "ADMIN" ? "border-flux/50 text-flux" : "border-ink-600 text-zinc-400"
            }`}
          >
            {user.role}
          </span>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-4 border-t border-ink-800 pt-5 text-center">
          <Mini label="Orders" value={String(user.orders.length)} />
          <Mini label="Confirmed spend" value={formatMoney(spent)} accent />
          <Mini label="Joined" value={user.createdAt.toLocaleDateString("en-GB")} />
        </div>
      </div>

      <h2 className="mb-4 font-mono text-sm font-black uppercase tracking-widest text-acid">
        Orders
      </h2>
      {user.orders.length === 0 ? (
        <p className="text-sm text-zinc-500">No orders.</p>
      ) : (
        <div className="space-y-3">
          {user.orders.map((o) => (
            <Link
              key={o.id}
              href={`/admin/orders/${o.id}`}
              className="card flex items-center justify-between p-4 hover:border-acid"
            >
              <div>
                <p className="font-mono text-sm font-bold text-zinc-100">{o.number}</p>
                <p className="text-xs text-zinc-500">
                  {o.createdAt.toLocaleDateString("en-GB")} ·{" "}
                  {o.items.reduce((n, i) => n + i.qty, 0)} item(s)
                </p>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge status={o.status} />
                <span className="font-mono font-bold text-acid">
                  {formatMoney(o.totalCents)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function Mini({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div>
      <p className="label">{label}</p>
      <p className={`font-mono font-black ${accent ? "text-acid" : "text-zinc-100"}`}>
        {value}
      </p>
    </div>
  );
}
