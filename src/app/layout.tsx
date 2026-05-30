import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JR PEPS — Demo Store",
  description: "A dark, edgy sample e-commerce storefront with admin dashboard.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="grain min-h-screen">{children}</body>
    </html>
  );
}
