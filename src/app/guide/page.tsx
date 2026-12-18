import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  CloudRain,
  Gauge,
  ShieldAlert,
  Snowflake,
  Sun,
  Wrench,
} from "lucide-react";
import { DotCodeChecker, SidewallDecoder } from "@/components/guide-interactive";
import { SITE_INFO } from "@/data/site";
import { assetPath } from "@/lib/paths";

export const metadata: Metadata = {
  title: "راهنمای تخصصی انتخاب، سایز و نگهداری لاستیک",
  description: `آموزش خواندن اعداد دیواره لاستیک (مثل 225/45 R17 94W)، کد تاریخ تولید DOT، مقایسه تایر تابستانی، چهارفصل و زمستانی و جدول فشار باد استاندارد خودروهای ایرانی در ${SITE_INFO.name}.`,
};

const SEASONS = [
  {
    key: "summer",
    icon: Sun,
    title: "لاستیک تابستانی",
    temp: "دمای بالای ۷ درجه",
    desc: "ترکیب لاستیکی سفت‌تر با شیارهای طولی پهن برای ترمزگیری کوتاه، پایداری بالا در سرعت و رانندگی در هوای گرم و خشک.",
    bestFor: "مناطق گرم، جنوب و رانندگی اسپرت بزرگراهی",
    href: "/tires/?season=summer",
    cta: "مشاهده تابستانی‌ها",
  },
  {
    key: "all-season",
    icon: CloudRain,
    title: "لاستیک چهارفصل",
    temp: "استفاده در طول سال",
    desc: "تعادل ایده‌آل بین نرمی، عمر آج طولانی، مصرف سوخت و تخلیه آب در روزهای بارانی و سرمای سبک شهری.",
    bestFor: "بیشتر شهرهای ایران و استفاده ترکیبی شهری/جاده‌ای",
    href: "/tires/?season=all-season",
    cta: "مشاهده چهارفصل‌ها",
  },
  {
    key: "winter",
    icon: Snowflake,
    title: "لاستیک زمستانی",
    temp: "دمای زیر ۷ درجه و برف",
    desc: "دارای آج V شکل عمیق و شیارهای ریز (Sipes) که در سرمای زیر صفر خشک نمی‌شوند و روی برف و یخ‌زدگی چسبندگی دارند.",
    bestFor: "شهرهای سردسیر، شمال‌غرب و مسیرهای کوهستانی برفی",
    href: "/tires/?season=winter",
    cta: "مشاهده زمستانی‌ها",
  },
];

const PRESSURE_TABLE = [
  { car: "پژو ۲۰۶ / ۲۰۷", size: "185/65R14", front: "۳۲ PSI", rear: "۳۲ PSI" },
  { car: "دنا / دنا پلاس", size: "205/60R15", front: "۳۲ PSI", rear: "۳۰ تا ۳۲ PSI" },
  { car: "تارا دنده‌ای و اتومات", size: "205/55R16", front: "۳۲ PSI", rear: "۳۲ PSI" },
  { car: "شاهین G / اتومات", size: "205/60R15", front: "۳۲ PSI", rear: "۳۲ PSI" },
  { car: "سمند / سورن پلاس", size: "195/65R15", front: "۳۳ PSI", rear: "۳۲ PSI" },
  { car: "جک S5 / KMC X5", size: "225/55R18", front: "۳۳ تا ۳۵ PSI", rear: "۳۳ تا ۳۵ PSI" },
  { car: "تیگو ۷ / ۸ پرو", size: "225/60R18", front: "۳۳ PSI", rear: "۳۳ PSI" },
  { car: "هایما S7 / S8", size: "235/65R17", front: "۳۳ PSI", rear: "۳۳ PSI" },
];

const FAQS = [
  {
    q: "چه زمانی باید لاستیک خودرو را تعویض کنیم؟",
    a: "زمانی که عمق آج به حدود ۱.۶ میلی‌متر (برآمدگی شاخص سایش داخل شیار) برسد، دیواره ترک یا برآمدگی (تخم‌مرغی شدن) داشته باشد، یا بیش از ۵ تا ۶ سال از تاریخ تولید آن گذشته باشد.",
  },
  {
    q: "تغییر سایز لاستیک به پهنای بیشتر ایرادی دارد؟",
    a: "افزایش محدود (مثلاً ۱۰ میلی‌متر پهنا با تنظیم صحیح فاق) معمولاً مشکلی ایجاد نمی‌کند، اما قطر نهایی چرخ نباید بیش از حدود ۲ تا ۳ درصد با سایز فابریک اختلاف داشته باشد تا خطای کیلومترشمار و فشار روی جلوبندی ایجاد نشود.",
  },
  {
    q: "تفاوت باد نیتروژن با هوای معمولی چیست؟",
    a: "نیتروژن افت فشار کمتری در گذر زمان دارد و تغییرات فشار آن در هوای خیلی گرم یا سرد پایدارتر است؛ هرچند تنظیم به‌موقع باد معمولی هم در صورت بررسی ماهانه کاملاً کارآمد است.",
  },
];

