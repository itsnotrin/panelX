import Link from "next/link";
import type { Product } from "@prisma/client";
import { centsToPounds } from "@/lib/money";
import { saveProductAction, deleteProductAction } from "@/app/admin/admin-actions";

export function ProductForm({ product }: { product?: Product }) {
  return (
    <div className="max-w-2xl">
      <Link
        href="/admin/products"
        className="mb-5 inline-block text-xs uppercase tracking-widest text-zinc-500 hover:text-acid"
      >
        ← Products
      </Link>
      <h1 className="mb-6 font-mono text-2xl font-black uppercase tracking-tight text-zinc-100">
        {product ? "Edit product" : "New product"}
      </h1>

      <form action={saveProductAction} className="card space-y-5 p-6">
        {product && <input type="hidden" name="id" value={product.id} />}

        <div>
          <label className="label">Name</label>
          <input name="name" required defaultValue={product?.name} className="input" />
        </div>

        <div>
          <label className="label">Slug (optional)</label>
          <input
            name="slug"
            defaultValue={product?.slug}
            placeholder="auto-generated from name"
            className="input"
          />
        </div>

        <div>
          <label className="label">Description</label>
          <textarea
            name="description"
            rows={4}
            defaultValue={product?.description}
            className="input"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label">Price (£)</label>
            <input
              name="price"
              type="number"
              step="0.01"
              min="0"
              required
              defaultValue={product ? centsToPounds(product.priceCents) : ""}
              className="input"
            />
          </div>
          <div>
            <label className="label">Stock</label>
            <input
              name="stock"
              type="number"
              min="0"
              required
              defaultValue={product?.stock ?? 0}
              className="input"
            />
          </div>
        </div>

        <div>
          <label className="label">Image URL (optional)</label>
          <input
            name="imageUrl"
            defaultValue={product?.imageUrl ?? ""}
            placeholder="https://…"
            className="input"
          />
        </div>

        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2 text-sm text-zinc-300">
            <input
              type="checkbox"
              name="active"
              defaultChecked={product ? product.active : true}
              className="h-4 w-4 accent-acid"
            />
            Active (visible in shop)
          </label>
          <label className="flex items-center gap-2 text-sm text-zinc-300">
            <input
              type="checkbox"
              name="featured"
              defaultChecked={product?.featured ?? false}
              className="h-4 w-4 accent-flux"
            />
            Featured
          </label>
        </div>

        <div className="flex gap-3 border-t border-ink-800 pt-5">
          <button type="submit" className="btn btn-acid">
            {product ? "Save changes" : "Create product"}
          </button>
          <Link href="/admin/products" className="btn btn-ghost">
            Cancel
          </Link>
        </div>
      </form>

      {product && (
        <form action={deleteProductAction} className="mt-4">
          <input type="hidden" name="id" value={product.id} />
          <button
            type="submit"
            className="text-xs uppercase tracking-widest text-flux hover:underline"
          >
            Delete product
          </button>
        </form>
      )}
    </div>
  );
}
