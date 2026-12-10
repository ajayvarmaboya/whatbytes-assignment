import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";
import { CartHydration } from "@/components/CartHydration";

export const metadata: Metadata = {
  title: { default: "Logo | Product Listing", template: "%s | Logo" },
  description: "Browse everyday products, filter by category and price, and manage your shopping cart.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:p-3">Skip to content</a>
        <CartHydration />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
