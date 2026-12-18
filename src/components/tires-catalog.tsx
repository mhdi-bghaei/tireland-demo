"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Car,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { TireCard } from "@/components/tire-card";
import {
  ALL_BRANDS,
  ALL_RIMS,
  ALL_SIZES,
  SEASON_LABELS,
  TIRES,
  getLowestPrice,
} from "@/data/tires";
import { VEHICLES } from "@/data/vehicles";
import { getDiscountPercent, toPersianDigits } from "@/lib/format";
import type { TireCategory, TireSeason } from "@/types/tire";

type SortKey = "popular" | "price-asc" | "price-desc" | "rating" | "discount";

const CATEGORY_LABELS: Record<TireCategory, string> = {
  passenger: "سواری شهری",
  sport: "اسپرت و سریع",
  suv: "کراس‌اوور و SUV",
};

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "popular", label: "پرفروش‌ترین و محبوب" },
  { value: "price-asc", label: "ارزان‌ترین" },
  { value: "price-desc", label: "گران‌ترین" },
  { value: "rating", label: "بیشترین امتیاز" },
  { value: "discount", label: "بیشترین تخفیف" },
];

function toEnglishDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}

export function TiresCatalog() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const lastSentQRef = useRef<string | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const q = searchParams.get("q") ?? "";
  const brand = searchParams.get("brand") ?? "";
  const season = (searchParams.get("season") ?? "") as TireSeason | "";
  const category = (searchParams.get("category") ?? "") as TireCategory | "";
  const size = searchParams.get("size") ?? "";
  const rim = searchParams.get("rim") ?? "";
  const vehicle = searchParams.get("vehicle") ?? "";
  const sort = (searchParams.get("sort") ?? "popular") as SortKey;

  useEffect(() => {
    if (searchInputRef.current && q !== lastSentQRef.current) {
      searchInputRef.current.value = q;
    }
    lastSentQRef.current = q;
  }, [q]);

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  const updateParams = (updates: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (!value || value === "all" || (key === "sort" && value === "popular")) {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    }
    const qs = next.toString();
    router.replace(qs ? `/tires/?${qs}` : "/tires/", { scroll: false });
  };

  const handleSearchChange = (value: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      const trimmed = value.trim();
      lastSentQRef.current = trimmed;
      updateParams({ q: trimmed || null });
    }, 300);
  };

  const resetAll = () => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    lastSentQRef.current = "";
    if (searchInputRef.current) searchInputRef.current.value = "";
    router.replace("/tires/", { scroll: false });
  };

  const selectedVehicle = useMemo(
    () => VEHICLES.find((v) => v.slug === vehicle),
    [vehicle]
  );

  const filteredTires = useMemo(() => {
    const normQ = toEnglishDigits(q).trim().toLowerCase();

    const list = TIRES.filter((tire) => {
      if (brand && tire.brand !== brand) return false;
      if (season && tire.season !== season) return false;
      if (category && tire.category !== category) return false;
      if (vehicle && !tire.compatibleVehicles.includes(vehicle)) return false;

      if (size && !tire.variants.some((v) => v.size === size)) return false;
      if (rim && !tire.variants.some((v) => String(v.rim) === rim)) return false;

      if (normQ) {
        const haystack = [
          tire.title,
          tire.brand,
          tire.brandEn,
          tire.model,
          tire.country,
          tire.shortDescription,
          SEASON_LABELS[tire.season],
          ...tire.variants.map((v) => `${v.size} R${v.rim} ${v.loadSpeedIndex}`),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(normQ)) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sort === "price-asc") {
        return getLowestPrice(a).price - getLowestPrice(b).price;
      }
      if (sort === "price-desc") {
        return getLowestPrice(b).price - getLowestPrice(a).price;
      }
      if (sort === "rating") {
        return b.rating - a.rating || b.reviewCount - a.reviewCount;
      }
      if (sort === "discount") {
        const la = getLowestPrice(a);
        const lb = getLowestPrice(b);
        const da = la.originalPrice ? getDiscountPercent(la.originalPrice, la.price) : 0;
        const db = lb.originalPrice ? getDiscountPercent(lb.originalPrice, lb.price) : 0;
        return db - da;
      }
      return (
        Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller)) ||
        b.reviewCount - a.reviewCount
      );
    });
  }, [q, brand, season, category, size, rim, vehicle, sort]);

  const activeChips: { key: string; label: string }[] = [];
  if (q) activeChips.push({ key: "q", label: `جست‌وجو: ${q}` });
  if (selectedVehicle) activeChips.push({ key: "vehicle", label: `خودرو: ${selectedVehicle.name}` });
  if (brand) activeChips.push({ key: "brand", label: `برند: ${brand}` });
  if (season && SEASON_LABELS[season]) {
    activeChips.push({ key: "season", label: `فصل: ${SEASON_LABELS[season]}` });
  }
  if (category && CATEGORY_LABELS[category]) {
    activeChips.push({ key: "category", label: `کاربری: ${CATEGORY_LABELS[category]}` });
  }
  if (size) activeChips.push({ key: "size", label: `سایز: ${size}` });
  if (rim) activeChips.push({ key: "rim", label: `رینگ: R${rim}` });

  const filtersContent = (
    <div className="space-y-6">
      {/* خودرو */}
      <div className="space-y-2.5">
        <label
          htmlFor="filter-vehicle"
          className="flex items-center gap-2 text-xs font-extrabold text-fg"
        >
          <Car className="h-4 w-4 text-accent" />
          انتخاب بر اساس خودرو
        </label>
        <select
          id="filter-vehicle"
          value={vehicle}
          onChange={(e) => updateParams({ vehicle: e.target.value || null })}
          className="h-11 w-full rounded-xl border border-border bg-bg px-3 text-xs font-bold text-fg outline-none transition focus:border-accent"
        >
          <option value="">همه خودروها</option>
          {VEHICLES.map((v) => (
            <option key={v.slug} value={v.slug}>
              {v.name} ({v.factorySize})
            </option>
          ))}
        </select>
      </div>

      {/* فصل */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-extrabold text-fg">فصل کاربری</h3>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(SEASON_LABELS) as TireSeason[]).map((key) => {
            const active = season === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => updateParams({ season: active ? null : key })}
                className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  active
                    ? "border-accent bg-accent text-white"
                    : "border-border bg-bg text-fg-muted hover:border-accent hover:text-fg"
                }`}
              >
                {SEASON_LABELS[key]}
              </button>
            );
          })}
        </div>
      </div>

      {/* قطر رینگ */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-extrabold text-fg">قطر رینگ</h3>
        <div className="flex flex-wrap gap-2">
          {ALL_RIMS.map((r) => {
            const active = rim === String(r);
            return (
              <button
                key={r}
                type="button"
                dir="ltr"
                onClick={() => updateParams({ rim: active ? null : String(r), size: null })}
                className={`rounded-xl border px-3 py-1.5 text-xs font-black transition cursor-pointer ${
                  active
                    ? "border-accent bg-accent text-white"
                    : "border-border bg-bg text-fg-muted hover:border-accent hover:text-fg"
                }`}
              >
                R{r}
              </button>
            );
          })}
        </div>
      </div>

      {/* سایز دقیق */}
      <div className="space-y-2.5">
        <label htmlFor="filter-size" className="block text-xs font-extrabold text-fg">
          سایز دقیق لاستیک
        </label>
        <select
          id="filter-size"
          value={size}
          dir="ltr"
          onChange={(e) => updateParams({ size: e.target.value || null, rim: null })}
          className="h-11 w-full rounded-xl border border-border bg-bg px-3 text-xs font-bold text-fg outline-none transition focus:border-accent"
        >
          <option value="">همه سایزها</option>
          {ALL_SIZES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* برند */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-extrabold text-fg">برند سازنده</h3>
        <div className="grid grid-cols-2 gap-2">
          {ALL_BRANDS.map((b) => {
            const active = brand === b;
            return (
              <button
                key={b}
                type="button"
                onClick={() => updateParams({ brand: active ? null : b })}
                className={`rounded-xl border px-2.5 py-2 text-xs font-bold transition cursor-pointer ${
                  active
                    ? "border-accent bg-accent-soft text-accent"
                    : "border-border bg-bg text-fg-muted hover:border-accent hover:text-fg"
                }`}
              >
                {b}
              </button>
            );
          })}
        </div>
      </div>

      {/* نوع کاربری */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-extrabold text-fg">کلاس خودرو</h3>
        <div className="flex flex-col gap-1.5">
          {(Object.keys(CATEGORY_LABELS) as TireCategory[]).map((key) => {
            const active = category === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => updateParams({ category: active ? null : key })}
                className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-bold transition cursor-pointer ${
                  active
                    ? "border-accent bg-accent-soft text-accent"
                    : "border-border bg-bg text-fg-muted hover:border-accent hover:text-fg"
                }`}
              >
                <span>{CATEGORY_LABELS[key]}</span>
                {active && <span className="h-2 w-2 rounded-full bg-accent" />}
              </button>
            );
          })}
        </div>
      </div>

      {activeChips.length > 0 && (
        <button
          type="button"
          onClick={resetAll}
          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-border bg-bg text-xs font-bold text-fg-muted transition hover:border-accent hover:text-accent cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>پاک‌سازی همه فیلترها</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8 lg:py-14">
      {/* عنوان و جست‌وجو */}
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-border pb-6 lg:flex-row lg:items-end">
        <div>
          <span className="text-xs font-extrabold text-accent">
            کاتالوگ تخصصی تایرلند
          </span>
          <h1 className="mt-1 text-3xl font-black text-fg sm:text-4xl">
            فروشگاه لاستیک خودرو
          </h1>
          <p className="mt-2 text-sm text-fg-muted">
            مقایسه و انتخاب از میان {toPersianDigits(TIRES.length)} مدل منتخب با تاریخ تولید روز و ضمانت اصالت.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-fg-muted" />
            <input
              ref={searchInputRef}
              type="search"
              defaultValue={q}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="برند، مدل یا سایز (مثل 205/55)"
              aria-label="جست‌وجو در کاتالوگ لاستیک"
              className="h-11 w-full rounded-xl border border-border bg-surface pr-10 pl-4 text-xs font-bold text-fg outline-none transition focus:border-accent sm:text-sm"
            />
          </div>

          <select
            value={sort}
            onChange={(e) => updateParams({ sort: e.target.value })}
            aria-label="مرتب‌سازی محصولات"
            className="h-11 rounded-xl border border-border bg-surface px-3 text-xs font-bold text-fg outline-none transition focus:border-accent sm:text-sm"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                مرتب‌سازی: {opt.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 text-xs font-extrabold text-fg transition hover:border-accent lg:hidden cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4 text-accent" />
            <span>فیلترها</span>
            {activeChips.length > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-[11px] font-black text-white">
                {toPersianDigits(activeChips.length)}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* چیپ‌های فیلتر فعال + شمارنده */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-fg-muted">
            نمایش{" "}
            <strong className="text-fg">
              {toPersianDigits(filteredTires.length)}
            </strong>{" "}
            مدل
          </span>
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={() => {
                if (chip.key === "q") {
                  lastSentQRef.current = "";
                  if (searchInputRef.current) searchInputRef.current.value = "";
                }
                updateParams({ [chip.key]: null });
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-xs font-bold text-accent transition hover:bg-accent hover:text-white cursor-pointer"
            >
              <span>{chip.label}</span>
              <X className="h-3.5 w-3.5" />
            </button>
          ))}
        </div>

        {activeChips.length > 0 && (
          <button
            type="button"
            onClick={resetAll}
            className="text-xs font-bold text-fg-muted underline-offset-4 hover:text-accent hover:underline cursor-pointer"
          >
            حذف همه فیلترها
          </button>
        )}
      </div>

      {/* بدنه اصلی: سایدبار فیلتر + گرید محصولات */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-28 rounded-3xl border border-border bg-surface p-5">
            <div className="mb-5 flex items-center gap-2 border-b border-border pb-3 text-sm font-black text-fg">
              <SlidersHorizontal className="h-4 w-4 text-accent" />
              <span>فیلترهای تخصصی</span>
            </div>
            {filtersContent}
          </div>
        </aside>

        <div className="lg:col-span-9">
          {filteredTires.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredTires.map((tire) => (
                <TireCard key={tire.id} product={tire} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-surface px-6 py-16 text-center">
              <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                <Search className="h-6 w-6" />
              </span>
              <h2 className="text-lg font-black text-fg">
                لاستیکی با این فیلترها پیدا نشد
              </h2>
              <p className="mt-2 max-w-sm text-sm leading-7 text-fg-muted">
                ممکنه ترکیب انتخابی سایز و برند توی موجودی فعلی نباشه. فیلترها رو کمی بازتر کن یا همه محصولات رو ببین.
              </p>
              <button
                type="button"
                onClick={resetAll}
                className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-6 text-sm font-black text-white transition hover:bg-accent-hover cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>نمایش همه لاستیک‌ها</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* کشوی فیلتر موبایل */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="فیلترهای کاتالوگ"
        >
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 ms-auto flex h-full w-full max-w-xs flex-col bg-surface shadow-2xl">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <span className="flex items-center gap-2 text-sm font-black text-fg">
                <SlidersHorizontal className="h-4 w-4 text-accent" />
                فیلتر محصولات
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="بستن فیلترها"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-bg text-fg cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{filtersContent}</div>
            <div className="border-t border-border p-4">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="h-11 w-full rounded-xl bg-accent text-sm font-black text-white cursor-pointer"
              >
                مشاهده {toPersianDigits(filteredTires.length)} مدل
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}