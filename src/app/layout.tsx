// src/app/layout.tsx
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/theme-provider";
import { CartProvider } from "@/context/cart-context";
import { SITE_INFO } from "@/data/site";
import { SITE_URL, assetPath } from "@/lib/paths";
import "./globals.css";

const vazirmatn = localFont({
  src: "./fonts/Vazirmatn[wght].woff2",
  variable: "--font-vazirmatn",
  display: "swap",
  weight: "100 900",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0d10" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_INFO.name} | خرید تخصصی لاستیک خودرو`,
    template: `%s | ${SITE_INFO.name}`,
  },
  description: SITE_INFO.description,
  keywords: [
    "خرید لاستیک",
    "لاستیک خودرو",
    "قیمت لاستیک",
    "میشلن",
    "پیرلی",
    "هانکوک",
    "کومهو",
    "بارز",
    "کویر تایر",
    "یزد تایر",
    "تایرلند",
  ],
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: SITE_INFO.name,
    title: `${SITE_INFO.name} | ${SITE_INFO.tagline}`,
    description: SITE_INFO.description,
    images: [{ url: assetPath("/images/about-stack.webp"), width: 1200, height: 900 }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const storeJsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoPartsStore",
    name: `${SITE_INFO.name} (${SITE_INFO.nameEn})`,
    description: SITE_INFO.description,
    url: SITE_URL,
    telephone: "+98-21-91025410",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressCountry: "IR",
      addressLocality: "Tehran",
    },
  };

  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable} suppressHydrationWarning>
      <body className="min-h-screen font-sans antialiased bg-bg text-fg">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(storeJsonLd) }}
        />
        <ThemeProvider>
          <CartProvider>
            <div className="flex min-h-screen flex-col">
              <SiteHeader />
                <main className="flex-1">{children}</main>
              <SiteFooter />
            </div>
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}