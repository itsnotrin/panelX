import Link from "next/link";

export function Logo({ name = "JR PEPS" }: { name?: string }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5">
      <span className="grid h-8 w-8 place-items-center border border-acid text-acid shadow-glow transition-transform group-hover:rotate-6">
        <span className="font-mono text-sm font-black">JR</span>
      </span>
      <span className="font-mono text-lg font-black uppercase tracking-[0.2em] text-zinc-100">
        {name}
      </span>
    </Link>
  );
}
