import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatMoney } from "@/lib/money";

export const dynamic = "force-dynamic";

export default async function AdminProducts() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-mono text-2xl font-black uppercase tracking-tight text-zinc-100">
          Products
        </h1>
        <Link href="/admin/products/new" className="btn btn-acid">
          + New product
        </Link>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-ink-700 text-left text-xs uppercase tracking-widest text-zinc-500">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-800">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-ink-850">
                <td className="px-4 py-3">
                  <span className="font-medium text-zinc-100">{p.name}</span>
                  {p.featured && (
                    <span className="ml-2 text-[10px] uppercase tracking-widest text-flux">
                      ★ featured
                    </span>
                  )}
                  <span className="block text-xs text-zinc-600">/{p.slug}</span>
                </td>
                <td className="px-4 py-3 font-mono text-acid">
                  {formatMoney(p.priceCents)}
                </td>
                <td className="px-4 py-3">
                  <span className={p.stock <= 5 ? "text-flux" : "text-zinc-300"}>
                    {p.stock}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`chip ${
                      p.active ? "border-acid/50 text-acid" : "border-ink-600 text-zinc-500"
                    }`}
                  >
                    {p.active ? "Active" : "Hidden"}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <Link
                    href={`/admin/products/${p.id}`}
                    className="text-xs uppercase tracking-widest text-zinc-400 hover:text-acid"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-zinc-500">
                  No products yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