export default function GuidePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8 lg:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* هدر صفحه */}
      <header className="mb-10 grid grid-cols-1 items-center gap-8 rounded-3xl bg-panel-dark p-6 text-white sm:p-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <span className="inline-flex rounded-full bg-accent/20 px-3.5 py-1 text-xs font-extrabold text-accent">
            دانشنامه کاربردی تایرلند
          </span>
          <h1 className="text-3xl font-black leading-[1.3] sm:text-4xl">
            همه‌چیز درباره انتخاب، خواندن سایز و نگهداری لاستیک
          </h1>
          <p className="text-sm leading-8 text-white/75">
            قبل از خرید تایر جدید، با رمزگشای تعاملی دیواره، تست کد تاریخ تولید و مقایسه فصل‌ها مطمئن شو دقیقاً بهترین انتخاب رو برای خودروت انجام می‌دی.
          </p>
          <div className="flex flex-wrap gap-2 pt-2 text-xs font-bold">
            <a href="#sidewall" className="rounded-lg bg-white/10 px-3 py-1.5 hover:bg-accent">
              خواندن سایز
            </a>
            <a href="#seasons" className="rounded-lg bg-white/10 px-3 py-1.5 hover:bg-accent">
              مقایسه فصول
            </a>
            <a href="#dot" className="rounded-lg bg-white/10 px-3 py-1.5 hover:bg-accent">
              تاریخ تولید DOT
            </a>
            <a href="#pressure" className="rounded-lg bg-white/10 px-3 py-1.5 hover:bg-accent">
              جدول فشار باد
            </a>
            <a href="#safety" className="rounded-lg bg-white/10 px-3 py-1.5 hover:bg-accent">
              TPMS و ایمنی
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 lg:col-span-6">
          <img
            src={assetPath("/images/guide-sidewall.webp")}
            alt="نمای نزدیک دیواره لاستیک با مشخصات 225/45 R17 94W و Treadwear 400"
            width={960}
            height={540}
            fetchPriority="high"
            className="aspect-video w-full object-cover"
          />
        </div>
      </header>

      {/* رمزگشای تعاملی */}
      <section id="sidewall" className="scroll-mt-28">
        <SidewallDecoder />
      </section>

      {/* مقایسه فصول */}
      <section id="seasons" className="mt-14 scroll-mt-28">
        <div className="mb-6">
          <span className="text-xs font-extrabold text-accent">تناسب با اقلیم</span>
          <h2 className="mt-1 text-2xl font-black text-fg sm:text-3xl">
            تابستانی، چهارفصل یا زمستانی؟
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {SEASONS.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.key}
                className="flex flex-col rounded-3xl border border-border bg-surface p-6 transition hover:border-accent/40"
              >
                <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="text-lg font-black text-fg">{s.title}</h3>
                <span className="mt-1 text-xs font-bold text-accent">{s.temp}</span>
                <p className="mt-3 text-sm leading-7 text-fg-muted">{s.desc}</p>
                <p className="mt-3 rounded-xl bg-bg px-3 py-2 text-xs font-semibold text-fg">
                  بهترین گزینه برای: {s.bestFor}
                </p>
                <Link
                  href={s.href}
                  className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-black text-accent hover:underline"
                >
                  <span>{s.cta}</span>
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* تاریخ تولید DOT */}
      <section id="dot" className="mt-14 scroll-mt-28 space-y-5">
        <div>
          <span className="text-xs font-extrabold text-accent">تضمین تازگی لاستیک</span>
          <h2 className="mt-1 text-2xl font-black text-fg sm:text-3xl">
            چطور تاریخ تولید (DOT) را بررسی کنیم؟
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-fg-muted">
            لاستیک حتی در انبار هم به‌تدریج خاصیت ارتجاعی خودش رو از دست می‌ده. کد ۴ رقمی انتهای عبارت DOT دو رقم اولش هفته ساخت و دو رقم دومش سال میلادی ساخت رو نشون می‌ده.
          </p>
        </div>
        <DotCodeChecker />
      </section>

      {/* جدول فشار باد */}
      <section id="pressure" className="mt-14 scroll-mt-28">
        <div className="mb-6 flex items-start gap-3">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
            <Gauge className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-2xl font-black text-fg sm:text-3xl">
              راهنمای فشار باد رایج خودروهای بازار ایران
            </h2>
            <p className="mt-1 text-xs leading-6 text-fg-muted sm:text-sm">
              اعداد زیر تقریبی هستند؛ مرجع قطعی همیشه برچسب کنار درب راننده یا دفترچه خودروی شما است. تنظیم باد را در حالت سرد بودن تایرها انجام دهید.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto rounded-3xl border border-border bg-bg">
          <table className="w-full min-w-[540px] text-right text-sm">
            <thead>
              <tr className="border-b border-border bg-surface text-xs font-extrabold text-fg-muted">
                <th className="px-5 py-4">خودرو</th>
                <th className="px-5 py-4">سایز فابریک</th>
                <th className="px-5 py-4">چرخ‌های جلو</th>
                <th className="px-5 py-4">چرخ‌های عقب</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {PRESSURE_TABLE.map((row) => (
                <tr key={row.car} className="hover:bg-surface/60">
                  <td className="px-5 py-3.5 font-extrabold text-fg">{row.car}</td>
                  <td dir="ltr" className="px-5 py-3.5 text-end font-bold text-accent">
                    {row.size}
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-fg-muted">{row.front}</td>
                  <td className="px-5 py-3.5 font-semibold text-fg-muted">{row.rear}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ایمنی، TPMS و خدمات */}
      <section
        id="safety"
        className="mt-14 scroll-mt-28 grid grid-cols-1 gap-6 lg:grid-cols-2"
      >
        <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8">
          <h2 className="flex items-center gap-2 text-xl font-black text-fg">
            <ShieldAlert className="h-5 w-5 text-accent" />
            چک‌لیست ایمنی و سنسور باد TPMS
          </h2>
          <ul className="mt-5 space-y-3 text-sm leading-7 text-fg-muted">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent" />
              <span>هر ۱۰٬۰۰۰ کیلومتر لاستیک‌های جلو و عقب را جابه‌جا (روتیت) کنید تا سایش یکنواخت شود.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent" />
              <span>در خودروهای مجهز به TPMS، هنگام تعویض تایر حتماً سلامت والو و باتری سنسور فشار باد بررسی شود.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent" />
              <span>حداقل عمق آج قانونی ۱.۶ میلی‌متر است، اما برای ایمنی در باران توصیه می‌شود زیر ۳ میلی‌متر تعویض انجام شود.</span>
            </li>
          </ul>
        </div>

        <div
          id="services"
          className="scroll-mt-28 rounded-3xl border border-border bg-surface p-6 sm:p-8"
        >
          <h2 className="flex items-center gap-2 text-xl font-black text-fg">
            <Wrench className="h-5 w-5 text-accent" />
            خدمات مراکز همکار تایرلند (دمو)
          </h2>
          <ul className="mt-5 space-y-3 text-sm leading-7 text-fg-muted">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent" />
              <span>تعویض لاستیک با دستگاه رینگ‌دوست (بدون خط‌وخش) و بالانس کامپیوتری دقیق.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent" />
              <span>تنظیم باد نیتروژن تخصصی و بررسی نشتی احتمالی از لبه رینگ و والو.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent" />
              <span>مشاوره انتخاب سایز جایگزین بدون ایجاد خطای ABS یا افزایش سایش جلوبندی.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* سوالات متداول */}
      <section className="mt-14 space-y-4">
        <h2 className="text-2xl font-black text-fg">سوالات پرتکرار</h2>
        <div className="space-y-3">
          {FAQS.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-border bg-surface p-5 open:border-accent/40"
            >
              <summary className="cursor-pointer list-none text-sm font-black text-fg marker:hidden sm:text-base">
                {item.q}
              </summary>
              <p className="mt-3 text-sm leading-7 text-fg-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* فراخوان به خرید */}
      <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-3xl bg-accent p-7 text-white sm:flex-row sm:items-center sm:p-10">
        <div>
          <h2 className="text-2xl font-black">آماده انتخاب لاستیک مناسب خودروت هستی؟</h2>
          <p className="mt-1 text-sm text-white/90">
            مدل خودروت رو انتخاب کن و قیمت‌ها و موجودی به‌روز رو مقایسه کن.
          </p>
        </div>
        <Link
          href="/tires/"
          className="inline-flex h-12 shrink-0 items-center gap-2 rounded-xl bg-panel-dark px-6 text-sm font-black text-white transition hover:bg-black"
        >
          <span>ورود به فروشگاه</span>
          <ArrowLeft className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}