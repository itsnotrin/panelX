import type { DiscountCode } from "@prisma/client";

export type DiscountResult =
  | { ok: true; code: DiscountCode; discountCents: number }
  | { ok: false; reason: string };

/**
 * Validate a discount code against a subtotal and compute the discount amount.
 * Pure function — no DB writes. The `uses` counter is incremented at order time.
 */
export function evaluateDiscount(
  code: DiscountCode | null,
  subtotalCents: number
): DiscountResult {
  if (!code) return { ok: false, reason: "Code not found." };
  if (!code.active) return { ok: false, reason: "This code is no longer active." };
  if (code.expiresAt && code.expiresAt.getTime() < Date.now()) {
    return { ok: false, reason: "This code has expired." };
  }
  if (code.maxUses != null && code.uses >= code.maxUses) {
    return { ok: false, reason: "This code has reached its usage limit." };
  }
  if (subtotalCents < code.minOrderCents) {
    return {
      ok: false,
      reason: `Spend at least ${(code.minOrderCents / 100).toFixed(
        2
      )} to use this code.`,
    };
  }

  let discountCents: number;
  if (code.kind === "PERCENT") {
    discountCents = Math.round((subtotalCents * code.value) / 100);
  } else {
    discountCents = code.value;
  }
  // Never discount below zero.
  discountCents = Math.min(discountCents, subtotalCents);

  return { ok: true, code, discountCents };
}
