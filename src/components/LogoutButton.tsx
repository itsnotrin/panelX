"use client";

import { logoutAction } from "@/app/(store)/auth-actions";

export function LogoutButton() {
  return (
    <form action={logoutAction}>
      <button type="submit" className="btn btn-ghost">
        Log out
      </button>
    </form>
  );
}
