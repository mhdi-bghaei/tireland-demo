"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  Printer,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  Wrench,
} from "lucide-react";
import { useCart } from "@/context/cart-context";
import { SITE_INFO } from "@/data/site";
import { SEASON_LABELS } from "@/data/tires";
import { formatToman, toPersianDigits } from "@/lib/format";
import { assetPath } from "@/lib/paths";
import type { CartItem } from "@/types/tire";

const PROVINCES = [
  "تهران",
  "خراسان رضوی",
  "اصفهان",
  "فارس",
  "آذربایجان شرقی",
  "البرز",
  "مازندران",
  "گیلان",
  "خوزستان",
  "کرمان",
  "یزد",
  "سایر استان‌ها",
];

interface OrderReceipt {
  orderCode: string;
  createdAt: string;
  fullName: string;
  phone: string;
  province: string;
  city: string;
  deliveryMethod: "shipping" | "install";
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
}

function toEnglishDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}

export function CartView() {
  const {
    items,
    isHydrated,
    totalQuantity,
    subtotal,
    discount,
    shippingFee,
    total,
    appliedCoupon,
    updateQuantity,
    removeItem,
    clearCart,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const [couponInput, setCouponInput] = useState("");
  const [couponFeedback, setCouponFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [province, setProvince] = useState(PROVINCES[0]);
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [address, setAddress] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState<"shipping" | "install">("shipping");
  const [formError, setFormError] = useState("");
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  const effectiveShipping =
    deliveryMethod === "install" ? 0 : shippingFee;
  const effectiveTotal = Math.max(0, subtotal - discount + effectiveShipping);

  const handleCouponSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    setCouponFeedback(res);
    if (res.ok) setCouponInput("");
  };

  const handleOrderSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanPhone = toEnglishDigits(phone).replace(/\D/g, "");
    const cleanPostal = toEnglishDigits(postalCode).replace(/\D/g, "");

    if (fullName.trim().length < 3) {
      setFormError("لطفاً نام و نام خانوادگی گیرنده را وارد کن.");
      return;
    }
    if (!/^09\d{9}$/.test(cleanPhone)) {
      setFormError("شماره موبایل معتبر نیست (مثال: 09123456789).");
      return;
    }
    if (city.trim().length < 2) {
      setFormError("نام شهر را وارد کن.");
      return;
    }
    if (cleanPostal && cleanPostal.length !== 10) {
      setFormError("کد پستی در صورت وارد کردن باید ۱۰ رقم باشد.");
      return;
    }

    setFormError("");
    const code = `TL-${Math.floor(100000 + Math.random() * 900000)}`;
    const now = new Intl.DateTimeFormat("fa-IR", {
      dateStyle: "long",
      timeStyle: "short",
    }).format(new Date());

    setReceipt({
      orderCode: code,
      createdAt: now,
      fullName: fullName.trim(),
      phone: cleanPhone,
      province,
      city: city.trim(),
      deliveryMethod,
      items: [...items],
      subtotal,
      discount,
      shippingFee: effectiveShipping,
      total: effectiveTotal,
    });

    clearCart();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-14 lg:px-8">
        <div className="h-64 animate-pulse rounded-3xl bg-surface" />
      </div>
    );
  }

  /* نمای رسید ثبت سفارش دمو */
  if (receipt) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-border bg-bg shadow-lg">
          <div className="bg-emerald-600 p-6 text-white sm:p-8">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-9 w-9 shrink-0" />
              <div>
                <h1 className="text-xl font-black sm:text-2xl">
                  سفارش نمایشی با موفقیت ثبت شد!
                </h1>
                <p className="mt-1 text-xs text-white/90 sm:text-sm">
                  این پیش‌فاکتور صرفاً برای نمایش تجربه خرید در نسخه دمو تایرلند ایجاد شده و هیچ مبلغی کسر نشده است.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6 p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-4 rounded-2xl border border-border bg-surface p-4 text-xs sm:grid-cols-3 sm:text-sm">
              <div>
                <span className="text-fg-muted">کد پیگیری دمو:</span>
                <p dir="ltr" className="mt-1 text-end font-black text-accent">
                  {receipt.orderCode}
                </p>
              </div>
              <div>
                <span className="text-fg-muted">تاریخ ثبت:</span>
                <p className="mt-1 font-bold text-fg">{receipt.createdAt}</p>
              </div>
              <div>
                <span className="text-fg-muted">نحوه تحویل:</span>
                <p className="mt-1 font-bold text-fg">
                  {receipt.deliveryMethod === "install"
                    ? "نصب در مرکز خدمات"
                    : "ارسال با باربری / پیک"}
                </p>
              </div>
            </div>

            <div className="space-y-1 text-sm text-fg-muted">
              <p>
                گیرنده: <strong className="text-fg">{receipt.fullName}</strong> (
                <span dir="ltr">{receipt.phone}</span>)
              </p>
              <p>
                مقصد:{" "}
                <strong className="text-fg">
                  {receipt.province}، {receipt.city}
                </strong>
              </p>
            </div>

            <div className="divide-y divide-border rounded-2xl border border-border">
              {receipt.items.map((item) => (
                <div
                  key={item.variantId}
                  className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm"
                >
                  <div>
                    <p className="font-bold text-fg">{item.title}</p>
                    <p className="mt-0.5 text-xs text-fg-muted">
                      سایز <span dir="ltr">{item.size}</span> •{" "}
                      {toPersianDigits(item.quantity)} حلقه
                    </p>
                  </div>
                  <span className="font-black text-fg">
                    {formatToman(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2 border-t border-border pt-4 text-sm">
              <div className="flex justify-between text-fg-muted">
                <span>جمع کالاها</span>
                <span>{formatToman(receipt.subtotal)}</span>
              </div>
              {receipt.discount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                  <span>تخفیف کد دمو</span>
                  <span>− {formatToman(receipt.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-fg-muted">
                <span>هزینه ارسال</span>
                <span>
                  {receipt.shippingFee === 0
                    ? "رایگان"
                    : formatToman(receipt.shippingFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-border pt-3 text-base font-black text-fg">
                <span>مبلغ قابل پرداخت (شبیه‌سازی‌شده)</span>
                <span className="text-accent">{formatToman(receipt.total)}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2 print:hidden">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-surface px-5 text-sm font-bold text-fg transition hover:border-accent hover:text-accent cursor-pointer"
              >
                <Printer className="h-4 w-4" />
                <span>چاپ پیش‌فاکتور</span>
              </button>
              <Link
                href="/tires/"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-6 text-sm font-black text-white transition hover:bg-accent-hover"
              >
                <span>بازگشت به فروشگاه</span>
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* نمای سبد خالی */
  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center lg:px-8">
        <div className="rounded-3xl border border-dashed border-border bg-surface px-6 py-16">
          <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-soft text-accent">
            <ShoppingBag className="h-7 w-7" />
          </span>
          <h1 className="text-2xl font-black text-fg">سبد خریدت هنوز خالیه</h1>
          <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-fg-muted">
            سایز یا مدل خودروت رو توی فروشگاه انتخاب کن و تا قبل از تسویه حساب دمو، کد تخفیف{" "}
            <strong dir="ltr" className="text-accent">
              {SITE_INFO.demoCouponCode}
            </strong>{" "}
            رو امتحان کن.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/tires/"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-accent px-6 text-sm font-black text-white transition hover:bg-accent-hover"
            >
              <span>مشاهده لاستیک‌ها</span>
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <Link
              href="/guide/"
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-bg px-5 text-sm font-bold text-fg transition hover:border-accent hover:text-accent"
            >
              راهنمای انتخاب سایز
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8 lg:py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <span className="text-xs font-extrabold text-accent">تکمیل سفارش دمو</span>
          <h1 className="mt-1 text-3xl font-black text-fg">
            سبد خرید ({toPersianDigits(totalQuantity)} حلقه)
          </h1>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-fg-muted transition hover:text-rose-600 cursor-pointer"
        >
          <Trash2 className="h-4 w-4" />
          <span>خالی کردن سبد</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* لیست کالاها + فرم ارسال */}
        <div className="space-y-8 lg:col-span-8">
          <div className="space-y-4">
            {items.map((item) => (
              <article
                key={item.variantId}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-center"
              >
                <Link
                  href={`/tires/${item.slug}/`}
                  className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl border border-border bg-bg p-2"
                >
                  <img
                    src={assetPath(item.image)}
                    alt={item.title}
                    width={96}
                    height={96}
                    className="h-full w-full object-contain"
                  />
                </Link>

                <div className="flex flex-1 flex-col gap-2">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link
                        href={`/tires/${item.slug}/`}
                        className="text-sm font-black text-fg transition hover:text-accent sm:text-[15px]"
                      >
                        {item.title}
                      </Link>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
                        <span dir="ltr" className="font-bold text-fg">
                          {item.size} ({item.loadSpeedIndex})
                        </span>
                        <span>•</span>
                        <span>{SEASON_LABELS[item.season]}</span>
                        <span>•</span>
                        <span dir="ltr">DOT {item.dotYear}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      aria-label={`حذف ${item.title}`}
                      onClick={() => removeItem(item.variantId)}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-fg-muted transition hover:bg-rose-500/10 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <div className="inline-flex h-9 items-center rounded-lg border border-border bg-bg p-0.5">
                        <button
                          type="button"
                          aria-label="کاهش تعداد"
                          onClick={() =>
                            updateQuantity(item.variantId, item.quantity - 1)
                          }
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md text-fg hover:bg-surface cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-black text-fg">
                          {toPersianDigits(item.quantity)}
                        </span>
                        <button
                          type="button"
                          aria-label="افزایش تعداد"
                          onClick={() =>
                            updateQuantity(item.variantId, item.quantity + 1)
                          }
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md text-fg hover:bg-surface cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {[2, 4].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => updateQuantity(item.variantId, preset)}
                          className={`rounded-lg border px-2 py-1 text-[11px] font-bold transition cursor-pointer ${
                            item.quantity === preset
                              ? "border-accent bg-accent-soft text-accent"
                              : "border-border bg-bg text-fg-muted hover:text-fg"
                          }`}
                        >
                          {toPersianDigits(preset)} حلقه
                        </button>
                      ))}
                    </div>

                    <div className="text-end">
                      <div className="text-[11px] text-fg-muted">
                        واحد: {formatToman(item.unitPrice)}
                      </div>
                      <div className="text-sm font-black text-fg">
                        {formatToman(item.unitPrice * item.quantity)}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* فرم اطلاعات ارسال و تحویل */}
          <form
            id="checkout-form"
            onSubmit={handleOrderSubmit}
            className="space-y-5 rounded-3xl border border-border bg-surface p-5 sm:p-7"
          >
            <h2 className="text-lg font-black text-fg">مشخصات تحویل گیرنده</h2>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setDeliveryMethod("shipping")}
                className={`flex items-start gap-3 rounded-2xl border p-4 text-right transition cursor-pointer ${
                  deliveryMethod === "shipping"
                    ? "border-accent bg-accent-soft"
                    : "border-border bg-bg hover:border-accent/40"
                }`}
              >
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <div className="text-sm font-black text-fg">
                    ارسال با باربری / پیک ویژه
                  </div>
                  <div className="mt-0.5 text-xs text-fg-muted">
                    {shippingFee === 0
                      ? "رایگان (خرید ۴ حلقه یا بیشتر)"
                      : formatToman(SITE_INFO.flatShippingFee)}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setDeliveryMethod("install")}
                className={`flex items-start gap-3 rounded-2xl border p-4 text-right transition cursor-pointer ${
                  deliveryMethod === "install"
                    ? "border-accent bg-accent-soft"
                    : "border-border bg-bg hover:border-accent/40"
                }`}
              >
                <Wrench className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <div className="text-sm font-black text-fg">
                    تحویل و نصب در مرکز خدمات
                  </div>
                  <div className="mt-0.5 text-xs text-fg-muted">
                    بدون هزینه ارسال (هماهنگی نمایشی)
                  </div>
                </div>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-fg-muted">
                  نام و نام خانوادگی *
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="مثلاً علی رضایی"
                  className="h-11 w-full rounded-xl border border-border bg-bg px-3.5 text-sm text-fg outline-none focus:border-accent"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-fg-muted">
                  شماره موبایل *
                </label>
                <input
                  type="tel"
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="09123456789"
                  className="h-11 w-full rounded-xl border border-border bg-bg px-3.5 text-sm text-fg outline-none focus:border-accent"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-fg-muted">
                  استان *
                </label>
                <select
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                  className="h-11 w-full rounded-xl border border-border bg-bg px-3.5 text-sm font-bold text-fg outline-none focus:border-accent"
                >
                  {PROVINCES.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-fg-muted">
                  شهر *
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="مثلاً مشهد یا تهران"
                  className="h-11 w-full rounded-xl border border-border bg-bg px-3.5 text-sm text-fg outline-none focus:border-accent"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-fg-muted">
                  کد پستی (اختیاری)
                </label>
                <input
                  type="text"
                  dir="ltr"
                  maxLength={10}
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="1234567890"
                  className="h-11 w-full rounded-xl border border-border bg-bg px-3.5 text-sm text-fg outline-none focus:border-accent"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-fg-muted">
                  نشانی دقیق (اختیاری)
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="خیابان، پلاک، واحد"
                  className="h-11 w-full rounded-xl border border-border bg-bg px-3.5 text-sm text-fg outline-none focus:border-accent"
                />
              </div>
            </div>

            {formError && (
              <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs font-bold text-rose-600 dark:text-rose-400">
                {formError}
              </p>
            )}
          </form>
        </div>

        {/* خلاصه مالی و کد تخفیف */}
        <aside className="lg:col-span-4">
          <div className="sticky top-28 space-y-5 rounded-3xl border border-border bg-surface p-6">
            <h2 className="text-lg font-black text-fg">خلاصه سفارش</h2>

            {/* کد تخفیف */}
            <form onSubmit={handleCouponSubmit} className="space-y-2">
              <label className="flex items-center gap-1.5 text-xs font-bold text-fg-muted">
                <Tag className="h-3.5 w-3.5 text-accent" />
                کد تخفیف (تست:{" "}
                <strong dir="ltr" className="text-accent">
                  {SITE_INFO.demoCouponCode}
                </strong>
                )
              </label>
              {appliedCoupon ? (
                <div className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  <span>
                    کد <span dir="ltr">{appliedCoupon}</span> فعال است
                  </span>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    className="underline cursor-pointer"
                  >
                    حذف
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    dir="ltr"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="DEMO10"
                    className="h-10 flex-1 rounded-xl border border-border bg-bg px-3 text-xs font-bold text-fg outline-none focus:border-accent"
                  />
                  <button
                    type="submit"
                    className="h-10 rounded-xl bg-panel-dark px-4 text-xs font-black text-white transition hover:bg-accent cursor-pointer"
                  >
                    اعمال
                  </button>
                </div>
              )}
              {couponFeedback && (
                <p
                  className={`text-[11px] font-bold ${
                    couponFeedback.ok
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-rose-600 dark:text-rose-400"
                  }`}
                >
                  {couponFeedback.message}
                </p>
              )}
            </form>

            {/* مبالغ */}
            <div className="space-y-3 border-t border-border pt-4 text-sm">
              <div className="flex justify-between text-fg-muted">
                <span>جمع کل کالاها</span>
                <span className="font-bold text-fg">{formatToman(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                  <span>تخفیف ({toPersianDigits(SITE_INFO.demoCouponPercent)}٪)</span>
                  <span className="font-bold">− {formatToman(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-fg-muted">
                <span>هزینه ارسال</span>
                <span className="font-bold text-fg">
                  {effectiveShipping === 0
                    ? "رایگان"
                    : formatToman(effectiveShipping)}
                </span>
              </div>

              {deliveryMethod === "shipping" && totalQuantity < SITE_INFO.freeShippingMinTires && (
                <p className="rounded-xl bg-accent-soft px-3 py-2 text-[11px] font-bold text-accent">
                  فقط {toPersianDigits(SITE_INFO.freeShippingMinTires - totalQuantity)}{" "}
                  حلقه دیگر اضافه کن تا ارسال رایگان شود.
                </p>
              )}

              <div className="flex justify-between border-t border-border pt-3 text-base font-black text-fg">
                <span>مبلغ قابل پرداخت</span>
                <span className="text-accent">{formatToman(effectiveTotal)}</span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 text-sm font-black text-white shadow-lg shadow-accent/25 transition hover:bg-accent-hover cursor-pointer"
            >
              <span>ثبت نهایی سفارش دمو</span>
              <ArrowLeft className="h-4 w-4" />
            </button>

            <p className="flex items-start gap-2 text-[11px] leading-6 text-fg-muted">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{SITE_INFO.demoBadge}</span>
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}