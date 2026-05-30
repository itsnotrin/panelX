import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { AuthForm } from "@/components/AuthForm";

export default async function RegisterPage() {
  if (await getSession()) redirect("/account");
  return (
    <div className="container-x max-w-md py-16">
      <h1 className="mb-6 text-center font-mono text-3xl font-black uppercase tracking-tight text-zinc-100">
        Create account
      </h1>
      <AuthForm mode="register" />
    </div>
  );
}
