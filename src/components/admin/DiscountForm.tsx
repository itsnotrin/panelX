import Link from "next/link";
import type { DiscountCode } from "@prisma/client";
import { centsToPounds } from "@/lib/money";
import { saveDiscountAction, deleteDiscountAction } from "@/app/admin/admin-actions";

export function DiscountForm({ code }: { code?: DiscountCode }) {
  const isFixed = code?.kind === "FIXED";
  return (
    <div className="max-w-xl">
      <Link
        href="/admin/discounts"
        className="mb-5 inline-block text-xs uppercase tracking-widest text-zinc-500 hover:text-acid"
      >
        ← Discounts
      </Link>
      <h1 className="mb-6 font-mono text-2xl font-black uppercase tracking-tight text-zinc-100">
        {code ? "Edit code" : "New code"}
      </h1>

      <form action={saveDiscountAction} className="card space-y-5 p-6">
        {code && <input type="hidden" name="id" value={code.id} />}

        <div>
          <label className="label">Code</label>
          <input
            name="code"
            required
            defaultValue={code?.code}
            placeholder="SUMMER20"
            className="input uppercase"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label">Type</label>
            <select name="kind" defaultValue={code?.kind ?? "PERCENT"} className="input">
              <option value="PERCENT">Percent (%)</option>
              <option value="FIXED">Fixed (£)</option>
            </select>
          </div>
          <div>
            <label className="label">Value</label>
            <input
              name="value"
              type="number"
              step={isFixed ? "0.01" : "1"}
              min="0"
              required
              defaultValue={
                code ? (isFixed ? centsToPounds(code.value) : code.value) : ""
              }
              className="input"
            />
            <p className="mt-1 text-xs text-zinc-600">% for percent, £ for fixed</p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label">Min order (£)</label>
            <input
              name="minOrder"
              type="number"
              step="0.01"
              min="0"
              defaultValue={code ? centsToPounds(code.minOrderCents) : 0}
              className="input"
            />
          </div>
          <div>
            <label className="label">Max uses (blank = ∞)</label>
            <input
              name="maxUses"
              type="number"
              min="0"
              defaultValue={code?.maxUses ?? ""}
              className="input"
            />
          </div>
        </div>

        <div>
          <label className="label">Expires (optional)</label>
          <input
            name="expiresAt"
            type="date"
            defaultValue={
              code?.expiresAt
                ? code.expiresAt.toISOString().slice(0, 10)
                : ""
            }
            className="input"
          />
        </div>

        <label className="flex items-center gap-2 text-sm text-zinc-300">
          <input
            type="checkbox"
            name="active"
            defaultChecked={code ? code.active : true}
            className="h-4 w-4 accent-acid"
          />
          Active
        </label>

        <div className="flex gap-3 border-t border-ink-800 pt-5">
          <button type="submit" className="btn btn-acid">
            {code ? "Save changes" : "Create code"}
          </button>
          <Link href="/admin/discounts" className="btn btn-ghost">
            Cancel
          </Link>
        </div>
      </form>

      {code && (
        <form action={deleteDiscountAction} className="mt-4">
          <input type="hidden" name="id" value={code.id} />
          <button
            type="submit"
            className="text-xs uppercase tracking-widest text-flux hover:underline"
          >
            Delete code
          </button>
        </form>
      )}
    </div>
  );
}
