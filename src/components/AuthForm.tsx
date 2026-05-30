"use client";

import { useActionState } from "react";
import Link from "next/link";
import { loginAction, registerAction, type AuthState } from "@/app/(store)/auth-actions";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const action = mode === "login" ? loginAction : registerAction;
  const [state, formAction, pending] = useActionState<AuthState, FormData>(action, {});

  return (
    <form action={formAction} className="card space-y-4 p-6">
      {mode === "register" && (
        <div>
          <label className="label" htmlFor="name">
            Name
          </label>
          <input id="name" name="name" className="input" autoComplete="name" required />
        </div>
      )}
      <div>
        <label className="label" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className="input"
          autoComplete="email"
          required
        />
      </div>
      <div>
        <label className="label" htmlFor="password">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          className="input"
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          required
        />
      </div>

      {state.error && (
        <p className="border border-flux/50 bg-flux/10 px-3 py-2 text-sm text-flux">
          {state.error}
        </p>
      )}

      <button type="submit" disabled={pending} className="btn btn-acid w-full">
        {pending ? "…" : mode === "login" ? "Log in" : "Create account"}
      </button>

      <p className="text-center text-xs text-zinc-500">
        {mode === "login" ? (
          <>
            No account?{" "}
            <Link href="/register" className="text-acid hover:underline">
              Register
            </Link>
          </>
        ) : (
          <>
            Already have one?{" "}
            <Link href="/login" className="text-acid hover:underline">
              Log in
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
