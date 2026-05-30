import Link from "next/link";
import "./globals.css";

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center px-4 text-center">
      <div>
        <p className="font-mono text-7xl font-black text-flux">404</p>
        <p className="mt-4 text-zinc-400">This page wandered off.</p>
        <Link href="/" className="btn btn-acid mt-6">
          Back home
        </Link>
      </div>
    </div>
  );
}
