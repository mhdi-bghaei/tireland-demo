"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpLeft,
  BadgeCheck,
  MessageCircle,
  ShieldCheck,
  Snowflake,
  Truck,
} from "lucide-react";
import { TireCard } from "@/components/tire-card";
import { TIRES } from "@/data/tires";
import { assetPath } from "@/lib/paths";

const BEST_SELLERS = TIRES.filter((t) => t.isBestSeller).slice(0, 4);

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: "ضمانت اصالت و DOT روز",
    desc: "تمام تایرها همراه با کد اصالت و سال تولید شفاف عرضه می‌شوند.",
  },
  {
    icon: Truck,
    title: "ارسال سریع به سراسر کشور",
    desc: "ارسال رایگان برای سفارش ۴ حلقه به همراه بسته‌بندی ایمن.",
  },
  {
    icon: BadgeCheck,
    title: "تنوع ایرانی و وارداتی",
    desc: "از بارز و کویر تایر اقتصادی تا میشلن، پیرلی و هانکوک کره‌ای.",
  },
  {
    icon: MessageCircle,
    title: "مشاوره تخصصی سایز",
    desc: "پشتیبانی رایگان پیش از خرید برای انتخاب بهترین سایز فابریک.",
  },
];

export function BestSellersSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8 lg:py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold text-accent">
            پیشنهادهای پرتقاضا
          </span>
          <h2 className="mt-1 text-2xl font-black text-fg sm:text-3xl">
            پرفروش‌ترین تایرهای تایرلند
          </h2>
        </div>

        <Link
          href="/tires/"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-bold text-fg transition hover:border-accent hover:text-accent"
        >
          <span>مشاهده همه محصولات</span>
          <ArrowLeft className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {BEST_SELLERS.map((tire) => (
          <TireCard key={tire.id} product={tire} />
        ))}
      </div>
    </section>
  );
}

