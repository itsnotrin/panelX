import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { formatMoney } from "@/lib/money";
import { LogoutButton } from "@/components/LogoutButton";
import { StatusBadge } from "@/components/StatusBadge";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  const orders = await prisma.order.findMany({
    where: { userId: session.id },
    orderBy: { createdAt: "desc" },
    include: { items: true },
  });

  return (
    <div className="container-x py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-ink-700 pb-5">
        <div>
          <h1 className="font-mono text-3xl font-black uppercase tracking-tight text-zinc-100">
            {session.name}
          </h1>
          <p className="mt-1 text-sm text-zinc-500">{session.email}</p>
        </div>
        <div className="flex gap-2">
          {session.role === "ADMIN" && (
            <Link href="/admin" className="btn btn-flux">
              Admin
            </Link>
          )}
          <LogoutButton />
        </div>
      </div>

      <h2 className="mb-4 font-mono text-sm font-black uppercase tracking-widest text-acid">
        Order history
      </h2>

      {orders.length === 0 ? (
        <div className="card p-10 text-center text-zinc-500">
          <p>You haven&apos;t placed any orders yet.</p>
          <Link href="/shop" className="btn btn-acid mt-5">
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Link
              key={order.id}
              href={`/order/${order.number}`}
              className="card block p-5 transition-colors hover:border-acid"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-sm font-bold text-zinc-100">
                    {order.number}
                  </p>
                  <p className="text-xs text-zinc-500">
                    {order.createdAt.toLocaleDateString("en-GB")} ·{" "}
                    {order.items.reduce((n, i) => n + i.qty, 0)} item(s)
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={order.status} />
                  <span className="font-mono text-lg font-black text-acid">
                    {formatMoney(order.totalCents)}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
