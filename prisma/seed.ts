import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash("admin1234", 10);
  const userPassword = await bcrypt.hash("password123", 10);

  await prisma.user.upsert({
    where: { email: "admin@jrpeps.test" },
    update: {},
    create: {
      email: "admin@jrpeps.test",
      name: "Store Admin",
      passwordHash: adminPassword,
      role: "ADMIN",
    },
  });

  await prisma.user.upsert({
    where: { email: "demo@jrpeps.test" },
    update: {},
    create: {
      email: "demo@jrpeps.test",
      name: "Demo Customer",
      passwordHash: userPassword,
      role: "USER",
    },
  });

  await prisma.product.upsert({
    where: { slug: "test-product" },
    update: {},
    create: {
      slug: "test-product",
      name: "Test Product",
      description:
        "A placeholder catalogue item used to demo the storefront. Swap it out from the admin panel — set the name, price, stock and image to whatever you actually sell. This single SKU is here purely so the cart, checkout and order flow have something to work with.",
      priceCents: 2500,
      stock: 100,
      imageUrl: null,
      active: true,
      featured: true,
    },
  });

  await prisma.discountCode.upsert({
    where: { code: "WELCOME10" },
    update: {},
    create: {
      code: "WELCOME10",
      kind: "PERCENT",
      value: 10,
      minOrderCents: 0,
      maxUses: null,
      active: true,
    },
  });

  const defaults: Record<string, string> = {
    storeName: "JR PEPS",
    storeTagline: "Lab-grade gear. Loud packaging. Zero filler.",
    shippingCents: "1000",
    cryptoDiscountPercent: "5",
    cryptoWalletBtc: "bc1qexamplewalletaddressdonotsend0000000000",
    cryptoWalletEth: "0xExampleWalletAddressDoNotSend0000000000",
    bankAccountName: "JR PEPS LTD",
    bankSortCode: "00-00-00",
    bankAccountNumber: "00000000",
  };
  for (const [key, value] of Object.entries(defaults)) {
    await prisma.setting.upsert({
      where: { key },
      create: { key, value },
      update: {},
    });
  }

  console.log("Seed complete.");
  console.log("  Admin login: admin@jrpeps.test / admin1234");
  console.log("  Demo login:  demo@jrpeps.test / password123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
