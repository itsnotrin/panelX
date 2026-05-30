import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { DiscountForm } from "@/components/admin/DiscountForm";

export const dynamic = "force-dynamic";

export default async function EditDiscountPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const code = await prisma.discountCode.findUnique({ where: { id } });
  if (!code) notFound();
  return <DiscountForm code={code} />;
}
