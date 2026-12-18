import { Suspense } from "react";
import type { Metadata } from "next";
import { TiresCatalog } from "@/components/tires-catalog";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "فروشگاه و کاتالوگ لاستیک",
  description: `فیلتر هوشمند لاستیک بر اساس خودرو، سایز رینگ، برند و فصل در ${SITE_INFO.name}. مقایسه قیمت، برچسب مصرف سوخت و سال تولید (DOT).`,
};

function CatalogFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 lg:px-8">
      <div className="h-10 w-64 animate-pulse rounded-xl bg-surface" />
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-96 animate-pulse rounded-2xl border border-border bg-surface"
          />
        ))}
      </div>
    </div>
  );
}

export default function TiresPage() {
  return (
    <Suspense fallback={<CatalogFallback />}>
      <TiresCatalog />
    </Suspense>
  );
}