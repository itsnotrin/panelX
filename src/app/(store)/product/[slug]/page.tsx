import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { formatMoney } from "@/lib/money";
import { ProductImage } from "@/components/ProductImage";
import { AddToCart } from "@/components/AddToCart";

export const dynamic = "force-dynamic";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product || !product.active) notFound();

  return (
    <div className="container-x py-12">
      <Link
        href="/shop"
        className="mb-6 inline-block text-xs uppercase tracking-widest text-zinc-500 hover:text-acid"
      >
        ← Back to shop
      </Link>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="relative border border-ink-700">
          <ProductImage
            src={product.imageUrl}
            name={product.name}
            className="aspect-square w-full"
          />
        </div>

        <div className="flex flex-col">
          {product.featured && (
            <span className="chip mb-4 w-fit border-flux text-flux">Featured</span>
          )}
          <h1 className="font-mono text-4xl font-black uppercase tracking-tight text-zinc-50">
            {product.name}
          </h1>
          <p className="mt-4 font-mono text-3xl font-black text-acid">
            {formatMoney(product.priceCents)}
          </p>

          <div className="mt-4">
            {product.stock > 0 ? (
              <span className="chip border-acid text-acid">
                In stock · {product.stock} available
              </span>
            ) : (
              <span className="chip border-ink-600 text-zinc-500">Sold out</span>
            )}
          </div>

          <p className="mt-6 max-w-prose leading-relaxed text-zinc-400">
            {product.description}
          </p>

          <div className="mt-8">
            <AddToCart
              withQty
              stock={product.stock}
              product={{
                productId: product.id,
                slug: product.slug,
                name: product.name,
                priceCents: product.priceCents,
                imageUrl: product.imageUrl,
              }}
            />
          </div>

          <div className="mt-8 border-t border-ink-800 pt-6 text-xs uppercase tracking-widest text-zinc-500">
            <p>◦ Tracked 24 delivery available</p>
            <p className="mt-1.5">◦ Pre-order to lock in your item</p>
            <p className="mt-1.5">◦ Crypto discount applied at checkout</p>
          </div>
        </div>
      </div>
    </div>
  );
}
