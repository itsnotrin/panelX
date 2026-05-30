import Link from "next/link";
import { prisma } from "@/lib/db";
import { getSettings } from "@/lib/settings";
import { ProductCard } from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settings, products] = await Promise.all([
    getSettings(),
    prisma.product.findMany({
      where: { active: true },
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
      take: 8,
    }),
  ]);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-ink-700">
        <div className="container-x relative grid gap-10 py-20 md:grid-cols-2 md:py-28">
          <div className="flex flex-col justify-center">
            <span className="chip mb-5 w-fit border-acid text-acid">
              ⚡ Pre-orders open
            </span>
            <h1 className="font-mono text-5xl font-black uppercase leading-[0.95] tracking-tight text-zinc-50 sm:text-6xl md:text-7xl">
              {settings.storeName}
            </h1>
            <p className="mt-5 max-w-md text-lg text-zinc-400">
              {settings.storeTagline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/shop" className="btn btn-acid">
                Shop the drop
              </Link>
              <Link href="/#policies" className="btn btn-ghost">
                How it works
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-xs uppercase tracking-widest text-zinc-500">
              <span>◦ Tracked 24 delivery</span>
              <span>◦ Crypto discounts</span>
              <span>◦ Pre-order to lock in</span>
            </div>
          </div>
          <div className="relative hidden md:block">
            <div className="absolute inset-0 rotate-3 border border-flux/40 shadow-flux" />
            <div className="absolute inset-0 -rotate-2 border border-acid/40 shadow-glow" />
            <div className="relative grid h-full place-items-center border border-ink-600 bg-ink-900/60">
              <span className="animate-flicker font-mono text-8xl font-black text-ink-700">
                JR
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="container-x py-16">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-mono text-2xl font-black uppercase tracking-tight text-zinc-100">
            The lineup
          </h2>
          <Link
            href="/shop"
            className="text-xs font-bold uppercase tracking-widest text-acid hover:underline"
          >
            View all →
          </Link>
        </div>
        {products.length === 0 ? (
          <p className="text-zinc-500">No products yet. Add some from the admin panel.</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* Policies */}
      <section id="policies" className="border-t border-ink-700 bg-ink-900/40">
        <div className="container-x grid gap-6 py-16 md:grid-cols-3">
          <PolicyCard title="Pre-orders" accent="acid">
            Pre-orders are available to lock in items. We&apos;ll hold your spot the
            moment your order lands.
          </PolicyCard>
          <PolicyCard title="Crypto discounts" accent="flux">
            Pay with crypto and an automatic{" "}
            <strong className="text-flux">{settings.cryptoDiscountPercent}%</strong>{" "}
            comes off your subtotal at checkout.
          </PolicyCard>
          <PolicyCard title="Delivery & after-pay" accent="acid">
            Tracked 24 shipping. After paying, send your payment screenshot plus your
            order &amp; address — we ship same/next working day.
          </PolicyCard>
        </div>
        <div className="container-x pb-16">
          <div className="card p-6">
            <p className="label mb-3">Order format</p>
            <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-sm text-zinc-400">
{`Name:
Address:
City:
Postcode:
Order:
Delivery:`}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
}

function PolicyCard({
  title,
  children,
  accent,
}: {
  title: string;
  children: React.ReactNode;
  accent: "acid" | "flux";
}) {
  return (
    <div className="card p-6">
      <div
        className={`mb-3 h-1 w-10 ${accent === "acid" ? "bg-acid" : "bg-flux"}`}
      />
      <h3 className="mb-2 font-mono text-sm font-black uppercase tracking-widest text-zinc-100">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-zinc-400">{children}</p>
    </div>
  );
}
