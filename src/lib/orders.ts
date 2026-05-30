import { prisma } from "./db";
import { evaluateDiscount } from "./discount";
import { getSettings } from "./settings";

export type CartLine = { productId: string; qty: number };

export type CreateOrderInput = {
  items: CartLine[];
  email: string;
  shippingName: string;
  address: string;
  city: string;
  postcode: string;
  paymentMethod: "CRYPTO" | "BANK";
  discountCode?: string | null;
  notes?: string | null;
  userId?: string | null;
};

export type CreateOrderResult =
  | { ok: true; number: string }
  | { ok: false; error: string };

function genOrderNumber(): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `JR-${stamp}${rand}`;
}

/**
 * Create an order. All pricing, stock checks and discounts are recomputed from
 * the database here — the client only supplies product IDs and quantities.
 */
export async function createOrder(
  input: CreateOrderInput
): Promise<CreateOrderResult> {
  const cleanItems = input.items.filter((i) => i.qty > 0);
  if (cleanItems.length === 0) return { ok: false, error: "Your cart is empty." };

  const settings = await getSettings();

  try {
    const number = await prisma.$transaction(async (tx) => {
      const products = await tx.product.findMany({
        where: { id: { in: cleanItems.map((i) => i.productId) }, active: true },
      });
      const byId = new Map(products.map((p) => [p.id, p]));

      let subtotalCents = 0;
      const orderItems = cleanItems.map((line) => {
        const product = byId.get(line.productId);
        if (!product) throw new Error("A product in your cart is unavailable.");
        if (product.stock < line.qty) {
          throw new Error(`"${product.name}" only has ${product.stock} in stock.`);
        }
        subtotalCents += product.priceCents * line.qty;
        return {
          productId: product.id,
          nameSnapshot: product.name,
          unitPriceCents: product.priceCents,
          qty: line.qty,
        };
      });

      // Discount code (optional).
      let discountCents = 0;
      let discountCodeId: string | null = null;
      if (input.discountCode) {
        const code = await tx.discountCode.findUnique({
          where: { code: input.discountCode.trim().toUpperCase() },
        });
        const result = evaluateDiscount(code, subtotalCents);
        if (!result.ok) throw new Error(result.reason);
        discountCents = result.discountCents;
        discountCodeId = result.code.id;
      }

      // Auto crypto discount (stacks on top of any code, applied to subtotal).
      if (input.paymentMethod === "CRYPTO" && settings.cryptoDiscountPercent > 0) {
        const cryptoCut = Math.round(
          (subtotalCents * settings.cryptoDiscountPercent) / 100
        );
        discountCents = Math.min(subtotalCents, discountCents + cryptoCut);
      }

      const shippingCents = settings.shippingCents;
      const totalCents = Math.max(0, subtotalCents - discountCents) + shippingCents;

      // Decrement stock.
      for (const item of orderItems) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.qty } },
        });
      }

      // Increment discount usage.
      if (discountCodeId) {
        await tx.discountCode.update({
          where: { id: discountCodeId },
          data: { uses: { increment: 1 } },
        });
      }

      const order = await tx.order.create({
        data: {
          number: genOrderNumber(),
          userId: input.userId ?? null,
          email: input.email,
          shippingName: input.shippingName,
          address: input.address,
          city: input.city,
          postcode: input.postcode,
          paymentMethod: input.paymentMethod,
          status: "PENDING",
          paymentStatus: "AWAITING",
          subtotalCents,
          discountCents,
          shippingCents,
          totalCents,
          discountCodeId,
          notes: input.notes ?? null,
          items: { create: orderItems },
        },
      });

      return order.number;
    });

    return { ok: true, number };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Could not place order.",
    };
  }
}
