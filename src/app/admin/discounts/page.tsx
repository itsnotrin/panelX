import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatMoney } from "@/lib/money";

export const dynamic = "force-dynamic";

export default async function AdminDiscounts() {
  const codes = await prisma.discountCode.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-mono text-2xl font-black uppercase tracking-tight text-zinc-100">
          Discount codes
        </h1>
        <Link href="/admin/discounts/new" className="btn btn-acid">
          + New code
        </Link>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-ink-700 text-left text-xs uppercase tracking-widest text-zinc-500">
            <tr>
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">Value</th>
              <th className="px-4 py-3">Min order</th>
              <th className="px-4 py-3">Uses</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-800">
            {codes.map((c) => (
              <tr key={c.id} className="hover:bg-ink-850">
                <td className="px-4 py-3 font-mono font-bold text-zinc-100">{c.code}</td>
                <td className="px-4 py-3 text-acid">
                  {c.kind === "PERCENT" ? `${c.value}%` : formatMoney(c.value)}
                </td>
                <td className="px-4 py-3 text-zinc-400">
                  {c.minOrderCents > 0 ? formatMoney(c.minOrderCents) : "—"}
                </td>
                <td className="px-4 py-3 text-zinc-400">
                  {c.uses}
                  {c.maxUses != null ? ` / ${c.maxUses}` : ""}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`chip ${
                      c.active ? "border-acid/50 text-acid" : "border-ink-600 text-zinc-500"
                    }`}
                  >
                    {c.active ? "Active" : "Off"}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <Link
                    href={`/admin/discounts/${c.id}`}
                    className="text-xs uppercase tracking-widest text-zinc-400 hover:text-acid"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
            {codes.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-zinc-500">
                  No discount codes yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
