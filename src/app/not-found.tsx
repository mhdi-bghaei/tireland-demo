import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <span className="text-7xl font-black tracking-tighter text-accent sm:text-8xl">
        ۴۰۴
      </span>
      <h1 className="mt-4 text-2xl font-black text-fg sm:text-3xl">
        صفحه مورد نظر پیدا نشد
      </h1>
      <p className="mt-2 text-sm leading-7 text-fg-muted">
        آدرسی که باز کردی جابه‌جا شده یا وجود نداره. می‌تونی برگردی به صفحه اصلی یا مستقیماً تایرها رو بررسی کنی.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-6 text-sm font-black text-white transition hover:bg-accent-hover"
        >
          <span>بازگشت به صفحه اصلی</span>
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <Link
          href="/tires/"
          className="inline-flex h-11 items-center rounded-xl border border-border bg-surface px-5 text-sm font-bold text-fg transition hover:border-accent hover:text-accent"
        >
          فروشگاه لاستیک
        </Link>
      </div>
    </div>
  );
}