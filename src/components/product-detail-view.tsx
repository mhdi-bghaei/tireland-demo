"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Car,
  Check,
  CheckCircle2,
  Droplets,
  Fuel,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  Volume2,
} from "lucide-react";
import { TireCard } from "@/components/tire-card";
import { useCart } from "@/context/cart-context";
import { SITE_INFO } from "@/data/site";
import { SEASON_LABELS } from "@/data/tires";
import { VEHICLES } from "@/data/vehicles";
import {
  formatToman,
  getDiscountPercent,
  toPersianDigits,
} from "@/lib/format";
import { assetPath } from "@/lib/paths";
import type { TireProduct, TireVariant } from "@/types/tire";

interface ProductDetailViewProps {
  product: TireProduct;
  related: TireProduct[];
}

export function ProductDetailView({ product, related }: ProductDetailViewProps) {
  const { addItem } = useCart();

  const rims = useMemo(
    () => Array.from(new Set(product.variants.map((v) => v.rim))).sort((a, b) => a - b),
    [product.variants]
  );

  const [selectedRim, setSelectedRim] = useState<number | "all">("all");
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    (product.variants.find((v) => v.stock > 0) ?? product.variants[0]).id
  );
  const [quantity, setQuantity] = useState<number>(4);
  const [heroAdded, setHeroAdded] = useState(false);
  const [rowAddedId, setRowAddedId] = useState<string | null>(null);

  const visibleVariants = useMemo(() => {
    if (selectedRim === "all") return product.variants;
    return product.variants.filter((v) => v.rim === selectedRim);
  }, [product.variants, selectedRim]);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ??
    visibleVariants[0] ??
    product.variants[0];

  const discountPct = selectedVariant.originalPrice
    ? getDiscountPercent(selectedVariant.originalPrice, selectedVariant.price)
    : 0;

  const compatibleVehicles = useMemo(
    () => VEHICLES.filter((v) => product.compatibleVehicles.includes(v.slug)),
    [product.compatibleVehicles]
  );

  const handleAddVariant = (variant: TireVariant, qty: number, source: "hero" | "row") => {
    if (variant.stock <= 0) return;
    addItem({
      variantId: variant.id,
      productId: product.id,
      slug: product.slug,
      title: product.title,
      brand: product.brand,
      size: variant.size,
      loadSpeedIndex: variant.loadSpeedIndex,
      season: product.season,
      image: product.image,
      unitPrice: variant.price,
      dotYear: variant.dotYear,
      quantity: Math.min(qty, variant.stock, 8),
    });

    if (source === "hero") {
      setHeroAdded(true);
      setTimeout(() => setHeroAdded(false), 1800);
    } else {
      setRowAddedId(variant.id);
      setTimeout(() => setRowAddedId(null), 1600);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8 lg:py-12">
      {/* مسیر صفحه (Breadcrumb) */}
      <nav
        aria-label="مسیر صفحه"
        className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-fg-muted"
      >
        <Link href="/" className="transition hover:text-accent">
          خانه
        </Link>
        <span>/</span>
        <Link href="/tires/" className="transition hover:text-accent">
          فروشگاه لاستیک
        </Link>
        <span>/</span>
        <Link
          href={`/tires/?brand=${encodeURIComponent(product.brand)}`}
          className="transition hover:text-accent"
        >
          {product.brand}
        </Link>
        <span>/</span>
        <span className="text-fg">{product.model}</span>
      </nav>

      {/* بخش اصلی بالا: گالری + خلاصه انتخاب */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* تصویر محصول */}
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-b from-surface to-surface-elevated p-8 dark:from-[#232833] dark:to-[#161920]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.22),transparent_68%)] opacity-0 dark:opacity-100" />

            <div className="absolute top-4 right-4 z-10 flex flex-wrap gap-2">
              <span className="rounded-full bg-panel-dark px-3 py-1 text-xs font-bold text-white">
                {SEASON_LABELS[product.season]}
              </span>
              {discountPct > 0 && (
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-black text-white">
                  {toPersianDigits(discountPct)}٪ تخفیف
                </span>
              )}
            </div>

            <img
              src={assetPath(product.image)}
              alt={product.title}
              width={560}
              height={560}
              fetchPriority="high"
              className="relative z-[1] mx-auto aspect-square w-full max-w-[420px] object-contain"
            />
          </div>

          {/* برچسب عملکرد تایر */}
          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="flex flex-col items-center gap-1.5 rounded-2xl border border-border bg-surface p-3 text-center">
              <Fuel className="h-5 w-5 text-accent" />
              <span className="text-[11px] text-fg-muted">مصرف سوخت</span>
              <span className="text-base font-black text-fg">
                رده {product.fuelGrade}
              </span>
            </div>
            <div className="flex flex-col items-center gap-1.5 rounded-2xl border border-border bg-surface p-3 text-center">
              <Droplets className="h-5 w-5 text-sky-500" />
              <span className="text-[11px] text-fg-muted">چسبندگی خیس</span>
              <span className="text-base font-black text-fg">
                رده {product.wetGripGrade}
              </span>
            </div>
            <div className="flex flex-col items-center gap-1.5 rounded-2xl border border-border bg-surface p-3 text-center">
              <Volume2 className="h-5 w-5 text-fg-muted" />
              <span className="text-[11px] text-fg-muted">صدای حرکت</span>
              <span className="text-base font-black text-fg">
                {toPersianDigits(product.noiseDb)} dB
              </span>
            </div>
          </div>
        </div>

        {/* اطلاعات و خرید */}
        <div className="flex flex-col space-y-6 lg:col-span-7">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
              <span className="rounded-lg bg-accent-soft px-2.5 py-1 text-accent">
                {product.brand} ({product.brandEn})
              </span>
              <span className="text-fg-muted">کشور سازنده: {product.country}</span>
              <span className="inline-flex items-center gap-1 text-fg">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                {toPersianDigits(product.rating)}
                <span className="font-normal text-fg-muted">
                  ({toPersianDigits(product.reviewCount)} دیدگاه نمایشی)
                </span>
              </span>
            </div>

            <h1 className="text-2xl font-black leading-[1.35] text-fg sm:text-3xl">
              {product.title}
            </h1>

            <p className="text-sm leading-8 text-fg-muted">
              {product.shortDescription}
            </p>
          </div>

          {/* باکس خرید سریع سایز انتخاب‌شده */}
          <div className="rounded-3xl border border-border bg-surface p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
              <div>
                <span className="text-xs font-bold text-fg-muted">
                  سایز انتخاب‌شده
                </span>
                <div className="mt-1 flex items-center gap-2">
                  <span dir="ltr" className="text-xl font-black text-fg">
                    {selectedVariant.size}
                  </span>
                  <span
                    dir="ltr"
                    className="rounded-lg bg-bg px-2 py-0.5 text-xs font-extrabold text-fg-muted border border-border"
                  >
                    {selectedVariant.loadSpeedIndex}
                  </span>
                  <span
                    dir="ltr"
                    className="rounded-lg bg-accent-soft px-2 py-0.5 text-xs font-extrabold text-accent"
                  >
                    DOT {selectedVariant.dotYear}
                  </span>
                </div>
              </div>

              <div className="text-start sm:text-end">
                {selectedVariant.originalPrice &&
                  selectedVariant.originalPrice > selectedVariant.price && (
                    <div className="text-xs text-fg-muted line-through">
                      {formatToman(selectedVariant.originalPrice)}
                    </div>
                  )}
                <div className="text-xl font-black text-accent sm:text-2xl">
                  {formatToman(selectedVariant.price)}
                </div>
                <div className="text-[11px] text-fg-muted">قیمت هر حلقه</div>
              </div>
            </div>

            {/* انتخاب تعداد + دکمه‌های سریع ۲ و ۴ حلقه */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-fg-muted">تعداد:</span>
                <div className="inline-flex h-11 items-center rounded-xl border border-border bg-bg p-1">
                  <button
                    type="button"
                    aria-label="کاهش تعداد"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-fg transition hover:bg-surface cursor-pointer"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-black text-fg">
                    {toPersianDigits(quantity)}
                  </span>
                  <button
                    type="button"
                    aria-label="افزایش تعداد"
                    onClick={() =>
                      setQuantity((q) => Math.min(8, selectedVariant.stock, q + 1))
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-fg transition hover:bg-surface cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex gap-1.5">
                  {[2, 4].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() =>
                        setQuantity(Math.min(preset, selectedVariant.stock || preset))
                      }
                      className={`h-9 rounded-lg border px-2.5 text-xs font-bold transition cursor-pointer ${
                        quantity === preset
                          ? "border-accent bg-accent-soft text-accent"
                          : "border-border bg-bg text-fg-muted hover:text-fg"
                      }`}
                    >
                      {toPersianDigits(preset)} حلقه
                    </button>
                  ))}
                </div>
              </div>

              <div className="text-xs font-bold text-fg-muted">
                مجموع ({toPersianDigits(quantity)} حلقه):{" "}
                <strong className="text-sm text-fg">
                  {formatToman(selectedVariant.price * quantity)}
                </strong>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                disabled={selectedVariant.stock <= 0}
                onClick={() => handleAddVariant(selectedVariant, quantity, "hero")}
                className={`inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl px-6 text-sm font-black text-white transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${
                  heroAdded
                    ? "bg-emerald-600"
                    : "bg-accent hover:bg-accent-hover shadow-lg shadow-accent/25"
                }`}
              >
                {heroAdded ? (
                  <>
                    <Check className="h-5 w-5" />
                    <span>به سبد خرید اضافه شد</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-5 w-5" />
                    <span>افزودن به سبد خرید</span>
                  </>
                )}
              </button>
              <Link
                href="/cart/"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border bg-bg px-5 text-sm font-bold text-fg transition hover:border-accent hover:text-accent"
              >
                <span>رفتن به سبد</span>
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-4 text-xs text-fg-muted">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-accent" />
                {product.warranty}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-accent" />
                ارسال رایگان برای خرید {toPersianDigits(SITE_INFO.freeShippingMinTires)} حلقه
              </span>
            </div>
          </div>

          {/* خودروهای سازگار */}
          {compatibleVehicles.length > 0 && (
            <div className="space-y-2.5">
              <h2 className="flex items-center gap-2 text-xs font-extrabold text-fg">
                <Car className="h-4 w-4 text-accent" />
                خودروهای سازگار شناخته‌شده
              </h2>
              <div className="flex flex-wrap gap-2">
                {compatibleVehicles.map((v) => (
                  <Link
                    key={v.slug}
                    href={`/tires/?vehicle=${encodeURIComponent(v.slug)}`}
                    className="rounded-xl border border-border bg-surface px-3 py-1.5 text-xs font-bold text-fg transition hover:border-accent hover:text-accent"
                  >
                    {v.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* جدول انتخاب سایز و قیمت (الهام‌گرفته از طرح اول) */}
      <section
        id="sizes"
        className="mt-12 rounded-3xl border border-border bg-surface p-5 sm:p-8"
      >
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-black text-fg sm:text-2xl">
              سایزهای موجود برای {product.brand} {product.model}
            </h2>
            <p className="mt-1 text-xs text-fg-muted sm:text-sm">
              بر اساس سایز رینگ فیلتر کن و روی هر ردیف برای انتخاب یا خرید مستقیم کلیک کن.
            </p>
          </div>

          {/* تب‌های رینگ */}
          <div className="flex flex-wrap gap-1.5 rounded-xl border border-border bg-bg p-1">
            <button
              type="button"
              onClick={() => setSelectedRim("all")}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                selectedRim === "all"
                  ? "bg-accent text-white"
                  : "text-fg-muted hover:text-fg"
              }`}
            >
              همه
            </button>
            {rims.map((r) => (
              <button
                key={r}
                type="button"
                dir="ltr"
                onClick={() => {
                  setSelectedRim(r);
                  const firstMatch = product.variants.find((v) => v.rim === r);
                  if (firstMatch && selectedVariant.rim !== r) {
                    setSelectedVariantId(firstMatch.id);
                  }
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-black transition cursor-pointer ${
                  selectedRim === r
                    ? "bg-accent text-white"
                    : "text-fg-muted hover:text-fg"
                }`}
              >
                R{r}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-border bg-bg">
          <table className="w-full min-w-[680px] text-right text-sm">
            <thead>
              <tr className="border-b border-border bg-surface text-xs font-extrabold text-fg-muted">
                <th className="px-4 py-3.5">سایز لاستیک</th>
                <th className="px-4 py-3.5">شاخص بار و سرعت</th>
                <th className="px-4 py-3.5">سال تولید (DOT)</th>
                <th className="px-4 py-3.5">موجودی</th>
                <th className="px-4 py-3.5">قیمت هر حلقه</th>
                <th className="px-4 py-3.5 text-center">خرید سریع</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {visibleVariants.map((variant) => {
                const isSelected = variant.id === selectedVariant.id;
                const isAdded = rowAddedId === variant.id;
                return (
                  <tr
                    key={variant.id}
                    onClick={() => setSelectedVariantId(variant.id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? "bg-accent-soft/60"
                        : "hover:bg-surface/70"
                    }`}
                  >
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`h-2.5 w-2.5 rounded-full ${
                            isSelected ? "bg-accent" : "bg-border"
                          }`}
                        />
                        <span dir="ltr" className="font-black text-fg">
                          {variant.size}
                        </span>
                      </div>
                    </td>
                    <td dir="ltr" className="px-4 py-4 text-end font-bold text-fg-muted">
                      {variant.loadSpeedIndex}
                    </td>
                    <td dir="ltr" className="px-4 py-4 text-end font-bold text-fg">
                      {variant.dotYear}
                    </td>
                    <td className="px-4 py-4">
                      {variant.stock > 6 ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                          موجود ({toPersianDigits(variant.stock)} حلقه)
                        </span>
                      ) : variant.stock > 0 ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-1 text-xs font-bold text-amber-600 dark:text-amber-400">
                          موجودی محدود ({toPersianDigits(variant.stock)})
                        </span>
                      ) : (
                        <span className="rounded-full bg-surface px-2.5 py-1 text-xs font-bold text-fg-muted">
                          ناموجود
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex flex-col">
                        {variant.originalPrice &&
                          variant.originalPrice > variant.price && (
                            <span className="text-[11px] text-fg-muted line-through">
                              {formatToman(variant.originalPrice)}
                            </span>
                          )}
                        <span className="font-black text-fg">
                          {formatToman(variant.price)}
                        </span>
                      </div>
                    </td>
                    <td
                      className="px-4 py-4 text-center"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        disabled={variant.stock <= 0}
                        onClick={() => handleAddVariant(variant, 2, "row")}
                        className={`inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-extrabold text-white transition cursor-pointer disabled:opacity-40 ${
                          isAdded
                            ? "bg-emerald-600"
                            : "bg-accent hover:bg-accent-hover"
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>اضافه شد</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="h-3.5 w-3.5" />
                            <span>افزودن ۲ حلقه</span>
                          </>
                        )}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* توضیحات تکمیلی و ویژگی‌ها */}
      <section className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-border bg-bg p-6 lg:col-span-7 sm:p-8">
          <h2 className="text-lg font-black text-fg">معرفی تخصصی</h2>
          <p className="mt-3 text-sm leading-8 text-fg-muted">
            {product.description}
          </p>
        </div>

        <div className="rounded-3xl border border-border bg-bg p-6 lg:col-span-5 sm:p-8">
          <h2 className="text-lg font-black text-fg">ویژگی‌های کلیدی</h2>
          <ul className="mt-4 space-y-3">
            {product.features.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2.5 text-sm leading-7 text-fg-muted"
              >
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* محصولات مرتبط */}
      {related.length > 0 && (
        <section className="mt-14">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="text-xl font-black text-fg sm:text-2xl">
              مدل‌های مشابه و پیشنهادی
            </h2>
            <Link
              href="/tires/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:underline sm:text-sm"
            >
              <span>همه محصولات</span>
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((tire) => (
              <TireCard key={tire.id} product={tire} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}