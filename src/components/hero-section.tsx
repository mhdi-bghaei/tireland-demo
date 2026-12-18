"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight, Phone } from "lucide-react";
import { HERO_SERVICES, PARTNER_BRANDS, SITE_INFO } from "@/data/site";
import { TIRES, getLowestPrice } from "@/data/tires";
import { formatToman, toPersianDigits } from "@/lib/format";
import { assetPath } from "@/lib/paths";

const FEATURED_TIRES = TIRES.filter((t) => t.isFeatured);

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const currentTire = FEATURED_TIRES[activeIndex] ?? TIRES[0];
  const primaryVariant = currentTire.variants[0];
  const lowestPrice = getLowestPrice(currentTire);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FEATURED_TIRES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? FEATURED_TIRES.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % FEATURED_TIRES.length);
  };

  return (
    <section className="relative w-full overflow-x-clip">
      {/* بدنه دوتکه هیرو */}
      <div className="relative grid min-h-[580px] grid-cols-1 lg:min-h-[640px] lg:grid-cols-12">
        {/* نیمه راست: پنل روشن (یا گرافیت تیره در دارک مود) */}
        <div className="relative flex flex-col justify-between bg-bg px-5 py-12 sm:px-10 lg:col-span-6 lg:py-14 lg:ps-12 lg:pe-36 xl:ps-16 xl:pe-44 dark:bg-surface">
          {/* تایپوگرافی واترمارک لطیف پس‌زمینه */}
          <span
            aria-hidden="true"
            className="pointer-events-none select-none absolute bottom-6 right-6 text-7xl font-black tracking-tighter text-fg/[0.03] sm:text-9xl"
          >
            تایرلند
          </span>

          <div className="relative z-10 max-w-md space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3.5 py-1.5 text-xs font-extrabold text-accent">
              <span className="h-2 w-2 rounded-full bg-accent" />
              مرکز تخصصی فروش آنلاین لاستیک
            </span>

            <h1 className="text-4xl font-black leading-[1.2] tracking-tight text-fg sm:text-5xl xl:text-[56px]">
              مرکز تخصصی
              <span className="block text-accent">تایر خودرو</span>
              {SITE_INFO.name}
            </h1>

            <p className="text-sm leading-7 text-fg-muted sm:text-[15px]">
              انتخاب هوشمند لاستیک بر اساس مدل خودرو یا سایز رینگ، همراه با تضمین اصالت کالا، تاریخ تولید به‌روز و ارسال سریع به سراسر ایران.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/tires/"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-accent px-6 text-sm font-black text-white shadow-lg shadow-accent/25 transition hover:bg-accent-hover"
              >
                <span>مشاهده کاتالوگ</span>
                <ArrowLeft className="h-4 w-4" />
              </Link>
              <Link
                href="/guide/"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-bg px-5 text-sm font-bold text-fg transition hover:border-accent hover:text-accent dark:bg-surface-elevated"
              >
                راهنمای انتخاب سایز
              </Link>
            </div>
          </div>

          {/* لیست خط‌کش‌دار خدمات (الهام‌گرفته از طرح اول) */}
          <ul className="relative z-10 mt-10 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
            {HERO_SERVICES.map((service) => (
              <li key={service.label}>
                <Link
                  href={service.href}
                  className="group inline-flex items-center gap-3 text-xs font-bold text-fg-muted transition-colors hover:text-accent sm:text-[13px]"
                >
                  <span className="h-[1.5px] w-5 bg-border transition-all group-hover:w-8 group-hover:bg-accent" />
                  <span>{service.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* نیمه چپ: پنل مشکی ابسیدین با واترمارک و اسلایدر محصول ویژه */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-panel-dark px-5 py-12 text-panel-dark-fg sm:px-10 lg:col-span-6 lg:py-14 lg:ps-40 lg:pe-12 xl:ps-48 xl:pe-16">
          {/* تایپوگرافی بزرگ پس‌زمینه */}
          <span
            aria-hidden="true"
            dir="ltr"
            className="pointer-events-none select-none absolute top-4 left-4 text-[72px] font-black leading-none tracking-tighter text-white/[0.04] sm:text-[112px] lg:text-[128px]"
          >
            TIRES
          </span>

          {/* بج‌های آماری بالا */}
          <div className="relative z-10 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-accent px-4 py-1.5 text-xs font-black text-white">
              +{toPersianDigits(1280)} حلقه موجود
            </span>
            <span className="rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-bold text-white backdrop-blur-sm">
              {toPersianDigits(PARTNER_BRANDS.length)} برند معتبر جهانی و ایرانی
            </span>
          </div>

          {/* تصویر لاستیک روی موبایل و تبلت (بین دو پنل دیده می‌شود) */}
          <div className="relative z-10 mx-auto my-8 flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72 lg:hidden">
            <div className="pointer-events-none absolute inset-4 rounded-full bg-white/10 blur-2xl" />
            <img
              src={assetPath("/images/hero-wheel.webp")}
              alt="لاستیک و رینگ اسپرت تایرلند"
              width={440}
              height={440}
              fetchPriority="high"
              className="relative h-full w-full object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.6)]"
            />
          </div>

          {/* کارت اسلایدری محصول منتخب */}
          <div className="relative z-10 max-w-sm space-y-5 lg:my-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTire.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28 }}
                className="space-y-3"
              >
                <span className="inline-block text-[11px] font-bold tracking-wider text-accent">
                  پیشنهاد ویژه تایرلند
                </span>

                <div
                  dir="ltr"
                  className="text-end text-4xl font-black tracking-tight text-white sm:text-5xl"
                >
                  {currentTire.brandEn}
                </div>

                <div className="space-y-1">
                  <div
                    dir="ltr"
                    className="text-end text-2xl font-black text-accent sm:text-3xl"
                  >
                    {primaryVariant.size}
                  </div>
                  <p className="text-sm font-semibold text-white/80">
                    {currentTire.brand} مدل {currentTire.model} — شاخص{" "}
                    <span dir="ltr">{primaryVariant.loadSpeedIndex}</span>
                  </p>
                </div>

                {/* قرص قیمت نارنجی */}
                <div className="pt-1">
                  <span className="inline-flex items-center rounded-full bg-white px-4 py-1.5 text-sm font-black text-panel-dark shadow-md">
                    {formatToman(lowestPrice.price)}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* کنترل‌های اسلایدر */}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="محصول ویژه قبلی"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-accent hover:bg-accent cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="محصول ویژه بعدی"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-panel-dark transition hover:bg-accent hover:text-white cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="ms-1 text-xs font-bold tracking-widest text-white/70">
                {toPersianDigits(activeIndex + 1)} /{" "}
                {toPersianDigits(FEATURED_TIRES.length)}
              </span>
            </div>

            <Link
              href={`/tires/${currentTire.slug}/`}
              className="inline-flex items-center gap-2 text-xs font-bold text-white/80 transition hover:text-accent"
            >
              <span>مشاهده مشخصات و سایر سایزها</span>
              <ArrowLeft className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* چرخ معلق روی خط تقسیم دو پنل (فقط دسکتاپ) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="pointer-events-none select-none hidden lg:flex lg:items-center lg:justify-center lg:absolute lg:top-1/2 lg:left-1/2 lg:z-20 lg:w-[370px] lg:-translate-x-1/2 lg:-translate-y-1/2 xl:w-[430px]"
        >
          <div className="absolute inset-8 rounded-full bg-white/10 blur-3xl" />
          <img
            src={assetPath("/images/hero-wheel.webp")}
            alt="لاستیک و رینگ اسپرت تایرلند"
            width={440}
            height={440}
            fetchPriority="high"
            className="relative w-full object-contain drop-shadow-[0_30px_48px_rgba(0,0,0,0.48)]"
          />
        </motion.div>
      </div>

      {/* نوار پایین هیرو: لوگوهای برند + بلوک نارنجی شماره تماس */}
      <div className="grid grid-cols-1 border-t border-white/10 lg:grid-cols-12">
        <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 bg-[#171a21] px-5 py-4 lg:col-span-8 lg:justify-start lg:ps-12 xl:ps-16">
          {PARTNER_BRANDS.map((brand) => (
            <Link
              key={brand.name}
              href={`/tires/?brand=${encodeURIComponent(brand.label)}`}
              dir="ltr"
              className="text-xs font-black tracking-[0.16em] text-white/60 transition hover:text-accent sm:text-[13px]"
              title={`مشاهده لاستیک‌های ${brand.label}`}
            >
              {brand.name}
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 bg-accent px-5 py-4 text-white lg:col-span-4 lg:justify-center">
          <Phone className="h-4 w-4 shrink-0" />
          {SITE_INFO.phones.map((phone) => (
            <a
              key={phone}
              href={`tel:${phone.replace(/[^\d]/g, "")}`}
              dir="ltr"
              className="text-sm font-black tracking-wide transition hover:underline"
            >
              {phone}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}