"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Menu, Search, ShoppingBag, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { useCart } from "@/context/cart-context";
import { SITE_INFO } from "@/data/site";
import { toPersianDigits } from "@/lib/format";

const NAV_LINKS = [
  { label: "صفحه اصلی", href: "/" },
  { label: "فروشگاه لاستیک", href: "/tires/" },
  { label: "راهنمای تایر", href: "/guide/" },
  { label: "سبد خرید", href: "/cart/" },
];

function cleanPath(path: string): string {
  return path === "/" ? "/" : path.replace(/\/$/, "");
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalQuantity, isHydrated } = useCart();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  const isActive = (href: string) => {
    const current = cleanPath(pathname || "/");
    const target = cleanPath(href);
    return target === "/" ? current === "/" : current.startsWith(target);
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    if (trimmed) {
      router.push(`/tires/?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/tires/");
    }
  };

  const handleCopyCoupon = async () => {
    try {
      await navigator.clipboard.writeText(SITE_INFO.demoCouponCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors on restricted contexts
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* نوار باریک اطلاعیه بالا */}
      <div className="bg-accent text-white text-xs sm:text-[13px]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2 text-center">
          <span className="font-medium">
            ارسال رایگان برای سفارش ۴ حلقه به سراسر کشور
          </span>
          <span className="hidden opacity-60 sm:inline">|</span>
          <button
            type="button"
            onClick={handleCopyCoupon}
            className="inline-flex items-center gap-1.5 rounded-full bg-black/20 px-2.5 py-0.5 font-semibold tracking-wide transition hover:bg-black/30 cursor-pointer"
            title="کپی کد تخفیف دمو"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>کپی شد!</span>
              </>
            ) : (
              <>
                <span>کد دمو:</span>
                <span dir="ltr">{SITE_INFO.demoCouponCode}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* هدر اصلی مینیمال */}
      <div className="border-b border-border bg-bg/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[72px] lg:px-8">
          {/* لوگو و برند */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 group"
            aria-label={`بازگشت به صفحه اصلی ${SITE_INFO.name}`}
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-panel-dark text-white transition-transform group-hover:scale-105 dark:bg-accent">
              <span className="h-4 w-4 rounded-full border-[3px] border-accent dark:border-panel-dark" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-lg font-black tracking-tight text-fg">
                {SITE_INFO.name}
              </span>
              <span
                dir="ltr"
                className="text-[10px] font-bold tracking-[0.2em] text-fg-muted uppercase"
              >
                {SITE_INFO.nameEn}
              </span>
            </span>
          </Link>

          {/* منوی دسکتاپ */}
          <nav
            aria-label="منوی اصلی"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? "text-accent"
                      : "text-fg-muted hover:text-fg"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="header-active-dot"
                      className="absolute inset-x-4 bottom-0.5 h-0.5 rounded-full bg-accent"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* ابزارهای سمت چپ */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="جست‌وجوی لاستیک"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                searchOpen
                  ? "border-accent bg-accent-soft text-accent"
                  : "border-border bg-surface text-fg hover:border-accent hover:text-accent"
              }`}
            >
              {searchOpen ? (
                <X className="h-[18px] w-[18px]" />
              ) : (
                <Search className="h-[18px] w-[18px]" />
              )}
            </button>

            <ThemeToggle />

            <Link
              href="/cart/"
              aria-label="مشاهده سبد خرید"
              className="relative inline-flex h-10 items-center gap-2 rounded-full bg-panel-dark px-3.5 text-sm font-bold text-panel-dark-fg transition-colors hover:bg-accent dark:bg-accent dark:text-white dark:hover:bg-accent-hover"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              <span className="hidden sm:inline">سبد</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-[11px] font-black text-white dark:bg-panel-dark">
                {isHydrated ? toPersianDigits(totalQuantity) : "۰"}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="باز کردن منو"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-fg md:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* نوار جست‌وجوی سریع کشویی */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-border bg-surface"
            >
              <form
                onSubmit={handleSearch}
                className="mx-auto flex max-w-3xl items-center gap-2 px-4 py-3.5"
              >
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-fg-muted" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="جست‌وجوی برند، مدل یا سایز (مثلاً میشلن یا 205/55R16)"
                    autoFocus
                    className="h-11 w-full rounded-xl border border-border bg-bg pr-10 pl-4 text-sm text-fg outline-none transition focus:border-accent"
                  />
                </div>
                <button
                  type="submit"
                  className="h-11 shrink-0 rounded-xl bg-accent px-5 text-sm font-bold text-white transition hover:bg-accent-hover cursor-pointer"
                >
                  جست‌وجو
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* منوی موبایل */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              aria-label="منوی موبایل"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden border-t border-border bg-bg md:hidden"
            >
              <div className="flex flex-col gap-1 px-4 py-4">
                {NAV_LINKS.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`rounded-xl px-4 py-3 text-sm font-bold transition-colors ${
                        active
                          ? "bg-accent-soft text-accent"
                          : "text-fg hover:bg-surface"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <div className="mt-2 border-t border-border pt-3 text-xs text-fg-muted">
                  پشتیبانی مشاوره:{" "}
                  <a
                    href="tel:02191025410"
                    dir="ltr"
                    className="font-bold text-fg"
                  >
                    {SITE_INFO.phones[0]}
                  </a>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}