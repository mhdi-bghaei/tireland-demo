import Link from "next/link";
import { Clock, MapPin, Phone, ShieldCheck } from "lucide-react";
import { PARTNER_BRANDS, SITE_INFO } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-panel-dark text-panel-dark-fg">
      <div className="mx-auto max-w-7xl px-4 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* ستون برند */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-white">
                <span className="h-4 w-4 rounded-full border-[3px] border-panel-dark" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-lg font-black text-white">
                  {SITE_INFO.name}
                </span>
                <span
                  dir="ltr"
                  className="text-[10px] font-bold tracking-[0.2em] text-white/60 uppercase"
                >
                  {SITE_INFO.nameEn}
                </span>
              </span>
            </Link>
            <p className="text-sm leading-7 text-white/70">
              {SITE_INFO.tagline} با تمرکز بر ضمانت اصالت کالا، تاریخ تولید روز و انتخاب دقیق سایز بر اساس خودرو.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-accent">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>{SITE_INFO.demoBadge}</span>
            </div>
          </div>

          {/* دسترسی سریع */}
          <div className="space-y-4">
            <h3 className="text-sm font-black text-white">دسترسی سریع</h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <Link href="/" className="transition hover:text-accent">
                  صفحه اصلی
                </Link>
              </li>
              <li>
                <Link href="/tires/" className="transition hover:text-accent">
                  فروشگاه و کاتالوگ لاستیک
                </Link>
              </li>
              <li>
                <Link href="/guide/" className="transition hover:text-accent">
                  راهنمای انتخاب و خواندن سایز
                </Link>
              </li>
              <li>
                <Link href="/cart/" className="transition hover:text-accent">
                  سبد خرید و ثبت سفارش دمو
                </Link>
              </li>
            </ul>
          </div>

          {/* برندهای محبوب */}
          <div className="space-y-4">
            <h3 className="text-sm font-black text-white">برندهای پرفروش</h3>
            <div className="flex flex-wrap gap-2">
              {PARTNER_BRANDS.map((brand) => (
                <Link
                  key={brand.name}
                  href={`/tires/?brand=${encodeURIComponent(brand.label)}`}
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80 transition hover:border-accent hover:text-accent"
                >
                  {brand.label}
                </Link>
              ))}
            </div>
          </div>

          {/* ارتباط با ما */}
          <div className="space-y-4">
            <h3 className="text-sm font-black text-white">مشاوره و تماس</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div className="flex flex-col gap-1">
                  {SITE_INFO.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/[^\d]/g, "")}`}
                      dir="ltr"
                      className="text-end font-semibold text-white transition hover:text-accent"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{SITE_INFO.workingHours}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span className="leading-6">{SITE_INFO.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>
            © ۱۴۰۵ فروشگاه نمایشی {SITE_INFO.name} ({SITE_INFO.nameEn}) — تمام قیمت‌ها و موجودی‌ها نمونه هستند.
          </p>
          <p>طراحی‌شده با Next.js، Tailwind CSS و رعایت اصول سئو و RTL</p>
        </div>
      </div>
    </footer>
  );
}