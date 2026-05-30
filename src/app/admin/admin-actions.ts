"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { poundsToCents } from "@/lib/money";
import { saveSettings, type StoreSettings } from "@/lib/settings";

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/* ----------------------------- Products ----------------------------- */

export async function saveProductAction(formData: FormData) {
  await requireAdmin();

  const id = (formData.get("id") as string) || null;
  const name = (formData.get("name") as string).trim();
  const slug =
    ((formData.get("slug") as string) || "").trim() || slugify(name);

  const data = {
    name,
    slug,
    description: (formData.get("description") as string) ?? "",
    priceCents: poundsToCents(formData.get("price") as string),
    stock: parseInt((formData.get("stock") as string) || "0", 10),
    imageUrl: ((formData.get("imageUrl") as string) || "").trim() || null,
    active: formData.get("active") === "on",
    featured: formData.get("featured") === "on",
  };

  if (id) {
    await prisma.product.update({ where: { id }, data });
  } else {
    await prisma.product.create({ data });
  }

  revalidatePath("/admin/products");
  revalidatePath("/shop");
  redirect("/admin/products");
}

export async function deleteProductAction(formData: FormData) {
  await requireAdmin();
  const id = formData.get("id") as string;
  // Keep products referenced by orders; just deactivate those.
  const orderCount = await prisma.orderItem.count({ where: { productId: id } });
  if (orderCount > 0) {
    await prisma.product.update({ where: { id }, data: { active: false } });
  } else {
    await prisma.product.delete({ where: { id } });
  }
  revalidatePath("/admin/products");
  redirect("/admin/products");
}

/* ----------------------------- Discounts ----------------------------- */

export async function saveDiscountAction(formData: FormData) {
  await requireAdmin();

  const id = (formData.get("id") as string) || null;
  const expiresRaw = (formData.get("expiresAt") as string) || "";
  const maxUsesRaw = (formData.get("maxUses") as string) || "";

  const kind = (formData.get("kind") as string) === "FIXED" ? "FIXED" : "PERCENT";
  const value =
    kind === "FIXED"
      ? poundsToCents(formData.get("value") as string)
      : parseInt((formData.get("value") as string) || "0", 10);

  const data = {
    code: (formData.get("code") as string).trim().toUpperCase(),
    kind,
    value,
    minOrderCents: poundsToCents((formData.get("minOrder") as string) || "0"),
    maxUses: maxUsesRaw ? parseInt(maxUsesRaw, 10) : null,
    active: formData.get("active") === "on",
    expiresAt: expiresRaw ? new Date(expiresRaw) : null,
  };

  if (id) {
    await prisma.discountCode.update({ where: { id }, data });
  } else {
    await prisma.discountCode.create({ data });
  }

  revalidatePath("/admin/discounts");
  redirect("/admin/discounts");
}

export async function deleteDiscountAction(formData: FormData) {
  await requireAdmin();
  const id = formData.get("id") as string;
  const used = await prisma.order.count({ where: { discountCodeId: id } });
  if (used > 0) {
    await prisma.discountCode.update({ where: { id }, data: { active: false } });
  } else {
    await prisma.discountCode.delete({ where: { id } });
  }
  revalidatePath("/admin/discounts");
  redirect("/admin/discounts");
}

/* ----------------------------- Orders ----------------------------- */

export async function updateOrderAction(formData: FormData) {
  await requireAdmin();
  const id = formData.get("id") as string;
  await prisma.order.update({
    where: { id },
    data: {
      status: formData.get("status") as string,
      paymentStatus: formData.get("paymentStatus") as string,
    },
  });
  revalidatePath(`/admin/orders/${id}`);
  revalidatePath("/admin/orders");
}

/* ----------------------------- Settings ----------------------------- */

export async function updateSettingsAction(formData: FormData) {
  await requireAdmin();
  const partial: Partial<StoreSettings> = {
    storeName: formData.get("storeName") as string,
    storeTagline: formData.get("storeTagline") as string,
    shippingCents: poundsToCents(formData.get("shipping") as string),
    cryptoDiscountPercent: parseInt(
      (formData.get("cryptoDiscountPercent") as string) || "0",
      10
    ),
    cryptoWalletBtc: formData.get("cryptoWalletBtc") as string,
    cryptoWalletEth: formData.get("cryptoWalletEth") as string,
    bankAccountName: formData.get("bankAccountName") as string,
    bankSortCode: formData.get("bankSortCode") as string,
    bankAccountNumber: formData.get("bankAccountNumber") as string,
  };
  await saveSettings(partial);
  revalidatePath("/admin/settings");
  revalidatePath("/", "layout");
}
