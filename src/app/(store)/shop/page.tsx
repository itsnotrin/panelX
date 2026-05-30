import { prisma } from "@/lib/db";
import { ProductCard } from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export default async function ShopPage() {
  const products = await prisma.product.findMany({
    where: { active: true },
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
  });

  return (
    <div className="container-x py-12">
      <div className="mb-8 border-b border-ink-700 pb-5">
        <h1 className="font-mono text-3xl font-black uppercase tracking-tight text-zinc-100">
          Shop
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          {products.length} product{products.length === 1 ? "" : "s"} available
        </p>
      </div>

      {products.length === 0 ? (
        <p className="text-zinc-500">No products available right now.</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
