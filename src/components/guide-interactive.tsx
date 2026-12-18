"use client";

import { useMemo, useState } from "react";
import { Calendar, CheckCircle2, CircleAlert, Info } from "lucide-react";
import { toPersianDigits } from "@/lib/format";

interface SidewallToken {
  id: string;
  token: string;
  label: string;
  description: string;
  example: string;
}

type DotCheckStatus = {
  label: string;
  tone: "good" | "warn" | "bad";
};

type DotCheckResult =
  | { valid: false; message: string }
  | {
      valid: true;
      week: number;
      year: number;
      age: number;
      status: DotCheckStatus;
    };

const SIDEWALL_TOKENS: SidewallToken[] = [
  {
    id: "width",
    token: "225",
    label: "پهنای لاستیک (میلی‌متر)",
    description:
      "فاصله بین دو دیواره جانبی لاستیک در عریض‌ترین نقطه. پهنای بیشتر یعنی تماس بیشتر با جاده و پایداری بهتر، اما مصرف سوخت کمی بالاتر.",
    example: "این تایر ۲۲۵ میلی‌متر (۲۲.۵ سانتی‌متر) عرض دارد.",
  },
  {
    id: "aspect",
    token: "/45",
    label: "نسبت منظر / فاق (%)",
    description:
      "ارتفاع دیواره لاستیک به صورت درصدی از پهنای آن. عدد کوچک‌تر سواری اسپرت‌تر و فرمان‌پذیری تیزتر می‌دهد؛ عدد بزرگ‌تر ضربات دست‌انداز را نرم‌تر می‌گیرد.",
    example: "ارتفاع دیواره معادل ۴۵٪ از ۲۲۵ میلی‌متر (حدود ۱۰۱ میلی‌متر) است.",
  },
  {
    id: "construction",
    token: "R",
    label: "ساختار رادیال",
    description:
      "حرف R نشان‌دهنده ساختار لایه‌ای رادیال است که امروزه استاندارد تمام لاستیک‌های سواری و کراس‌اوور مدرن است.",
    example: "Radial — عمر بیشتر و دفع حرارت بهتر نسبت به تایرهای قدیمی.",
  },
  {
    id: "rim",
    token: "17",
    label: "قطر رینگ (اینچ)",
    description:
      "قطر رینگی که این لاستیک باید دقیقاً روی آن نصب شود. این عدد حتماً باید با رینگ خودروی شما برابر باشد.",
    example: "مناسب رینگ‌های ۱۷ اینچی.",
  },
  {
    id: "load",
    token: "94",
    label: "شاخص تحمل بار",
    description:
      "عددی استاندارد که حداکثر وزن مجاز قابل تحمل توسط هر حلقه لاستیک را در فشار باد مناسب مشخص می‌کند.",
    example: "عدد ۹۴ معادل تحمل تا ۶۷۰ کیلوگرم برای هر حلقه لاستیک است.",
  },
  {
    id: "speed",
    token: "W",
    label: "شاخص سرعت",
    description:
      "حرفی که حداکثر سرعت مجاز ایمن برای حرکت مداوم لاستیک را نشان می‌دهد. هرگز از شاخص پایین‌تر از استاندارد خودرو استفاده نکنید.",
    example: "حرف W مجاز تا سرعت ۲۷۰ کیلومتر بر ساعت.",
  },
  {
    id: "utqg",
    token: "TREADWEAR 400",
    label: "شاخص سایش و دوام آج",
    description:
      "هرچه عدد Treadwear بالاتر باشد، دوام آج معمولاً بیشتر و عمر لاستیک طولانی‌تر است. شاخص‌های Traction AA و Temperature A هم بالاترین چسبندگی و مقاومت حرارتی را نشان می‌دهند.",
    example: "عدد ۴۰۰ در این تصویر یعنی دوام بسیار خوب در رانندگی روزمره.",
  },
];

const REFERENCE_YEAR = 2026;

