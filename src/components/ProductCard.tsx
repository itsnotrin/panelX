import Link from "next/link";
import type { Product } from "@prisma/client";
import { formatMoney } from "@/lib/money";
import { ProductImage } from "./ProductImage";
import { AddToCart } from "./AddToCart";

export function ProductCard({ product }: { product: Product }) {
  const low = product.stock > 0 && product.stock <= 5;
  return (
    <div className="card group flex flex-col">
      <Link href={`/product/${product.slug}`} className="relative block overflow-hidden">
        <ProductImage
          src={product.imageUrl}
          name={product.name}
          className="aspect-square w-full transition-transform duration-500 group-hover:scale-105"
        />
        {product.featured && (
          <span className="absolute left-0 top-0 bg-flux px-2 py-1 text-[10px] font-black uppercase tracking-widest text-white">
            Featured
          </span>
        )}
        {product.stock <= 0 && (
          <span className="absolute right-0 top-0 bg-ink-950/90 px-2 py-1 text-[10px] font-black uppercase tracking-widest text-zinc-300">
            Sold out
          </span>
        )}
        {low && (
          <span className="absolute right-0 top-0 bg-acid px-2 py-1 text-[10px] font-black uppercase tracking-widest text-ink-950">
            {product.stock} left
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex-1">
          <Link href={`/product/${product.slug}`}>
            <h3 className="font-semibold text-zinc-100 hover:text-acid">{product.name}</h3>
          </Link>
          <p className="mt-1 line-clamp-2 text-xs text-zinc-500">{product.description}</p>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-lg font-black text-acid">
            {formatMoney(product.priceCents)}
          </span>
        </div>
        <AddToCart
          product={{
            productId: product.id,
            slug: product.slug,
            name: product.name,
            priceCents: product.priceCents,
            imageUrl: product.imageUrl,
          }}
          stock={product.stock}
        />
      </div>
    </div>
  );
}
