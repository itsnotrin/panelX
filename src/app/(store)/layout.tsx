import { CartProvider } from "@/lib/cart-context";
import { CartDrawer } from "@/components/CartDrawer";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getSettings } from "@/lib/settings";

export default async function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSettings();
  return (
    <CartProvider>
      <SiteHeader />
      <CartDrawer />
      <main className="min-h-[60vh]">{children}</main>
      <SiteFooter storeName={settings.storeName} />
    </CartProvider>
  );
}
