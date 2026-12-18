"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Droplets, Fuel, ShoppingBag, Star, Volume2 } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { SEASON_LABELS, getLowestPrice } from "@/data/tires";
import {
  formatToman,
  getDiscountPercent,
  toPersianDigits,
} from "@/lib/format";
import { assetPath } from "@/lib/paths";
import type { TireProduct } from "@/types/tire";

interface TireCardProps {
  product: TireProduct;
}

export function TireCard({ product }: TireCardProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const lowest = getLowestPrice(product);
  const discountPct = lowest.originalPrice
    ? getDiscountPercent(lowest.originalPrice, lowest.price)
    : 0;
  const defaultVariant =
    product.variants.find((v) => v.stock > 0) ?? product.variants[0];

  const handleQuickAdd = () => {
    addItem({
      variantId: defaultVariant.id,
      productId: product.id,
      slug: product.slug,
      title: product.title,
      brand: product.brand,
      size: defaultVariant.size,
      loadSpeedIndex: defaultVariant.loadSpeedIndex,
      season: product.season,
      image: product.image,
      unitPrice: defaultVariant.price,
      dotYear: defaultVariant.dotYear,
      quantity: 1,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-bg transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/30">
      {/* قاب تصویر محصول با نورپردازی نرم برای دید بهتر تایر مشکی در تم دارک */}
      <Link
        href={`/tires/${product.slug}/`}
        className="relative block aspect-square overflow-hidden bg-gradient-to-b from-surface to-surface-elevated p-5 dark:from-[#232833] dark:to-[#161920]"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.22),transparent_68%)] opacity-0 transition-opacity dark:opacity-100" />

        {/* بج فصل و تخفیف */}
        <div className="absolute top-3 right-3 z-10 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-panel-dark/90 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
            {SEASON_LABELS[product.season]}
          </span>
          {discountPct > 0 && (
            <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-black text-white">
              {toPersianDigits(discountPct)}٪ تخفیف
            </span>
          )}
        </div>

        {/* بج سال تولید */}
        <span
          dir="ltr"
          className="absolute bottom-3 left-3 z-10 rounded-lg border border-border/80 bg-bg/90 px-2 py-0.5 text-[10px] font-bold text-fg backdrop-blur-sm"
        >
          DOT {defaultVariant.dotYear}
        </span>

        <img
          src={assetPath(product.image)}
          alt={product.title}
          width={420}
          height={420}
          loading="lazy"
          className="relative z-[1] h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      {/* اطلاعات محصول */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-xs text-fg-muted">
          <span className="font-bold text-accent">{product.brand}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-fg">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {toPersianDigits(product.rating)}
            <span className="text-fg-muted font-normal">
              ({toPersianDigits(product.reviewCount)})
            </span>
          </span>
        </div>

        <Link
          href={`/tires/${product.slug}/`}
          className="mt-2 line-clamp-2 min-h-[2.75rem] text-sm font-extrabold leading-6 text-fg transition-colors group-hover:text-accent"
        >
          {product.title}
        </Link>

        {/* مینی برچسب عملکرد اروپا */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-fg-muted">
          <span className="inline-flex items-center gap-1 rounded-md bg-surface px-2 py-1">
            <Fuel className="h-3 w-3 text-accent" />
            سوخت {product.fuelGrade}
          </span>
          <span className="inline-flex items-center gap-1 rounded-md bg-surface px-2 py-1">
            <Droplets className="h-3 w-3 text-sky-500" />
            خیس {product.wetGripGrade}
          </span>
          <span className="inline-flex items-center gap-1 rounded-md bg-surface px-2 py-1">
            <Volume2 className="h-3 w-3 text-fg-muted" />
            {toPersianDigits(product.noiseDb)} dB
          </span>
        </div>

        <p className="mt-2.5 text-xs text-fg-muted">
          {toPersianDigits(product.variants.length)} سایز موجود • شروع از{" "}
          <span dir="ltr" className="font-bold text-fg">
            {defaultVariant.size}
          </span>
        </p>

        {/* قیمت و دکمه خرید */}
        <div className="mt-auto pt-4">
          <div className="flex items-end justify-between gap-2 border-t border-border pt-3">
            <div className="flex flex-col">
              {lowest.originalPrice && lowest.originalPrice > lowest.price ? (
                <span className="text-[11px] text-fg-muted line-through">
                  {formatToman(lowest.originalPrice)}
                </span>
              ) : (
                <span className="text-[11px] text-fg-muted">شروع قیمت هر حلقه</span>
              )}
              <span className="text-sm font-black text-fg sm:text-[15px]">
                {formatToman(lowest.price)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleQuickAdd}
              className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl px-3.5 text-xs font-bold transition-all cursor-pointer ${
                added
                  ? "bg-emerald-600 text-white"
                  : "bg-accent text-white hover:bg-accent-hover"
              }`}
              title={`افزودن سایز ${defaultVariant.size} به سبد خرید`}
            >
              {added ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>اضافه شد</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" />
                  <span>افزودن</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}