export function SidewallDecoder() {
  const [activeId, setActiveId] = useState<string>(SIDEWALL_TOKENS[0].id);
  const current =
    SIDEWALL_TOKENS.find((t) => t.id === activeId) ?? SIDEWALL_TOKENS[0];

  return (
    <div className="space-y-5 rounded-3xl border border-border bg-surface p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-extrabold text-accent">
          رمزگشای تعاملی کد دیواره (روی هر بخش کلیک کن)
        </span>
        <span dir="ltr" className="text-xs font-bold text-fg-muted">
          225/45 R17 94W
        </span>
      </div>

      {/* کلیدهای کلیک‌پذیر دقیقاً منطبق با عکس guide-sidewall.webp */}
      <div
        dir="ltr"
        className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-border bg-panel-dark p-4 sm:p-5"
      >
        {SIDEWALL_TOKENS.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              className={`rounded-xl border px-3 py-2 text-sm font-black tracking-wide transition cursor-pointer sm:text-base ${
                active
                  ? "border-accent bg-accent text-white shadow-lg shadow-accent/30 scale-105"
                  : "border-white/15 bg-white/5 text-white/80 hover:border-accent hover:text-white"
              }`}
            >
              {item.token}
            </button>
          );
        })}
      </div>

      {/* توضیح بخش انتخاب‌شده */}
      <div className="rounded-2xl border border-border bg-bg p-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            dir="ltr"
            className="rounded-lg bg-accent px-2.5 py-1 text-xs font-black text-white"
          >
            {current.token}
          </span>
          <h3 className="text-base font-black text-fg">{current.label}</h3>
        </div>
        <p className="mt-3 text-sm leading-7 text-fg-muted">
          {current.description}
        </p>
        <p className="mt-3 flex items-start gap-2 rounded-xl bg-accent-soft px-3.5 py-2.5 text-xs font-bold text-accent">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{current.example}</span>
        </p>
      </div>
    </div>
  );
}

export function DotCodeChecker() {
  const [rawCode, setRawCode] = useState("2426");

  const result = useMemo<DotCheckResult>(() => {
    const clean = rawCode
      .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
      .replace(/\D/g, "")
      .slice(0, 4);

    if (clean.length < 4) {
      return {
        valid: false,
        message: "یک کد ۴ رقمی از روی دیواره لاستیک وارد کن (مثلاً 2426).",
      };
    }

    const week = Number(clean.slice(0, 2));
    const yy = Number(clean.slice(2, 4));
    const year = 2000 + yy;

    if (week < 1 || week > 53 || year < 2000 || year > REFERENCE_YEAR + 1) {
      return {
        valid: false,
        message:
          "کد واردشده معتبر نیست. دو رقم اول هفته (۰۱ تا ۵۳) و دو رقم دوم سال هستند.",
      };
    }

    const age = Math.max(0, REFERENCE_YEAR - year);
    const status: DotCheckStatus =
      age <= 2
        ? { label: "تولید تازه و ایده‌آل برای خرید", tone: "good" }
        : age <= 4
        ? { label: "قابل استفاده با بررسی سلامت دیواره", tone: "warn" }
        : { label: "قدیمی — توصیه به بررسی تخصصی یا تعویض", tone: "bad" };

    return { valid: true, week, year, age, status };
  }, [rawCode]);

  return (
    <div className="rounded-3xl border border-border bg-bg p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="flex items-center gap-2 text-base font-black text-fg">
            <Calendar className="h-5 w-5 text-accent" />
            تست سریع کد تاریخ تولید (DOT)
          </h3>
          <p className="text-xs text-fg-muted">
            ۴ رقم انتهای کد DOT روی دیواره لاستیک را وارد کن:
          </p>
        </div>

        <input
          type="text"
          inputMode="numeric"
          maxLength={4}
          dir="ltr"
          value={rawCode}
          onChange={(e) => setRawCode(e.target.value)}
          placeholder="2426"
          aria-label="کد چهار رقمی DOT"
          className="h-12 w-32 rounded-xl border border-border bg-surface text-center text-lg font-black tracking-[0.25em] text-fg outline-none transition focus:border-accent"
        />
      </div>

      <div className="mt-4">
        {result.valid ? (
          <div
            className={`flex flex-col justify-between gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center ${
              result.status.tone === "good"
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                : result.status.tone === "warn"
                ? "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                : "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300"
            }`}
          >
            <div className="flex items-start gap-2.5">
              {result.status.tone === "good" ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
              ) : (
                <CircleAlert className="mt-0.5 h-5 w-5 shrink-0" />
              )}
              <div>
                <p className="text-sm font-black">
                  ساخته شده در هفته {toPersianDigits(result.week)} سال{" "}
                  {toPersianDigits(result.year)}
                </p>
                <p className="mt-0.5 text-xs opacity-90">
                  سن تقریبی نسبت به سال {toPersianDigits(REFERENCE_YEAR)}:{" "}
                  {result.age === 0
                    ? "تولید امسال"
                    : `${toPersianDigits(result.age)} سال`}
                </p>
              </div>
            </div>
            <span className="rounded-xl bg-bg/80 px-3 py-1.5 text-xs font-extrabold text-fg">
              {result.status.label}
            </span>
          </div>
        ) : (
          <p className="rounded-2xl border border-border bg-surface px-4 py-3 text-xs font-semibold text-fg-muted">
            {result.message}
          </p>
        )}
      </div>
    </div>
  );
}