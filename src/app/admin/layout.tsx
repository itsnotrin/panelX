import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { LogoutButton } from "@/components/LogoutButton";
import { AdminNav } from "@/components/AdminNav";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") redirect("/login");

  return (
    <div className="min-h-screen md:grid md:grid-cols-[240px_1fr]">
      <aside className="border-b border-ink-700 bg-ink-950 md:border-b-0 md:border-r">
        <div className="flex h-16 items-center gap-2 border-b border-ink-700 px-5">
          <span className="grid h-7 w-7 place-items-center border border-flux text-flux shadow-flux">
            <span className="font-mono text-xs font-black">JR</span>
          </span>
          <span className="font-mono text-sm font-black uppercase tracking-widest text-zinc-100">
            Admin
          </span>
        </div>
        <AdminNav />
        <div className="hidden border-t border-ink-800 p-4 md:block">
          <p className="mb-2 truncate text-xs text-zinc-500">{session.email}</p>
          <Link href="/" className="text-xs uppercase tracking-widest text-zinc-500 hover:text-acid">
            ← Storefront
          </Link>
        </div>
      </aside>

      <div className="flex min-h-screen flex-col">
        <header className="flex h-16 items-center justify-between border-b border-ink-700 px-6">
          <span className="text-xs uppercase tracking-widest text-zinc-500">
            Dashboard
          </span>
          <LogoutButton />
        </header>
        <div className="flex-1 p-6">{children}</div>
      </div>
    </div>
  );
}
