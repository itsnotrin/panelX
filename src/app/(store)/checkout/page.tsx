import { getSession } from "@/lib/auth";
import { CheckoutForm } from "@/components/CheckoutForm";

export const dynamic = "force-dynamic";

export default async function CheckoutPage() {
  const session = await getSession();
  return (
    <div className="container-x py-12">
      <h1 className="mb-8 font-mono text-3xl font-black uppercase tracking-tight text-zinc-100">
        Checkout
      </h1>
      <CheckoutForm defaultEmail={session?.email ?? ""} />
    </div>
  );
}
