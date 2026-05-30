import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatMoney } from "@/lib/money";
import { StatusBadge } from "@/components/StatusBadge";

export const dynamic = "force-dynamic";

export default async function AdminOrders() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: { items: true },
  });

  return (
    <div>
      <h1 className="mb-6 font-mono text-2xl font-black uppercase tracking-tight text-zinc-100">
        Orders
      </h1>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-ink-700 text-left text-xs uppercase tracking-widest text-zinc-500">
            <tr>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Payment</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-800">
            {orders.map((o) => (
              <tr key={o.id} className="cursor-pointer hover:bg-ink-850">
                <td className="px-4 py-3">
                  <Link href={`/admin/orders/${o.id}`} className="font-mono font-bold text-zinc-100 hover:text-acid">
                    {o.number}
                  </Link>
                  <span className="block text-xs text-zinc-600">
                    {o.items.reduce((n, i) => n + i.qty, 0)} item(s)
                  </span>
                </td>
                <td className="px-4 py-3 text-zinc-300">{o.email}</td>
                <td className="px-4 py-3">
                  <span className="text-zinc-400">{o.paymentMethod}</span>
                  <StatusBadge status={o.paymentStatus} />
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={o.status} />
                </td>
                <td className="px-4 py-3 font-mono font-bold text-acid">
                  {formatMoney(o.totalCents)}
                </td>
                <td className="px-4 py-3 text-xs text-zinc-500">
                  {o.createdAt.toLocaleDateString("en-GB")}
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-zinc-500">
                  No orders yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
