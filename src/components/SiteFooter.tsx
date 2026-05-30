import Link from "next/link";

export function SiteFooter({ storeName }: { storeName: string }) {
  return (
    <footer className="mt-24 border-t border-ink-700 bg-ink-950">
      <div className="container-x grid gap-8 py-12 sm:grid-cols-3">
        <div>
          <p className="font-mono text-lg font-black uppercase tracking-[0.2em] text-zinc-100">
            {storeName}
          </p>
          <p className="mt-2 max-w-xs text-sm text-zinc-500">
            A demo storefront. This is sample software — not a real shop. No real
            products are sold here.
          </p>
        </div>
        <div className="text-sm">
          <p className="label">Shop</p>
          <ul className="space-y-1.5 text-zinc-400">
            <li>
              <Link href="/shop" className="hover:text-acid">
                All products
              </Link>
            </li>
            <li>
              <Link href="/account" className="hover:text-acid">
                My orders
              </Link>
            </li>
            <li>
              <Link href="/#policies" className="hover:text-acid">
                Store info
              </Link>
            </li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="label">Legal</p>
          <p className="text-zinc-500">
            Built as a sample e-commerce template. Payments are stubbed and no
            funds are processed.
          </p>
        </div>
      </div>
      <div className="border-t border-ink-800 py-5 text-center text-xs uppercase tracking-widest text-zinc-600">
        © {new Date().getFullYear()} {storeName} — Demo build
      </div>
    </footer>
  );
}
