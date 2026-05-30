import { prisma } from "./db";

export type StoreSettings = {
  storeName: string;
  storeTagline: string;
  shippingCents: number;
  cryptoDiscountPercent: number; // auto discount applied when paying with crypto
  cryptoWalletBtc: string;
  cryptoWalletEth: string;
  bankAccountName: string;
  bankSortCode: string;
  bankAccountNumber: string;
};

export const DEFAULT_SETTINGS: StoreSettings = {
  storeName: "JR PEPS",
  storeTagline: "Lab-grade gear. Loud packaging. Zero filler.",
  shippingCents: 1000,
  cryptoDiscountPercent: 5,
  cryptoWalletBtc: "bc1qexamplewalletaddressdonotsend0000000000",
  cryptoWalletEth: "0xExampleWalletAddressDoNotSend0000000000",
  bankAccountName: "JR PEPS LTD",
  bankSortCode: "00-00-00",
  bankAccountNumber: "00000000",
};

/** Load all settings, falling back to defaults for any missing keys. */
export async function getSettings(): Promise<StoreSettings> {
  const rows = await prisma.setting.findMany();
  const map = new Map(rows.map((r) => [r.key, r.value]));
  const get = (k: keyof StoreSettings) => map.get(k);

  return {
    storeName: get("storeName") ?? DEFAULT_SETTINGS.storeName,
    storeTagline: get("storeTagline") ?? DEFAULT_SETTINGS.storeTagline,
    shippingCents: numberOr(get("shippingCents"), DEFAULT_SETTINGS.shippingCents),
    cryptoDiscountPercent: numberOr(
      get("cryptoDiscountPercent"),
      DEFAULT_SETTINGS.cryptoDiscountPercent
    ),
    cryptoWalletBtc: get("cryptoWalletBtc") ?? DEFAULT_SETTINGS.cryptoWalletBtc,
    cryptoWalletEth: get("cryptoWalletEth") ?? DEFAULT_SETTINGS.cryptoWalletEth,
    bankAccountName: get("bankAccountName") ?? DEFAULT_SETTINGS.bankAccountName,
    bankSortCode: get("bankSortCode") ?? DEFAULT_SETTINGS.bankSortCode,
    bankAccountNumber:
      get("bankAccountNumber") ?? DEFAULT_SETTINGS.bankAccountNumber,
  };
}

export async function saveSettings(partial: Partial<StoreSettings>): Promise<void> {
  const entries = Object.entries(partial);
  await Promise.all(
    entries.map(([key, value]) =>
      prisma.setting.upsert({
        where: { key },
        create: { key, value: String(value) },
        update: { value: String(value) },
      })
    )
  );
}

function numberOr(value: string | undefined, fallback: number): number {
  if (value == null) return fallback;
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}
