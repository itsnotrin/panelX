import Link from "next/link";
import { getSession } from "@/lib/auth";
import { getSettings } from "@/lib/settings";
import { Logo } from "./Logo";
import { CartButton } from "./CartButton";

export async function SiteHeader() {
  const [session, settings] = await Promise.all([getSession(), getSettings()]);

  return (
    <header className="sticky top-0 z-30 border-b border-ink-700 bg-ink-950/85 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Logo name={settings.storeName} />

        <nav className="hidden items-center gap-6 text-xs font-bold uppercase tracking-widest text-zinc-400 md:flex">
          <Link href="/shop" className="hover:text-acid">
            Shop
          </Link>
          <Link href="/#policies" className="hover:text-acid">
            Info
          </Link>
          {session ? (
            <Link href="/account" className="hover:text-acid">
              Account
            </Link>
          ) : (
            <Link href="/login" className="hover:text-acid">
              Login
            </Link>
          )}
          {session?.role === "ADMIN" && (
            <Link href="/admin" className="text-flux hover:brightness-125">
              Admin
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/shop"
            className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-acid md:hidden"
          >
            Shop
          </Link>
          <CartButton />
        </div>
      </div>
    </header>
  );
}
