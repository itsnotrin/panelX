"use server";

import { z } from "zod";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { evaluateDiscount } from "@/lib/discount";
import { getSettings } from "@/lib/settings";
import { createOrder, type CartLine } from "@/lib/orders";

const lineSchema = z.object({
  productId: z.string().min(1),
  qty: z.number().int().positive(),
});

/** Re-prices a cart from the DB and returns an authoritative quote. */
export async function quoteAction(input: {
  items: CartLine[];
  discountCode?: string | null;
  paymentMethod: "CRYPTO" | "BANK";
}) {
  const items = z.array(lineSchema).parse(input.items);
  const settings = await getSettings();

  const products = await prisma.product.findMany({
    where: { id: { in: items.map((i) => i.productId) }, active: true },
  });
  const byId = new Map(products.map((p) => [p.id, p]));

  let subtotalCents = 0;
  for (const line of items) {
    const p = byId.get(line.productId);
    if (p) subtotalCents += p.priceCents * line.qty;
  }

  let discountCents = 0;
  let discountMessage: string | null = null;
  let discountValid = false;

  if (input.discountCode?.trim()) {
    const code = await prisma.discountCode.findUnique({
      where: { code: input.discountCode.trim().toUpperCase() },
    });
    const result = evaluateDiscount(code, subtotalCents);
    if (result.ok) {
      discountCents = result.discountCents;
      discountValid = true;
      discountMessage = `Code applied — ${(discountCents / 100).toFixed(2)} off`;
    } else {
      discountMessage = result.reason;
    }
  }

  let cryptoDiscountCents = 0;
  if (input.paymentMethod === "CRYPTO" && settings.cryptoDiscountPercent > 0) {
    cryptoDiscountCents = Math.round(
      (subtotalCents * settings.cryptoDiscountPercent) / 100
    );
  }

  const totalDiscount = Math.min(subtotalCents, discountCents + cryptoDiscountCents);
  const shippingCents = settings.shippingCents;
  const totalCents = Math.max(0, subtotalCents - totalDiscount) + shippingCents;

  return {
    subtotalCents,
    discountCents,
    cryptoDiscountCents,
    cryptoDiscountPercent: settings.cryptoDiscountPercent,
    shippingCents,
    totalCents,
    discountValid,
    discountMessage,
  };
}

const orderSchema = z.object({
  items: z.array(lineSchema).min(1),
  email: z.string().email(),
  shippingName: z.string().min(1),
  address: z.string().min(1),
  city: z.string().min(1),
  postcode: z.string().min(1),
  paymentMethod: z.enum(["CRYPTO", "BANK"]),
  discountCode: z.string().nullable().optional(),
  notes: z.string().nullable().optional(),
});

export async function placeOrderAction(
  input: z.infer<typeof orderSchema>
): Promise<{ ok: true; number: string } | { ok: false; error: string }> {
  const parsed = orderSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid order." };
  }

  const session = await getSession();
  return createOrder({ ...parsed.data, userId: session?.id ?? null });
}