export function SeasonalDiagonalBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8 lg:py-14">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl bg-panel-dark text-white"
      >
        <div className="grid min-h-[340px] grid-cols-1 md:grid-cols-12">
          {/* بخش متنی راست */}
          <div className="relative z-10 flex flex-col justify-center space-y-5 p-8 sm:p-10 md:col-span-6 lg:p-14">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-accent">
              <Snowflake className="h-3.5 w-3.5" />
              امنیت در جاده‌های لغزنده و بارانی
            </span>

            <h2 className="text-2xl font-black leading-[1.35] sm:text-3xl lg:text-4xl">
              در پیچ‌های سرد و بارانی، مطمئن و باثبات برانید.
            </h2>

            <p className="text-sm leading-7 text-white/75">
              اگر در مناطق کوهستانی و سردسیر رانندگی می‌کنید، انتخاب لاستیک زمستانی یا چهارفصل استاندارد فاصله ترمز را در جاده‌های خیس و برفی به‌شکل محسوسی کاهش می‌دهد.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/tires/?season=winter"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-sm font-black text-white transition hover:bg-accent-hover"
              >
                <span>تایرهای زمستانی</span>
                <ArrowLeft className="h-4 w-4" />
              </Link>
              <Link
                href="/guide/#seasons"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/20 px-5 text-sm font-bold text-white transition hover:border-accent hover:text-accent"
              >
                مقایسه فصول
              </Link>
            </div>
          </div>

          {/* تصویر جاده برفی با برش مورب روی دسکتاپ */}
          <div className="relative h-64 md:col-span-6 md:h-auto">
            <img
              src={assetPath("/images/banner-winter-road.webp")}
              alt="خودرو در حال حرکت روی جاده برفی کوهستانی با لاستیک مناسب فصل"
              width={960}
              height={540}
              loading="lazy"
              className="h-full w-full object-cover md:[clip-path:polygon(0_0,84%_0,100%_100%,0_100%)]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-panel-dark/60 via-transparent to-transparent md:hidden" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export function AllSeasonTrioSection() {
  return (
    <section className="w-full bg-surface py-16 lg:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 lg:grid-cols-12 lg:px-8">
        {/* ستون متن و دکمه دایره‌ای چرخان */}
        <div className="space-y-6 lg:col-span-5">
          <span className="text-xs font-extrabold text-accent">
            انتخاب هوشمندانه برای کل سال
          </span>
          <h2 className="text-3xl font-black leading-[1.3] text-fg sm:text-4xl">
            لاستیک‌های چهارفصل، همیشه آماده جاده
          </h2>
          <p className="text-sm leading-8 text-fg-muted sm:text-[15px]">
            برای اکثر شهرها و اقلیم ایران، تایر چهارفصل با ترکیب متعادل نرمی، عمر آج طولانی و شیارهای تخلیه آب، هوشمندانه‌ترین انتخاب اقتصادی و ایمن در تمام ماه‌های سال است.
          </p>

          {/* دکمه دایره‌ای چرخان (الهام‌گرفته از طرح سوم) */}
          <div className="flex flex-wrap items-center gap-5 pt-2">
            <Link
              href="/tires/?season=all-season"
              aria-label="یافتن لاستیک چهارفصل مناسب"
              className="group relative inline-flex h-36 w-36 items-center justify-center rounded-full"
            >
              <svg
                viewBox="0 0 140 140"
                className="animate-spin-slow absolute inset-0 h-full w-full text-fg-muted"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="tirelandCirclePath"
                    d="M 70,70 m -52,0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0"
                  />
                </defs>
                <text
                  fill="currentColor"
                  fontSize="10.5"
                  fontWeight="800"
                  letterSpacing="2.8"
                >
                  <textPath href="#tirelandCirclePath" startOffset="0%">
                    TIRELAND • FIND YOUR TIRES •
                  </textPath>
                </text>
              </svg>
              <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-accent text-white shadow-lg shadow-accent/30 transition-transform duration-300 group-hover:scale-110">
                <ArrowUpLeft className="h-7 w-7" />
              </span>
            </Link>

            <div className="space-y-1">
              <p className="text-sm font-black text-fg">
                مشاهده تایرهای چهارفصل
              </p>
              <p className="text-xs text-fg-muted">
                مناسب خودروهای شهری و سفرهای جاده‌ای
              </p>
            </div>
          </div>
        </div>

        {/* ستون تصویر سه‌تایی لاستیک */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="relative flex items-center justify-center lg:col-span-7"
        >
          <div className="pointer-events-none absolute inset-10 rounded-full bg-white/10 blur-3xl opacity-0 dark:opacity-100" />
          <img
            src={assetPath("/images/tires-trio.webp")}
            alt="مجموعه سه حلقه لاستیک چهارفصل تایرلند"
            width={960}
            height={540}
            loading="lazy"
            className="relative w-full max-w-2xl object-contain drop-shadow-[0_24px_32px_rgba(0,0,0,0.2)] dark:drop-shadow-[0_24px_38px_rgba(0,0,0,0.65)]"
          />
        </motion.div>
      </div>
    </section>
  );
}

export function TrustAboutSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-20">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* تصویر نمایشگاهی لاستیک */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-3xl border border-border lg:col-span-5"
        >
          <img
            src={assetPath("/images/about-stack.webp")}
            alt="مجموعه تایرهای نو و استاندارد در نمایشگاه تایرلند"
            width={800}
            height={600}
            loading="lazy"
            className="aspect-[4/3] h-full w-full object-cover"
          />
        </motion.div>

        {/* مزیت‌ها */}
        <div className="space-y-7 lg:col-span-7">
          <div className="space-y-3">
            <span className="text-xs font-extrabold text-accent">
              چرا خرید از تایرلند؟
            </span>
            <h2 className="text-2xl font-black text-fg sm:text-3xl">
              خرید مطمئن، شفاف و بدون سردرگمی در انتخاب سایز
            </h2>
            <p className="text-sm leading-7 text-fg-muted">
              توی تایرلند قبل از هر خریدی می‌تونی تاریخ تولید، شاخص بار و سرعت و برچسب مصرف انرژی رو با هم مقایسه کنی و فقط تایری رو انتخاب کنی که دقیقاً به خودرو و سبک رانندگیت می‌خوره.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {TRUST_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-border bg-surface p-4 transition hover:border-accent/40"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-extrabold text-fg">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-6 text-fg-muted">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}