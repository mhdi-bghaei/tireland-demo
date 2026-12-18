"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Car, Ruler, Search } from "lucide-react";
import { TIRES } from "@/data/tires";
import { VEHICLES } from "@/data/vehicles";
import { toPersianDigits } from "@/lib/format";

export function QuickFinder() {
  const router = useRouter();
  const [mode, setMode] = useState<"vehicle" | "size">("vehicle");
  const [vehicleSlug, setVehicleSlug] = useState(VEHICLES[0].slug);

  const allVariants = useMemo(() => TIRES.flatMap((t) => t.variants), []);
  const widths = useMemo(
    () => Array.from(new Set(allVariants.map((v) => v.width))).sort((a, b) => a - b),
    [allVariants]
  );
  const aspects = useMemo(
    () =>
      Array.from(new Set(allVariants.map((v) => v.aspectRatio))).sort(
        (a, b) => a - b
      ),
    [allVariants]
  );
  const rims = useMemo(
    () => Array.from(new Set(allVariants.map((v) => v.rim))).sort((a, b) => a - b),
    [allVariants]
  );

  const [width, setWidth] = useState<string>("205");
  const [aspect, setAspect] = useState<string>("55");
  const [rim, setRim] = useState<string>("16");

  const selectedVehicle = useMemo(
    () => VEHICLES.find((v) => v.slug === vehicleSlug) ?? VEHICLES[0],
    [vehicleSlug]
  );

  const matchedSizeCount = useMemo(() => {
    return TIRES.filter((tire) =>
      tire.variants.some((v) => {
        const matchW = width === "all" || v.width === Number(width);
        const matchA = aspect === "all" || v.aspectRatio === Number(aspect);
        const matchR = rim === "all" || v.rim === Number(rim);
        return matchW && matchA && matchR;
      })
    ).length;
  }, [width, aspect, rim]);

  const handleSizeSubmit = () => {
    if (width !== "all" && aspect !== "all" && rim !== "all") {
      router.push(`/tires/?size=${encodeURIComponent(`${width}/${aspect}R${rim}`)}`);
    } else if (rim !== "all") {
      router.push(`/tires/?rim=${encodeURIComponent(rim)}`);
    } else {
      router.push("/tires/");
    }
  };

  return (
    <section
      aria-label="جست‌وجوی سریع لاستیک"
      className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-16"
    >
      <div className="overflow-hidden rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-xl font-black text-fg sm:text-2xl">
              لاستیک مناسب خودروت رو سریع پیدا کن
            </h2>
            <p className="mt-1 text-sm text-fg-muted">
              بر اساس نام خودرو یا ابعاد دقیق درج‌شده روی دیواره لاستیک جست‌وجو کن.
            </p>
          </div>

          {/* تب‌های تغییر حالت */}
          <div className="inline-flex rounded-xl border border-border bg-bg p-1">
            <button
              type="button"
              onClick={() => setMode("vehicle")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-extrabold transition cursor-pointer sm:text-sm ${
                mode === "vehicle"
                  ? "bg-accent text-white shadow-sm"
                  : "text-fg-muted hover:text-fg"
              }`}
            >
              <Car className="h-4 w-4" />
              <span>بر اساس خودرو</span>
            </button>
            <button
              type="button"
              onClick={() => setMode("size")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-extrabold transition cursor-pointer sm:text-sm ${
                mode === "size"
                  ? "bg-accent text-white shadow-sm"
                  : "text-fg-muted hover:text-fg"
              }`}
            >
              <Ruler className="h-4 w-4" />
              <span>بر اساس سایز</span>
            </button>
          </div>
        </div>

        {mode === "vehicle" ? (
          <div className="mt-6 grid grid-cols-1 items-end gap-5 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <label
                htmlFor="vehicle-select"
                className="mb-2 block text-xs font-bold text-fg-muted"
              >
                انتخاب مدل خودرو
              </label>
              <select
                id="vehicle-select"
                value={vehicleSlug}
                onChange={(e) => setVehicleSlug(e.target.value)}
                className="h-12 w-full rounded-xl border border-border bg-bg px-4 text-sm font-bold text-fg outline-none transition focus:border-accent"
              >
                {VEHICLES.map((v) => (
                  <option key={v.slug} value={v.slug}>
                    {v.name} — ({v.brand})
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-5">
              <span className="mb-2 block text-xs font-bold text-fg-muted">
                سایزهای سازگار (فابریک:{" "}
                <strong dir="ltr" className="text-accent">
                  {selectedVehicle.factorySize}
                </strong>
                )
              </span>
              <div className="flex flex-wrap gap-2">
                {selectedVehicle.compatibleSizes.map((size) => (
                  <Link
                    key={size}
                    href={`/tires/?vehicle=${encodeURIComponent(
                      selectedVehicle.slug
                    )}&size=${encodeURIComponent(size)}`}
                    dir="ltr"
                    className={`inline-flex h-10 items-center rounded-xl border px-3 text-xs font-extrabold transition ${
                      size === selectedVehicle.factorySize
                        ? "border-accent bg-accent-soft text-accent hover:bg-accent hover:text-white"
                        : "border-border bg-bg text-fg hover:border-accent hover:text-accent"
                    }`}
                  >
                    {size}
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2">
              <button
                type="button"
                onClick={() =>
                  router.push(`/tires/?vehicle=${encodeURIComponent(selectedVehicle.slug)}`)
                }
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-panel-dark px-4 text-sm font-black text-panel-dark-fg transition hover:bg-accent dark:bg-accent dark:text-white dark:hover:bg-accent-hover cursor-pointer"
              >
                <Search className="h-4 w-4" />
                <span>نمایش همه</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 items-end gap-4 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <label
                htmlFor="width-select"
                className="mb-2 block text-xs font-bold text-fg-muted"
              >
                پهنای لاستیک (mm)
              </label>
              <select
                id="width-select"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                dir="ltr"
                className="h-12 w-full rounded-xl border border-border bg-bg px-4 text-sm font-bold text-fg outline-none focus:border-accent"
              >
                <option value="all">همه پهناها</option>
                {widths.map((w) => (
                  <option key={w} value={String(w)}>
                    {w}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <label
                htmlFor="aspect-select"
                className="mb-2 block text-xs font-bold text-fg-muted"
              >
                نسبت منظر / فاق (%)
              </label>
              <select
                id="aspect-select"
                value={aspect}
                onChange={(e) => setAspect(e.target.value)}
                dir="ltr"
                className="h-12 w-full rounded-xl border border-border bg-bg px-4 text-sm font-bold text-fg outline-none focus:border-accent"
              >
                <option value="all">همه فاق‌ها</option>
                {aspects.map((a) => (
                  <option key={a} value={String(a)}>
                    {a}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <label
                htmlFor="rim-select"
                className="mb-2 block text-xs font-bold text-fg-muted"
              >
                قطر رینگ (اینچ)
              </label>
              <select
                id="rim-select"
                value={rim}
                onChange={(e) => setRim(e.target.value)}
                dir="ltr"
                className="h-12 w-full rounded-xl border border-border bg-bg px-4 text-sm font-bold text-fg outline-none focus:border-accent"
              >
                <option value="all">همه رینگ‌ها</option>
                {rims.map((r) => (
                  <option key={r} value={String(r)}>
                    R{r}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <button
                type="button"
                onClick={handleSizeSubmit}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 text-sm font-black text-white transition hover:bg-accent-hover cursor-pointer"
              >
                <span>
                  مشاهده {toPersianDigits(matchedSizeCount)} مدل
                </span>
                <ArrowLeft className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}